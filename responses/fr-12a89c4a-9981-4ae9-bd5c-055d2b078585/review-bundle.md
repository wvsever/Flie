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
  "seconds": 14.6,
  "detail": "run by the remote factory executor at 19a05b1f428423299e33d5bd79244c34b723fb18"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.0,
  "detail": "run by the remote factory executor at 19a05b1f428423299e33d5bd79244c34b723fb18"
 }
]
```

## lk-9ba672dc-336b-4de4-a8d6-77af3888638e

- inputSha256: `05e3c7a161aefa7876532e01f71d12aa6c618c8732d40c8223b4cdcee48b8159`
- dependencyDigests: `{}`
- passages: ten-year-liability-insurance-act-2017/p-dacbaa59b1ff199b163302fa (context), ten-year-liability-insurance-act-2017/p-ed06e887faccc786deb35a7d (cited), ten-year-liability-insurance-act-2017/p-39c70c9b6991eb3d2e283cd4 (context), ten-year-liability-insurance-act-2017/p-bcb68c6c6370f5c37696ad56 (context), ten-year-liability-insurance-act-2017/p-46474f927ee10df92f9b9ae7 (cited), ten-year-liability-insurance-act-2017/p-5be9be1bc982d0615d1d9626 (context), civil-code-book-7-act-2026/p-0a6c89a60d1c0ab1a60941b6 (context), civil-code-book-7-act-2026/p-a312a9d3346a8a92a60875d6 (cited), civil-code-book-7-act-2026/p-ca60cab7189bb50d0496d2fe (cited), civil-code-book-7-act-2026/p-ae98c82f9a537068d0a700de (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), ten-year-liability-insurance-act-2017/p-1ae061e0838f27ad45322ee4 (cited), ten-year-liability-insurance-act-2017/p-9f11a10424ff3fdb970c429d (cited), ten-year-liability-insurance-act-2017/p-cfb8434f6b28a7693cba052f (cited), ten-year-liability-insurance-act-2017/p-64f0c51dda17d33bd532aaa8 (context), ten-year-liability-insurance-act-2017/p-fad626b986c95ac0bc2691fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ba672dc-336b-4de4-a8d6-77af3888638e","kind":"amendment","title":"Ten-year liability insurance, liability basis and cover period (Act of 31 May 2017, arts. 3 and 7), amended from 1 September 2027 by the Act of 22 July 2026 inserting Book 7 into the Civil Code (arts. 38, 39 and 50): until then the insurance covers liability under Civil Code arts. 1792 and 2270 for ten years after acceptance of the works and damage suffered during that period; from 1 September 2027 liability under Civil Code art. 7.4.57 for every conformity defect that arises at the latest ten years from acceptance of the building work; whether the Book 7 transitional rule (art. 49) governs these amendments is not established","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"de verzekering die de burgerlijke aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek dekt, voor een periode van tien jaar na de aanvaarding van de werken, beperkt tot de soliditeit, stabiliteit en waterdichtheid van de gesloten ruwbouw, wanneer deze laatste de soliditeit of de stabiliteit van de woning in gevaar brengt, met uitsluiting van:"},{"id":"e2","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-46474f927ee10df92f9b9ae7","quote":"De waarborg van de verzekering bedoeld in artikel 3 dekt de schade opgelopen gedurende de periode van tien jaar volgend op de aanvaarding van de werken en die het gevolg is van de aansprakelijkheid van de verzekeringsplichtige."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-a312a9d3346a8a92a60875d6","quote":"worden de woorden \"de artikelen 1792 en 2270 van het Burgerlijk Wetboek dekt, voor een periode van tien jaar na de aanvaarding van de werken\" vervangen door de woorden \"artikel 7.4.57 van het Burgerlijk Wetboek dekt, voor elk conformiteitsgebrek dat zich voordoet ten laatste tien jaar vanaf de aanvaarding van het bouwwerk\"."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-ca60cab7189bb50d0496d2fe","quote":"In artikel 7 van dezelfde wet worden de woorden \"gedurende de periode van tien jaar volgend op de aanvaarding van de werken en\" vervangen door de woorden \"voor elk conformiteitsgebrek dat zich voordoet ten laatste tien jaar vanaf de aanvaarding van het bouwwerk\"."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e12","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-1ae061e0838f27ad45322ee4","quote":"Iedere architect, aannemer of andere dienstverlener van de bouwsector waarvan de tienjarige burgerlijke aansprakelijkheid in het gedrang kan komen als gevolg van handelingen die hij beroepshalve op in België gelegen woningen verricht of van handelingen van zijn aangestelden, wordt verplicht gedekt door een verzekering bedoeld in artikel 3."},{"id":"e13","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-cfb8434f6b28a7693cba052f","quote":"treedt deze wet in werking op 1 juli 2018."},{"id":"e14","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-9f11a10424ff3fdb970c429d","quote":"Zij geldt voor werken in onroerende staat waarvan de definitieve stedenbouwkundige vergunning werd afgeleverd na inwerkingtreding van deze wet."}],"actor":{"text":"A contractor, architect or other construction service provider subject to the compulsory ten-year liability insurance (art. 5), and its insurer.","evidenceIds":["e1","e12"]},"action":{"text":"The insurance covers the insured's liability for the closed structural shell for ten years from acceptance: under Civil Code arts. 1792 and 2270, for damage suffered during the ten years after acceptance of the works, until the amendment; from 1 September 2027 under Civil Code art. 7.4.57, for every conformity defect that arises at the latest ten years from acceptance of the building work.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The limits of the cover (closed structural shell, endangering solidity or stability) and its exclusions are not amended; they are recorded in lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28.","evidenceIds":["e1","e3"]}],"timing":[{"text":"Arts. 3 and 7 of the Act of 31 May 2017 are in force from 1 July 2018 (art. 22), for works whose final planning permission was issued after that date (art. 21).","evidenceIds":["e13","e14"]},{"text":"Arts. 38 and 39 of the Book 7 Act enter into force on the first day of the twelfth month after its publication in the Belgian Official Gazette; the archived Justel header gives publication on 23 September 2026 and entry into force on 1 September 2027. The early entry into force of art. 50, second paragraph (tenth day after publication) covers only arts. 6, 8, 11, 14 and 15, not arts. 38 and 39.","evidenceIds":["e5","e6","e7","e8"]},{"text":"Transition: art. 49 of the Book 7 Act applies Book 7 to legal acts and facts after its entry into force and, unless the parties agreed otherwise, keeps the previous rules for the future effects of legal acts and facts before it. It is written for 'de bepalingen van boek 7 van het Burgerlijk Wetboek'; whether it also governs these amendments of the insurance Act, and so which wording applies to a policy or a project accepted before 1 September 2027, is not established and stays unknown.","evidenceIds":["e9","e10","e11"]}],"limitations":["Split on 2026-12-16 from lk-3bb1916e-f6cb-46c7-9ea9-18ad0374bda3 (follow-up to research package rq-e5cfc3b2be2c2fc66be8bf0a6ec27559, Q-ffecc6f5-561d-4cf0-9a89-9155f2253d13). Passages p-ed06e887faccc786deb35a7d and p-46474f927ee10df92f9b9ae7 (ten-year-liability-insurance-act-2017); p-a312a9d3346a8a92a60875d6, p-ca60cab7189bb50d0496d2fe, p-a1b1b703e0b194d9db44abbe, p-da7fd04b0ab41bd3c847781a and p-9b050d20d4c883a5b70e6267 (civil-code-book-7-act-2026). The cover limits and exclusions of art. 3 are in lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28.","Sources: Justel consolidated Dutch text of the Act of 31 May 2017 (text updated to 21 March 2024; on 9 December 2026 Justel served it byte-identical to the archived copy, so the 2026 amendment is not yet consolidated there) and the archived Justel text of the Act of 22 July 2026, whose header states publication on 23 September 2026 and entry into force on 1 September 2027. Neither is the Official Gazette text.","Wording differences, not resolved here: the amended art. 3 says 'conformiteitsgebrek dat zich voordoet ten laatste tien jaar' (that arises), while Civil Code art. 7.4.57 § 1 (passage p-dc726d5a521de62433b65c05, see lk-69ea994f and lk-b44c371c) says 'dat aan het licht komt ten laatste tien jaar' (that comes to light) and covers defects that threaten stability or strength, whereas the insurance also names watertightness. Both readings are shown; the company and its insurer decide.","Scope (arts. 2 and 5): dwellings in Belgium for which an architect is compulsory; works whose final planning permission was issued after 1 July 2018 (art. 21, see lk-70808b07). Whether a project falls in scope must be decided by the company, not by Flie.","For Flie: a project's insurance record could show the acceptance date and the end of the ten-year period as information; Flie must not decide whether a defect is covered or which wording applies.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from ten-year-liability-insurance-act-2017 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3bb1916e-f6cb-46c7-9ea9-18ad0374bda3","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Atomic successor for the amendment of the liability basis and cover period of arts. 3 and 7 of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-07-01","evidenceIds":["e13","e1","e2"],"note":"Art. 22 of the Act of 31 May 2017. This is the start of the first wording; the second starts on 1 September 2027, see the intervals."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the insurance rule itself. Its present wording ends on 31 August 2027 and is followed by the new wording, see the intervals."},"transitional":[{"text":"Transition: art. 49 of the Book 7 Act applies Book 7 to legal acts and facts after its entry into force and, unless the parties agreed otherwise, keeps the previous rules for the future effects of legal acts and facts before it. It is written for 'de bepalingen van boek 7 van het Burgerlijk Wetboek'; whether it also governs these amendments of the insurance Act, and so which wording applies to a policy or a project accepted before 1 September 2027, is not established and stays unknown.","evidenceIds":["e9","e10","e11"]}],"intervals":[{"from":"2018-07-01","until":"2027-09-01","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"COMMENCEMENT","evidenceIds":["e13","e1","e2","e8"]},{"from":"2027-09-01","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"AMENDMENT","evidenceIds":["e3","e4","e5","e8"]}],"verifiedOn":"2026-12-24"}}
```

## lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1

- inputSha256: `b379d98db55058f86af880b325d749e3dc3d3f67c27e343fc8faa2665aa9d38f`
- dependencyDigests: `{}`
- passages: various-fiscal-provisions-act-2024-05-12/p-6ae75c8fc9e0f5bdad3b4388 (context), various-fiscal-provisions-act-2024-05-12/p-13beed4942e931556e450e3c (cited), various-fiscal-provisions-act-2024-05-12/p-195f694d210cc512c4eabe1f (cited), various-fiscal-provisions-act-2024-05-12/p-bf68cab2f662f9119f7ff798 (context), various-fiscal-provisions-act-2024-05-12/p-63cfa357cc38ec4a633e9a60 (cited), various-fiscal-provisions-act-2024-05-12/p-0e34395863b736e7eb8fa612 (context), various-fiscal-provisions-act-2024-05-12/p-7f0846c235af92d978c9f98b (cited), various-fiscal-provisions-act-2024-05-12/p-71ee8c68a67ce870175d79c4 (cited), various-fiscal-provisions-act-2024-05-12/p-c53bcc1adedd27f6d3e8864c (context), various-fiscal-provisions-act-2024-05-12/p-f68a8af3d80caba457ca3c09 (context), various-fiscal-provisions-act-2024-05-12/p-f569f5b9083047b408544d26 (context), various-fiscal-provisions-act-2024-05-12/p-2e52c0e755d75f1cb22e805e (cited), various-fiscal-provisions-act-2024-05-12/p-9f30eebd9ceed97e322bcf61 (context), act-2025-12-18-various-tax/p-bddd69355bb8ff1ec4a53771 (context), act-2025-12-18-various-tax/p-f33bd478095efa17cae6c7f7 (cited), act-2025-12-18-various-tax/p-626f54d8ec1376615154d5eb (cited), act-2025-12-18-various-tax/p-d066038afa56a7850ea5b762 (cited), act-2025-12-18-various-tax/p-73f2bc499e66c7b06e874703 (context), act-2025-12-18-various-tax/p-ca98e79192a2fc61350d8360 (context), act-2025-12-18-various-tax/p-544b34955ca80de6070dfbd2 (cited), act-2025-12-18-various-tax/p-cf7e9a975e0b6aeb9fbe0baf (context), act-2025-12-18-various-tax/p-4b765a058a4155c7af6b920f (cited), act-2025-12-18-various-tax/p-727d529f916b1d50440cfd3b (context), various-fiscal-provisions-act-2024-05-12/p-fd4c1ff28a7aaa8db8471ea1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1","kind":"financial","title":"Investment deduction for fixed assets acquired or created from 1 January 2025 (Income Tax Code arts. 69 and 201 as replaced or amended by the Acts of 12 May 2024 and 18 December 2025): basic deduction 10% (for companies: small companies; 10 points more for digital assets), or increased thematic deduction 40%, or technology deduction 13.5%, one category per asset; the lower thematic rate of 30% for companies that are not small applied only up to tax year 2026","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-13beed4942e931556e450e3c","quote":"De investeringsaftrek komt in mindering van de winst of de baten van het belastbare tijdperk waarin de vaste activa zijn verkregen of tot stand gebracht en kent volgende aftrekcategorie"},{"id":"e2","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-13beed4942e931556e450e3c","quote":"de basisaftrek van 10 pct.;"},{"id":"e3","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-13beed4942e931556e450e3c","quote":"de verhoogde thematische aftrek van 40 pct.;"},{"id":"e4","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-13beed4942e931556e450e3c","quote":"de technologie-aftrek van 13,5 pct."},{"id":"e5","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-13beed4942e931556e450e3c","quote":"nzelfde vast actief slechts"},{"id":"e6","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-13beed4942e931556e450e3c","quote":"bedoelde basisaftrek wordt verhoogd met 10 percentpunten indien het digitale vaste activa betreft."},{"id":"e7","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-63cfa357cc38ec4a633e9a60","quote":"voor vaste activa verkregen of tot stand gebracht door een vennootschap die als kleine vennootschap wordt aangemerkt voor het aanslagjaar dat verbonden is aan het belastbare tijdperk waarin die investeringen worden verricht, 10 pct. van de aanschaffings- of beleggingswaarde"},{"id":"e8","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-63cfa357cc38ec4a633e9a60","quote":"bedraagt 30 pct. voor vennootschappen die niet als kleine vennootschappen worden aangemerkt"},{"id":"e9","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-71ee8c68a67ce870175d79c4","quote":"De artikelen 3 tot 17 en 20 zijn van toepassing op vanaf 1 januari 2025 verkregen of tot stand gebrachte vaste activa."},{"id":"e10","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7f0846c235af92d978c9f98b","quote":"Voor de activa die werden verkregen of tot stand gebracht voor 1 januari 2025, worden de artikelen 69 tot 77, 201 en 289quater tot novies toegepast zoals deze bestonden"},{"id":"e11","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-2e52c0e755d75f1cb22e805e","quote":"1 januari 2025 (Art.19) (Art.2) (Art.20) (Art.3-Art.17)"},{"id":"e12","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-63cfa357cc38ec4a633e9a60","quote":"voor zover deze vaste activa rechtstreeks verband houden met de bestaande of geplande economische werkzaamheid die door de vennootschap werkelijk wordt uitgeoefend."},{"id":"e13","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-13beed4942e931556e450e3c","quote":"n aftrekcategorie kiezen."},{"id":"e14","sourceId":"act-2025-12-18-various-tax","passageId":"p-f33bd478095efa17cae6c7f7","quote":"paragraaf 2 wordt opgeheven;"},{"id":"e15","sourceId":"act-2025-12-18-various-tax","passageId":"p-d066038afa56a7850ea5b762","quote":"treedt in werking vanaf aanslagjaar 2027."},{"id":"e16","sourceId":"act-2025-12-18-various-tax","passageId":"p-f33bd478095efa17cae6c7f7","quote":"worden de woorden \"Evenwel wordt dit basispercentage verhoogd met 10 percentpunten als het digitale vaste activa betreft\" opgeheven;"},{"id":"e17","sourceId":"act-2025-12-18-various-tax","passageId":"p-f33bd478095efa17cae6c7f7","quote":"voor digitale vaste activa verkregen of tot stand gebracht door een vennootschap die als kleine vennootschap wordt aangemerkt voor het aanslagjaar dat verbonden is aan het belastbare tijdperk waarin die investeringen worden verricht, het basispercentage, zoals bedoeld in de bepaling onder 1"},{"id":"e18","sourceId":"act-2025-12-18-various-tax","passageId":"p-626f54d8ec1376615154d5eb","quote":"zijn van toepassing op activa verkregen of tot stand gebracht vanaf 1 januari 2025."},{"id":"e19","sourceId":"act-2025-12-18-various-tax","passageId":"p-544b34955ca80de6070dfbd2","quote":"In artikel 69/1,"},{"id":"e20","sourceId":"act-2025-12-18-various-tax","passageId":"p-544b34955ca80de6070dfbd2","quote":"wordt het derde lid opgeheven."},{"id":"e21","sourceId":"act-2025-12-18-various-tax","passageId":"p-4b765a058a4155c7af6b920f","quote":"Publicatie: 30 december 2025"},{"id":"e22","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-195f694d210cc512c4eabe1f","quote":"De verhoogde thematische aftrek kan bovendien enkel worden toegepast op vaste activa waarvoor geen gewestelijke steun wordt aangevraagd, behalve in de gevallen die door de Koning worden bepaald."}],"actor":{"text":"Taxpayer (natural person or company) that acquires or creates new fixed assets for its business, for example a construction company buying machines, vans or software.","evidenceIds":["e1","e7"]},"action":{"text":"May deduct from the profits of the taxable period in which the assets were acquired or created a percentage of their value, choosing one deduction category per asset.","evidenceIds":["e1","e5","e13"]},"conditions":[{"text":"For small companies the basic deduction is 10% of the acquisition or investment value of new tangible or intangible fixed assets directly related to the existing or planned economic activity the company actually carries on.","evidenceIds":["e7","e12"]},{"text":"Only one deduction category may be chosen for the same fixed asset.","evidenceIds":["e5","e13"]}],"exceptions":[{"text":"Past exception, up to tax year 2026 only: for companies that are not small the increased thematic deduction was 30% (art. 201 § 2). It is repealed from tax year 2027 and must not be used for that or a later tax year.","evidenceIds":["e8","e14","e15"]}],"timing":[{"text":"Applies to fixed assets acquired or created from 1 January 2025; earlier assets stay under the former rules.","evidenceIds":["e9","e10","e11"]},{"text":"The Act of 18 December 2025 (published 30 December 2025), art. 32, 7°, repeals art. 201 § 2, the 30% thematic rate for companies that are not small, with effect from tax year 2027 (art. 33, second paragraph); art. 69 itself then states only the 40% rate. Whether another provision sets a different rate for those companies is unknown, because the consolidated Income Tax Code is not archived.","evidenceIds":["e14","e15","e21","e3"]},{"text":"For assets acquired or created from 1 January 2025 (art. 33, first paragraph), the same Act moves the 10-point digital increase for small companies from art. 201 § 1, 1° to a new art. 201 § 1, 1°/1 (art. 32, 2° and 3°) and repeals the third paragraph of art. 69/1 § 1 (art. 30). That paragraph, as inserted by art. 5 of the Act of 12 May 2024, allowed the increased thematic deduction only for fixed assets for which no regional aid is requested, except in cases set by the King; since art. 33 makes the repeal apply to assets acquired or created from 1 January 2025, the same date from which the new regime applies, the restriction does not apply to the assets this record covers.","evidenceIds":["e16","e17","e18","e19","e20","e22"]}],"quantities":[{"text":"Basic deduction 10% (raised by 10 percentage points for digital fixed assets); increased thematic deduction 40% (up to tax year 2026 it was 30% for companies that are not small, art. 201 § 2, since repealed); technology deduction 13.5%. For companies the 10% basic rate read here is that of art. 201 § 1, 1° (small companies); the basic rate for companies that are not small and the rates for natural persons (art. 70) were not read.","evidenceIds":["e2","e3","e4","e6","e8","e14","e15"]}],"limitations":["Research package rq-d496edc4bf8cd9af906c0fe50a9dba69.","Source: Act of 12 May 2024 on various fiscal provisions (various-fiscal-provisions-act-2024-05-12), Justel consolidated Dutch text with updates to 27 February 2026. The passages have no version ID; force on the research date (8 December 2026) and later amendments of the Income Tax Code were not verified against the Belgian Official Gazette. The Income Tax Code 1992 itself is not archived in consolidated form, so the amended articles were read only as quoted by this act.","The extracted Justel text replaces accented letters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-phrase. Read the original before relying on wording or numbers.","Exclusions in art. 75 (including the new climate exclusion, see the separate proposition), the carry-forward rules and the definition of a small company (Companies Code) were not read in full. Later amendments to arts. 69 and 201 after February 2026 were not checked.","For Flie: no product rule; tax deductions are the company's accountant's matter. Recorded because equipment and vehicle records in Flie may feed the asset register.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The basic rate for companies that are not small, and any special thematic rate for them from tax year 2027, are unknown. Amendments after the Act of 18 December 2025 were not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e9","e18"],"note":"Date from which assets must be acquired or created: art. 21 of the Act of 12 May 2024, and art. 33 of the Act of 18 December 2025 for its arts. 30, 31 and 32, 1° to 6°."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived texts for the deduction; later amendments not checked. The former 30% rate ended separately: art. 201 § 2 is repealed from tax year 2027 (art. 32, 7°)."},"verifiedOn":"2026-12-24"}}
```

## lk-c7418546-8abf-4e05-824a-63b1bd12bffa

- inputSha256: `1b26abede81440bad24244e9e8beb98af172bb71164bc3150bf9f041705544b9`
- dependencyDigests: `{}`
- passages: vat-code-art-60/p-d1cbc26c66f9914295b411af (context), vat-code-art-60/p-998e3e7de14608fedfdc4d6f (cited), vat-code-art-60/p-3bfd90c562c17dabb4f31f09 (cited), vat-code-art-60/p-ec7200fcf743c3bf8d377b47 (cited), vat-code-art-60/p-0ce5e55c8186a88fa887498f (context), vat-code-art-60/p-0b5894fa8070c10077f8784c (cited), vat-code-art-60/p-4224fa9cfeaa2310615d8ccf (cited), vat-code-art-60/p-e6a2ae0a357ded978278869d (cited), vat-code-art-60/p-765f4846dbe7f2d7e03ae75b (context), vat-code-art-60/p-6935930f9ab85d551738102b (cited), vat-code-art-60/p-44be5dddf7e4df5bf58e58bb (cited), vat-code-art-60/p-1b8c82ee4fbc97c0cf66e210 (context), vat-code-art-60/p-1dc505e90a0ed12cf48a02d6 (cited), vat-code-art-60/p-eb15022a14cef4e61f68fbda (cited), vat-code-art-60/p-35a3d94986cbd5e3d5ee947a (cited), vat-code-art-60/p-3f9e0fa4564f9b62086a8e8d (cited), vat-code-art-60/p-0219e3ffbaf6c4a4afbbcc6a (context), vat-code-art-60/p-452d695428fdb2e11284e380 (cited), vat-code-art-60/p-7fcd142c61a4f77eed1c0e71 (context), vat-code-art-60/p-935a2e9952d171c6753d5080 (cited), vat-code-art-60/p-d341b7b790081a841d849eb0 (cited), vat-code-art-60/p-af9ba0f50a0a57ee602f6f06 (context), vat-code-art-60/p-c66bbaab287c4aa6c26abe3c (context), vat-code-art-60/p-074ed521df043d53791c5c01 (cited), vat-code-art-60/p-022e1960720ce437a978f53e (context), vat-code-art-60/p-b3ad7f0e33a58b27eb7f2377 (context), vat-code-art-60/p-4b00ad170f2da28dd34ccf2f (cited), vat-code-art-60/p-1b399ea679bd04c5377368ef (context), vat-code-art-60/p-74fef7298610040c0ac8c17e (context), vat-code-art-60/p-9540554057bb5ae8b91de7c6 (context), vat-code-art-60/p-9506db20334ac2711a741e8d (cited), vat-code-art-60/p-1816958d6e695e44b24ac67a (context), vat-code-art-60/p-7fb20cfed20aab85f52f65f1 (context), vat-code-art-60/p-b17f2c0392facf447cb3193f (cited), vat-code-art-60/p-33ee1ce89660bf55680647fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7418546-8abf-4e05-824a-63b1bd12bffa","kind":"amendment","title":"Historical, until 31 December 2012: VAT Code art. 60 retention periods: ten years for books and documents from 1 January 1993, including intra-EU acquisition invoices, contracts, order and delivery documents, bank statements and payment documents (from 2004 expressly for all invoices), reduced to seven years from 9 January 2006 (Act of 27 December 2005); the Finance Minister could allow a shorter period or another way of keeping where retention caused serious difficulties","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"vat-code-art-60","passageId":"p-998e3e7de14608fedfdc4d6f","quote":"dienen te worden bewaard door hen die ze hebben gehouden, opgemaakt of ontvangen gedurende tien jaar te rekenen vanaf de eerste januari van het jaar volgend op hun sluiting wat boeken betreft of op hun datum wat stukken betreft."},{"id":"e2","sourceId":"vat-code-art-60","passageId":"p-3bfd90c562c17dabb4f31f09","quote":"begint de daar bedoelde termijn, ten aanzien van de gegevens met betrekking tot de analyses, de programma's en de uitbating van geïnformatiseerde systemen, te lopen vanaf de eerste januari van het jaar volgend op het laatste jaar waarin het in deze gegevens omschreven systeem werd gebruikt."},{"id":"e3","sourceId":"vat-code-art-60","passageId":"p-0b5894fa8070c10077f8784c","quote":"gedurende tien jaar te rekenen vanaf de eerste januari van het jaar volgend op hun sluiting wat boeken betreft of op hun datum wat andere stukken betreft"},{"id":"e4","sourceId":"vat-code-art-60","passageId":"p-0b5894fa8070c10077f8784c","quote":"van de handelsboeken, de boekingsstukken, de contracten, de stukken met betrekking tot de bestelling van goederen en diensten, tot de verzending, tot de afgifte en tot de levering van goederen, van de rekeninguittreksels, van de betalingsstukken"},{"id":"e5","sourceId":"vat-code-art-60","passageId":"p-4224fa9cfeaa2310615d8ccf","quote":"Daarenboven kan de Koning de in § 1 bedoelde bewaringstermijn verlengen, teneinde de controle van de ter uitvoering van artikel 49, 2° en 3°, verrichte herzieningen van de aftrek te verzekeren."},{"id":"e6","sourceId":"vat-code-art-60","passageId":"p-6935930f9ab85d551738102b","quote":"De boeken, facturen en andere stukken, waarvan dit wetboek of de ter uitvoering ervan gegeven regelen het houden, het opmaken of het uitreiken voorschrijven, dienen te worden bewaard door hen die ze hebben gehouden, opgemaakt, uitgereikt of ontvangen gedurende tien jaar"},{"id":"e7","sourceId":"vat-code-art-60","passageId":"p-44be5dddf7e4df5bf58e58bb","quote":"Daarenboven kan de Koning de in § 1 bedoelde bewaringstermijn verlengen"},{"id":"e8","sourceId":"vat-code-art-60","passageId":"p-1dc505e90a0ed12cf48a02d6","quote":"kan door of vanwege de Minister van Financiën, in afwijking van de §§ 1 en 3, aan door hem aan te duiden personen of groepen van personen, een kortere bewaringstermijn of een afwijking op de verplichting inzake het bewaren van de boeken, facturen of andere stukken worden toegestaan en de wijze van bewaren worden bepaald."},{"id":"e9","sourceId":"vat-code-art-60","passageId":"p-35a3d94986cbd5e3d5ee947a","quote":"dienen te worden bewaard door hen die ze hebben gehouden, opgemaakt, uitgereikt of ontvangen gedurende zeven jaar te rekenen vanaf de eerste januari van het jaar volgend op hun sluiting wat boeken betreft, op hun datum wat facturen of andere stukken betreft"},{"id":"e10","sourceId":"vat-code-art-60","passageId":"p-3f9e0fa4564f9b62086a8e8d","quote":"Daarenboven kan de Koning de in § 1 bedoelde bewaringstermijn verlengen"},{"id":"e11","sourceId":"vat-code-art-60","passageId":"p-452d695428fdb2e11284e380","quote":"In de gevallen waarin het bewaren van boeken, facturen of andere stukken aanleiding geeft tot ernstige moeilijkheden, kan door of vanwege de Minister van Financiën"},{"id":"e12","sourceId":"vat-code-art-60","passageId":"p-935a2e9952d171c6753d5080","quote":"Iedere belastingplichtige is ertoe gehouden de kopieën te bewaren van de facturen"},{"id":"e13","sourceId":"vat-code-art-60","passageId":"p-d341b7b790081a841d849eb0","quote":"De belastingplichtige mag de plaats van bewaring van de in paragraaf 1 bedoelde facturen en kopieën van facturen vrij bepalen"},{"id":"e14","sourceId":"vat-code-art-60","passageId":"p-074ed521df043d53791c5c01","quote":"Facturen moeten ofwel in een elektronisch formaat ofwel op papier worden bewaard."},{"id":"e15","sourceId":"vat-code-art-60","passageId":"p-998e3e7de14608fedfdc4d6f","quote":"van de handelsboeken, de boekingsstukken, de contracten, de stukken met betrekking tot de bestelling van goederen en diensten, tot de verzending, tot de afgifte en tot de levering van goederen, van de rekeninguittreksels, van de betalingsstukken"},{"id":"e16","sourceId":"vat-code-art-60","passageId":"p-ec7200fcf743c3bf8d377b47","quote":"een kortere bewaringstermijn of een afwijking op de verplichting inzake het bewaren van de originele boeken en stukken worden toegestaan en de wijze van bewaren worden bepaald."},{"id":"e17","sourceId":"vat-code-art-60","passageId":"p-e6a2ae0a357ded978278869d","quote":"een kortere bewaringstermijn of een afwijking op de verplichting inzake het bewaren van de originele boeken en stukken worden toegestaan en de wijze van bewaring worden bepaald."},{"id":"e18","sourceId":"vat-code-art-60","passageId":"p-4b00ad170f2da28dd34ccf2f","quote":"Art. 60, met ingang van 01.01.1993 [het artikel werd gewijzigd (Art. 74, W 28.12.1992)]"},{"id":"e19","sourceId":"vat-code-art-60","passageId":"p-eb15022a14cef4e61f68fbda","quote":"werd gewijzigd met ingang van 09.01.2006 (Art. 32, W 27.12.2005, B.S. 30.12.2005)"},{"id":"e20","sourceId":"vat-code-art-60","passageId":"p-9506db20334ac2711a741e8d","quote":"Art. 60, met ingang van 01.01.2013 [het artikel werd vervangen (Art. 36, W 17.12.2012 (I)"},{"id":"e21","sourceId":"vat-code-art-60","passageId":"p-b17f2c0392facf447cb3193f","quote":"dienen te worden bewaard gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op de datum van uitreiking."}],"actor":{"text":"Persons who kept, drew up, issued or received VAT books, invoices and documents (texts before 2013).","evidenceIds":["e1","e6"]},"action":{"text":"Had to keep them for ten years (texts from 1993, 1995 and 2004) and for seven years under the text from 9 January 2006, counted from 1 January after the closing of books or the date of the documents.","evidenceIds":["e1","e3","e6","e9"]},"conditions":[{"text":"Already in the 1993 text the duty extended to commercial documents such as contracts, order and delivery documents, bank statements and payment documents; computer-system data counted from the year after last use; the King could extend the period for deduction revisions.","evidenceIds":["e2","e4","e5","e7","e10","e15"]}],"exceptions":[{"text":"The Finance Minister could grant persons or groups of persons a shorter period or a derogation where retention caused serious difficulties and, in the texts from 1993, 1995 and 2004, set the manner of keeping; the text from 9 January 2006 no longer has those last words.","evidenceIds":["e8","e11","e16","e17"]}],"timing":[{"text":"Ten years from 1 January 1993; seven years from 9 January 2006 to 31 December 2012.","evidenceIds":["e1","e9","e18","e19","e20"]},{"text":"Art. 60 was replaced from 1 January 2013. The new text also set seven years for invoices; the version from 16 May 2014 already had the structure of the current article. The current rule is in lk-bcdfd2a0-e1c4-4743-96f2-300948ae051b.","evidenceIds":["e20","e21","e12","e13","e14"]}],"limitations":["Research packages rq-bc3d1a1a09190781ffbfa867d33c2259 (p-998e3e7de14608fedfdc4d6f, p-3bfd90c562c17dabb4f31f09, p-0b5894fa8070c10077f8784c, p-4224fa9cfeaa2310615d8ccf, p-6935930f9ab85d551738102b, p-44be5dddf7e4df5bf58e58bb, p-1dc505e90a0ed12cf48a02d6) and rq-abc810e872d30aa8804a6689043c16b0 (p-35a3d94986cbd5e3d5ee947a, p-3f9e0fa4564f9b62086a8e8d, p-452d695428fdb2e11284e380, p-935a2e9952d171c6753d5080, p-d341b7b790081a841d849eb0, p-074ed521df043d53791c5c01).","§ 3 of the texts from 1 January 1993 and 1 January 1995 (p-ec7200fcf743c3bf8d377b47 and p-e6a2ae0a357ded978278869d) was read as context for the Finance Minister's power; those passages are not in the research packages above.","Source: VAT Code art. 60 as published on FisconetPlus (vat-code-art-60): the current Dutch text '(Tekst met ingang van 01.01.2023)*retroactief' followed by earlier versions and a history list. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, and force on 8 December 2026 and later amendments were not verified.","Historical texts; the start date of each version is taken from FisconetPlus headings (1993: Act of 28 December 1992; 1995: royal decree of 23 December 1994; 2004: Act of 28 January 2004; 2006: Act of 27 December 2005). Transitional rules for documents already being kept were not read.","For Flie: no product change; only relevant if a company migrates very old records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1993-01-01","evidenceIds":["e18","e1"],"note":"Start of the oldest version quoted here, as given by FisconetPlus. An earlier version may have applied before."},"applicationUntil":{"status":"KNOWN","value":"2013-01-01","evidenceIds":["e20"],"note":"Exclusive. Art. 60 was replaced from this date by the Act of 17 December 2012, art. 36. No transitional rule for documents already being kept was read."},"intervals":[{"from":"1993-01-01","until":"2006-01-09","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"HISTORICAL_VERSION","evidenceIds":["e18","e1","e19"]},{"from":"2006-01-09","until":"2013-01-01","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"AMENDMENT","evidenceIds":["e19","e9","e20"]}],"verifiedOn":"2026-12-24"}}
```

## lk-40a87494-ab3b-4944-a54e-fce900c88cbc

- inputSha256: `48beff711961a562b85d335ac784a8a956db58378cd5c9e29002773202f1e79d`
- dependencyDigests: `{"lk-5f0f33e4-4d75-4627-a538-83c735dbad00": "bb77f0a17f0e87f1c3ccfd23c4c2ee9abb71e44a0eadca59f43c3b489581762e"}`
- passages: vat-rates-royal-decree-20-coordinated/p-3b9d8cb3eec5c6b1437b3ba9 (cited), vat-rates-royal-decree-20-coordinated/p-44df5536be372423eb4a8b1c (cited), vat-rates-royal-decree-20-coordinated/p-87dc8f517069889d5087fd14 (cited), vat-rates-royal-decree-20-coordinated/p-fd481cad0be35cfc95b8cfa5 (context), vat-rates-royal-decree-20-coordinated/p-fabddd8148b71c8767906fcc (context), vat-rates-royal-decree-20-coordinated/p-5adf841453ef5ebc44177ebd (context), vat-rates-royal-decree-20-coordinated/p-554072a0f5ac50a8a293c5f8 (cited), vat-rates-royal-decree-20-coordinated/p-3b406ed7601b3fe836becedf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-40a87494-ab3b-4944-a54e-fce900c88cbc","kind":"threshold","title":"From 1 January 2026 to 31 December 2030 the 6% VAT rate applies to supplying and installing heat pumps for heating in, on or right next to dwellings, subject to the conditions of § 2 (in particular an end consumer, private-home use and a dwelling first occupied in a calendar year less than ten years before the first invoice; see lk-5f0f33e4-4d75-4627-a538-83c735dbad00) (also when not immovable work, as heating or sanitary installation parts), except heat pumps combined with another heating appliance on the same hydronic system using another energy source and able to work separately and simultaneously (hybrid systems) and except heat pumps serving only pools, saunas and similar (royal decree no. 20, art. 1quater/1 § 1 and § 2, last paragraph)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-44df5536be372423eb4a8b1c","quote":"In afwijking van artikel 1 worden vanaf 1 januari 2026 tot en met 31 december 2030 onderworpen aan het verlaagd tarief van zes pct., het werk in onroerende staat dat tot voorwerp heeft de levering met plaatsing van warmtepompen die bestemd zijn voor verwarming, ongeacht of ze ook voor koeling kunnen worden gebruikt, in, op of in de onmiddellijke nabijheid van woningen"},{"id":"e2","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-44df5536be372423eb4a8b1c","quote":"met uitzondering van warmtepompen die worden gecombineerd met een ander verwarmingstoestel dat:"},{"id":"e3","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-44df5536be372423eb4a8b1c","quote":"samen met de warmtepomp is aangesloten op hetzelfde gemeenschappelijke hydronische warmtedistributiesysteem;"},{"id":"e4","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-44df5536be372423eb4a8b1c","quote":"gebruik maakt van een andere energiebron dan elektriciteit;"},{"id":"e5","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-44df5536be372423eb4a8b1c","quote":"zowel afzonderlijk als gelijktijdig kan functioneren;"},{"id":"e6","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-44df5536be372423eb4a8b1c","quote":"al dan niet gelijktijdig werd geïnstalleerd met de warmtepomp."},{"id":"e7","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-44df5536be372423eb4a8b1c","quote":"Wordt eveneens beoogd, in de mate waarin het geen werk in onroerende staat betreft"},{"id":"e8","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-87dc8f517069889d5087fd14","quote":"Het verlaagd tarief is niet van toepassing op de in paragraaf 1 bedoelde handelingen met betrekking tot de warmtepompen die uitsluitend instaan voor de warmtevoorziening van elementen van de woning die niet voor bewoning in de strikte zin worden gebruikt zoals zwembaden, sauna's en dergelijke installaties."},{"id":"e9","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-3b9d8cb3eec5c6b1437b3ba9","quote":"Artikel 1quater/1"},{"id":"e10","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-554072a0f5ac50a8a293c5f8","quote":"Koninklijk besluit tot wijziging van het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven wat de warmtepompen betreft"},{"id":"e11","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-554072a0f5ac50a8a293c5f8","quote":"Wijzigt met ingang van 01.01.2026"},{"id":"e12","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-44df5536be372423eb4a8b1c","quote":"de handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw of de plaatsing in de onmiddellijke nabijheid van een gebouw van de warmtepompen bedoeld in het eerste lid, als bestanddelen of het gedeelte van bestanddelen van sanitaire installatie of installatie voor centrale verwarming."},{"id":"e13","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-554072a0f5ac50a8a293c5f8","quote":"- KB nr. 20 art. 1quater"},{"id":"e14","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-3b9d8cb3eec5c6b1437b3ba9","quote":"[Tekst met ingang van 01.01.2026]"},{"id":"e15","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-87dc8f517069889d5087fd14","quote":"§ 2. De toepassing van het verlaagd tarief is onderworpen aan de volgende voorwaarden:"},{"id":"e16","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-87dc8f517069889d5087fd14","quote":"3° de handelingen worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in de loop van een kalenderjaar dat minder dan tien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;"}],"actor":{"text":"Contractors supplying and installing heat pumps for dwellings.","evidenceIds":["e1"]},"action":{"text":"Apply 6% VAT to the immovable work of supplying with installation of heating heat pumps (whether or not also cooling) in, on or right next to dwellings, and to supply and attachment of such heat pumps as parts of a central-heating or sanitary installation where that is not immovable work, if the conditions of § 2 are met.","evidenceIds":["e1","e7","e12"]},"conditions":[{"text":"The reduced rate is subject to the conditions of § 2, among them that the dwelling was first occupied in a calendar year less than ten years before the first invoice for the work; the full list is in lk-5f0f33e4-4d75-4627-a538-83c735dbad00.","evidenceIds":["e15","e16"]}],"exceptions":[{"text":"Excluded: heat pumps combined with another heating appliance connected to the same common hydronic distribution system, using an energy source other than electricity and able to operate separately and simultaneously, whether or not installed at the same time.","evidenceIds":["e2","e3","e4","e5","e6"]},{"text":"Excluded: heat pumps that only heat parts of the dwelling not used for living in the strict sense, such as pools and saunas.","evidenceIds":["e8"]}],"timing":[{"text":"From 1 January 2026 up to and including 31 December 2030. Editorial notes of the coordination (not decree text): the heading gives the art. 1quater/1 text as the version from 1 January 2026, and the recent-changes list says the royal decree of 18 December 2025 on heat pumps amends \"art. 1quater\" with effect from 1 January 2026; whether that decree inserted or replaced the article is not shown.","evidenceIds":["e1","e9","e10","e11","e13","e14"]}],"limitations":["Research package rq-1617a79328003048c829e930d1a18b4d. Passages cited: p-44df5536be372423eb4a8b1c, p-87dc8f517069889d5087fd14. Package rq-3011c6cf6591973dfec1573bab12bf29: p-554072a0f5ac50a8a293c5f8. Context: article heading p-3b9d8cb3eec5c6b1437b3ba9 (the passage labels say \"1quater\"; the heading shows the text is art. 1quater/1, art. 1quater having lapsed on 1 January 2024).","Source: royal decree no. 20 of 20 July 1970 on VAT rates, unofficial FisconetPlus coordination no. 39 (last amended by the royal decree of 14 February 2026); this is a secondary source, not the Official Gazette text, and force on 8 December 2026 was not verified. The coordination prints [historiek] links whose earlier versions were not read.","Existing proposition lk-90f17f68-1b26-456a-b442-776063df5808 (bill text, heat pumps until 31 December 2024) already notes this provision in a limitation; this proposition records the current coordinated text. The royal decree of 18 December 2025 itself (Official Gazette p. 99235) is not archived.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-5f0f33e4-4d75-4627-a538-83c735dbad00","evidenceIds":["e15"],"note":"Art. 1quater/1 § 2 makes the § 1 rate subject to its conditions ('De toepassing van het verlaagd tarief is onderworpen aan de volgende voorwaarden'), which lk-5f0f33e4-4d75-4627-a538-83c735dbad00 states."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e14"],"note":"First day of the period in art. 1quater/1 § 1 of royal decree no. 20 (FisconetPlus coordination; the amending royal decree of 18 December 2025 is not archived)."},"applicationUntil":{"status":"KNOWN","value":"2031-01-01","evidenceIds":["e1"],"note":"Exclusive. The last day of the reduced rate is 31 December 2030 (art. 1quater/1 § 1)."},"verifiedOn":"2026-12-24"}}
```

## lk-5f0f33e4-4d75-4627-a538-83c735dbad00

- inputSha256: `bb77f0a17f0e87f1c3ccfd23c4c2ee9abb71e44a0eadca59f43c3b489581762e`
- dependencyDigests: `{}`
- passages: vat-rates-royal-decree-20-coordinated/p-44df5536be372423eb4a8b1c (cited), vat-rates-royal-decree-20-coordinated/p-87dc8f517069889d5087fd14 (cited), vat-rates-royal-decree-20-coordinated/p-fd481cad0be35cfc95b8cfa5 (context), vat-rates-royal-decree-20-coordinated/p-3b9d8cb3eec5c6b1437b3ba9 (cited), vat-rates-royal-decree-20-coordinated/p-fabddd8148b71c8767906fcc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f0f33e4-4d75-4627-a538-83c735dbad00","kind":"obligation","title":"The 6% heat-pump rate, which applies only from 1 January 2026 to 31 December 2030, requires that the work is supplied and invoiced to an end consumer, on a dwelling used after the work exclusively or mainly as a private home and first occupied less than ten years before the first invoice, with a heat pump meeting the cited EU emission benchmarks and energy-label criterion; the invoice and its copy must state the justifying elements and a fixed \"Btw-tarief\" statement, and if the customer does not contest it in writing within one month the contractor is relieved of liability for the rate, except collusion (royal decree no. 20, art. 1quater/1 § 2)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-87dc8f517069889d5087fd14","quote":"de handelingen worden verstrekt en gefactureerd aan een eindverbruiker in de zin van rubriek XXXI, §§ 1 en 2, van tabel A van de bijlage van dit besluit;"},{"id":"e2","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-87dc8f517069889d5087fd14","quote":"de handelingen hebben betrekking op een woning die, na de uitvoering ervan, daadwerkelijk hetzij uitsluitend, hetzij hoofdzakelijk, als privéwoning wordt gebruikt;"},{"id":"e3","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-87dc8f517069889d5087fd14","quote":"de handelingen worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in de loop van een kalenderjaar dat minder dan tien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;"},{"id":"e4","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-87dc8f517069889d5087fd14","quote":"en waaraan een EU-energielabel is toegekend waaruit blijkt dat is voldaan aan het criterium van artikel 7, lid 2, van Verordening (EU) 2017/1369"},{"id":"e5","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-87dc8f517069889d5087fd14","quote":"de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen en bevatten de volgende vermelding:"},{"id":"e6","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-87dc8f517069889d5087fd14","quote":"\"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in een kalenderjaar dat minder dan tien jaar voorafgaat aan de datum van de eerste factuur met betrekking tot die werken"},{"id":"e7","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-87dc8f517069889d5087fd14","quote":"Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 5°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 5°."},{"id":"e8","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-87dc8f517069889d5087fd14","quote":"Wanneer minstens één van de onder (2) en (3) bedoelde voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten."},{"id":"e9","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-87dc8f517069889d5087fd14","quote":"de warmtepompen die het voorwerp uitmaken van de in paragraaf 1 bedoelde handelingen voldoen aan de benchmarks voor emissies als respectievelijk vastgesteld in bijlage V bij Verordening (EU) 2015/1189"},{"id":"e10","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-87dc8f517069889d5087fd14","quote":"en in bijlage V bij Verordening (EU) 2015/1185"},{"id":"e11","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-44df5536be372423eb4a8b1c","quote":"worden vanaf 1 januari 2026 tot en met 31 december 2030 onderworpen aan het verlaagd tarief van zes pct."},{"id":"e12","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-3b9d8cb3eec5c6b1437b3ba9","quote":"[Tekst met ingang van 01.01.2026]"}],"actor":{"text":"Contractor invoicing heat-pump installation at 6% under art. 1quater/1; the customer.","evidenceIds":["e5"]},"action":{"text":"Invoice only to an end consumer for a dwelling used afterwards (mainly) as a private home and first occupied less than ten years before the first invoice, for a qualifying heat pump; state on the invoice and its copy the justifying elements and the prescribed \"Btw-tarief\" statement.","evidenceIds":["e1","e2","e3","e4","e5","e6","e9","e10"]},"conditions":[{"text":"If at least one of conditions (2) and (3) of the statement is not met, the normal 21% rate applies and the customer is liable for the tax, interest and fines for those conditions.","evidenceIds":["e8"]}],"exceptions":[{"text":"Unless the parties colluded, the contractor is relieved of liability for the rate conditions when the customer does not contest the invoice in writing within one month of receipt.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The conditions belong to the reduced rate of § 1, which applies from 1 January 2026 up to and including 31 December 2030.","evidenceIds":["e11"]},{"text":"Customer's contest period: one month from receipt of the invoice.","evidenceIds":["e6"]}],"quantities":[{"text":"Dwelling first occupied less than ten years before the first invoice (the mirror image of the ten-year rule of rubric XXXI).","evidenceIds":["e3"]}],"limitations":["Research package rq-1617a79328003048c829e930d1a18b4d. Passages cited: p-87dc8f517069889d5087fd14.","Source: royal decree no. 20 of 20 July 1970 on VAT rates, unofficial FisconetPlus coordination no. 39 (last amended by the royal decree of 14 February 2026); this is a secondary source, not the Official Gazette text, and force on 8 December 2026 was not verified. The coordination prints [historiek] links whose earlier versions were not read.","The full prescribed statement continues after the quoted part; Flie must copy the exact statement from the authoritative text, not from this summary. The definition of end consumer in rubric XXXI § 2 (p-a99ea70bbc14ed68f07b74f9, outside the package) lists managers of certain collective housing; § 1 was not read for that definition. The EU emission benchmarks (Regulations 2015/1189 and 2015/1185) were not read.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e11","e12"],"note":"First day of the period in art. 1quater/1 § 1 of royal decree no. 20 (FisconetPlus coordination; the amending royal decree of 18 December 2025 is not archived)."},"applicationUntil":{"status":"KNOWN","value":"2031-01-01","evidenceIds":["e11"],"note":"Exclusive. The last day of the reduced rate is 31 December 2030 (art. 1quater/1 § 1)."},"verifiedOn":"2026-12-24"}}
```

## lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8

- inputSha256: `34451fd3cc6dc91d2fca921f5eadd733f9f23e0eaa79d76a8543213ddaba89d8`
- dependencyDigests: `{}`
- passages: vat-rates-table-a-xxxi/p-31a046b4ece21292d35bed6e (context), vat-rates-table-a-xxxi/p-40d045d3de929b8c406d8b51 (cited), vat-rates-table-a-xxxi/p-790ae06ec771e5bf323ee20f (context), vat-rates-table-a-xxxi/p-741684f4b6ac0f174d04a67f (context), vat-rates-table-a-xxxi/p-0bbfd53a625ca88e2b786387 (cited), vat-rates-table-a-xxxi/p-cc022031cc1ec265321bcdf7 (context), vat-rates-table-a-xxxi/p-82ce7fa7a2c474343f4a40b3 (context), vat-rates-table-a-xxxi/p-3b8363ce32308907003556d1 (cited), vat-rates-table-a-xxxi/p-e391cce40c9bf3f6df40641e (context), vat-rates-table-a-xxxi/p-c4a37fedc88148e3329036f9 (context), vat-rates-table-a-xxxi/p-27f7582253ac5e4d3ab13526 (cited), vat-rates-table-a-xxxi/p-79869f3f446665a7d4cbbaf2 (context), vat-rates-table-a-xxxi/p-03ad52474f1282ba2b56aaf9 (cited), vat-rates-table-a-xxxi/p-cdfb5e0ea71e38329ccca51f (cited), vat-rates-table-a-xxxi/p-d575a45a7a115e7629e94baa (context), vat-rates-table-a-xxxi/p-9a1c91b3b72437c2a4ccce67 (cited), vat-rates-table-a-xxxi/p-cb5712d214fb0e842bf45301 (cited), vat-rates-table-a-xxxi/p-079960d7ab1d456e5e57db3a (context), vat-rates-table-a-xxxi/p-36c5f8d76cd5dd2b67b700f1 (context), vat-rates-table-a-xxxi/p-02740017e0d7acb82b1d6a76 (context), vat-rates-table-a-xxxi/p-8f708916146447fc63d156cd (cited), vat-rates-table-a-xxxi/p-b8234317afcb46006e975329 (context), vat-rates-table-a-xxxi/p-e489dd2241656b751e4bb07f (context), vat-rates-table-a-xxxi/p-60c0bb65bf0e026c53a2f5c4 (cited), vat-rates-table-a-xxxi/p-1ecd43028101795a9c466bb7 (context), vat-rates-royal-decree-20-coordinated/p-7753134f00ad89114a60e634 (context), vat-rates-royal-decree-20-coordinated/p-66786c34b5d89af3c359d3d8 (cited), vat-rates-royal-decree-20-coordinated/p-6730c88754a2c7b18c17d241 (context), vat-rates-royal-decree-20-coordinated/p-4245f0e983fd09cb389b3348 (context), vat-rates-royal-decree-20-coordinated/p-f28ccbca03deb6c33de4c2c9 (cited), vat-rates-royal-decree-20-coordinated/p-54bd1a2150684d7730f6fc65 (context), vat-rates-table-a-xxxi/p-99ba0d13c0d7014f955c9cd2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8","kind":"amendment","title":"Historical, until 31 December 2021 (optional until 30 June 2022): under rubric XXXI (6% VAT on work on private dwellings) the contractor's invoice stated the elements justifying the rate on the basis of a clear and precise attestation by the customer, which relieved the contractor of liability for the rate; since 1 January 2022 a fixed statement on the invoice replaces it","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-table-a-xxxi","passageId":"p-40d045d3de929b8c406d8b51","quote":"5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, moeten, op basis van een duidelijk en nauwkeurig attest van de afnemer, melding maken van het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet naleven van onderhavige bepaling, ontlast het attest van de afnemer de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief."},{"id":"e2","sourceId":"vat-rates-table-a-xxxi","passageId":"p-0bbfd53a625ca88e2b786387","quote":"op basis van een duidelijk en nauwkeurig attest van de afnemer"},{"id":"e3","sourceId":"vat-rates-table-a-xxxi","passageId":"p-3b8363ce32308907003556d1","quote":"op basis van een duidelijk en nauwkeurig attest van de afnemer"},{"id":"e4","sourceId":"vat-rates-table-a-xxxi","passageId":"p-27f7582253ac5e4d3ab13526","quote":"op basis van een duidelijk en nauwkeurig attest van de afnemer"},{"id":"e5","sourceId":"vat-rates-table-a-xxxi","passageId":"p-cdfb5e0ea71e38329ccca51f","quote":"op basis van een duidelijk en nauwkeurig attest van de afnemer"},{"id":"e6","sourceId":"vat-rates-table-a-xxxi","passageId":"p-cb5712d214fb0e842bf45301","quote":"\"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat"},{"id":"e7","sourceId":"vat-rates-table-a-xxxi","passageId":"p-cb5712d214fb0e842bf45301","quote":"Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 5°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 5°."},{"id":"e8","sourceId":"vat-rates-table-a-xxxi","passageId":"p-9a1c91b3b72437c2a4ccce67","quote":"met ingang van 01.01.2022 (Art. 27, eerste lid, W 27.12.2021) – De belastingplichtigen mogen tot 30 juni 2022, in plaats van de vermelding op de factuur, gebruik maken van de attesten bedoeld in de rubrieken XXXI, XXXII, XXXIII en XXXVIII, in hun versie van toepassing vóór 1 januari 2022 (Art. 27, tweede lid, W 27.12.2021))"},{"id":"e9","sourceId":"vat-rates-table-a-xxxi","passageId":"p-8f708916146447fc63d156cd","quote":"met ingang van 01.01.2020 (Art. 27, eerste lid, W 27.12.2021)"},{"id":"e10","sourceId":"vat-rates-table-a-xxxi","passageId":"p-60c0bb65bf0e026c53a2f5c4","quote":"Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten."},{"id":"e11","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-66786c34b5d89af3c359d3d8","quote":"* Wet van 27.12.2021 - Wet houdende diverse bepalingen inzake belasting over de toegevoegde waarde (B.S. 31.12.2021 - Ed. 2, pg. 127779, Numac : 2021034489)\nWijzigt met ingang van 01.01.2022:"},{"id":"e12","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-66786c34b5d89af3c359d3d8","quote":"- Bijlage, tabel A, rubriek XXXI (§ 1, 3° en 5°, vervangen en § 1, aangevuld met een lid)"},{"id":"e13","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-f28ccbca03deb6c33de4c2c9","quote":"eveneens met ingang van 01.01.2022 (Art. 27, eerste lid, W 27.12.2021)"},{"id":"e14","sourceId":"vat-rates-table-a-xxxi","passageId":"p-8f708916146447fc63d156cd","quote":"Tabel A, Rubriek XXXI, met ingang van 01.01.2022 [§ 1, 3° en 5°, werden vervangen en de paragraaf werd aangevuld met een lid"},{"id":"e15","sourceId":"vat-rates-table-a-xxxi","passageId":"p-03ad52474f1282ba2b56aaf9","quote":"is van toepassing met ingang van 01.01.1993 (Art. 2, A t/m O, KB 29.12.1992)"},{"id":"e16","sourceId":"vat-rates-table-a-xxxi","passageId":"p-cdfb5e0ea71e38329ccca51f","quote":"op basis van een duidelijk en nauwkeurig attest van de afnemer, melding maken van het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet naleven van onderhavige bepaling, ontlast het attest van de afnemer de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief."}],"actor":{"text":"Contractors invoicing at the 6% rate of rubric XXXI and their customers.","evidenceIds":["e1","e6"]},"action":{"text":"Contractors had to state on the invoice and its copy, on the basis of a clear and precise attestation by the customer, that the elements justifying the reduced rate were present. The attestation relieved the contractor of liability for the rate, except in case of collusion or manifest non-compliance.","evidenceIds":["e1","e2","e3","e4","e5","e16"]},"conditions":[{"text":"Start date: the version heading gives 1 January 2022 (Act of 27 December 2021, art. 27, first paragraph) and the transitional note speaks of the versions applicable before 1 January 2022. One line of the same page's history list, itself headed 'met ingang van 01.01.2022', says 'met ingang van 01.01.2020' for the same change. FisconetPlus's coordination of royal decree no. 20 lists this change to rubric XXXI among the changes of that Act taking effect on 1 January 2022, and dates art. 27, first paragraph, to 1 January 2022 under rubric XXXII. The saved texts so point to 1 January 2022, and '2020' reads as a slip in one line; the Act itself is not archived.","evidenceIds":["e8","e9","e14","e11","e12","e13"]}],"timing":[{"text":"Transitional: until 30 June 2022 taxable persons could use the pre-2022 attestations (rubrics XXXI, XXXII, XXXIII and XXXVIII) instead of the invoice statement.","evidenceIds":["e8"]},{"text":"From 1 January 2022 the invoice and its copy carry a fixed \"Btw-tarief\" statement instead. If the customer does not contest it in writing within one month, the contractor is relieved of liability, except in case of collusion. The current rule is in lk-26061dab-8bbc-4ed1-8d97-dd95b68f7997.","evidenceIds":["e6","e7","e10","e8"]}],"limitations":["Research packages rq-b7d63c4bff3fd42a0444c03eaa9be19a (p-40d045d3de929b8c406d8b51, p-0bbfd53a625ca88e2b786387, p-3b8363ce32308907003556d1, p-cb5712d214fb0e842bf45301, p-9a1c91b3b72437c2a4ccce67, p-8f708916146447fc63d156cd, p-60c0bb65bf0e026c53a2f5c4) and rq-9f3e11f52515b61aa0984cdff669e820 (p-27f7582253ac5e4d3ab13526, p-cdfb5e0ea71e38329ccca51f).","Source: royal decree no. 20 on VAT rates, annex table A, rubric XXXI, as published on FisconetPlus (vat-rates-table-a-xxxi): the current text 'met ingang van 29.07.2025', a history list and earlier versions back to 1 January 1993. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, the start date of each version is FisconetPlus's, and force on 8 December 2026 was not verified.","The 1 January 2020 date appears once, in the history list. The Act of 27 December 2021 (Official Gazette of 31 December 2021, errata 10 February 2022) is not archived, so the 1 January 2022 date rests on FisconetPlus's version heading, its transitional note and its coordination of royal decree no. 20 (vat-rates-royal-decree-20-coordinated, an unofficial coordination and a secondary source), not on the Gazette text. The current statement is covered by lk-26061dab-8bbc-4ed1-8d97-dd95b68f7997.","For Flie: Flie does not decide the VAT rate. A quote or invoice can carry the rate and the statement the office chooses, and a work order can hold the dwelling's first-occupation year as office-entered data; historical conditions matter only for corrections of old invoices.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1993-01-01","evidenceIds":["e15","e16"],"note":"Start of the oldest version of rubric XXXI on FisconetPlus; its wording on the attestation is the same as in the later versions up to 2021. An earlier version may have applied before."},"applicationUntil":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e8","e14"],"note":"Exclusive. The attestation was replaced from 1 January 2022 (FisconetPlus: Act of 27 December 2021, art. 27, first paragraph; that Act is not archived)."},"transitional":[{"text":"Until 30 June 2022 taxable persons could still use the former attestations instead of the invoice statement.","evidenceIds":["e8"]}],"verifiedOn":"2026-12-24"}}
```

## lk-a3ace574-425d-4d8e-abd1-c74b1e369985

- inputSha256: `bf16473a71c3256b235110d6032e2c9b2ffe6c22e5f4e6478e0dbacf55cc1755`
- dependencyDigests: `{}`
- passages: vat-rates-table-a-xxxi/p-03ad52474f1282ba2b56aaf9 (cited), vat-rates-table-a-xxxi/p-cdfb5e0ea71e38329ccca51f (cited), vat-rates-table-a-xxxi/p-d575a45a7a115e7629e94baa (context), vat-rates-table-a-xxxi/p-c4a37fedc88148e3329036f9 (context), vat-rates-table-a-xxxi/p-27f7582253ac5e4d3ab13526 (cited), vat-rates-table-a-xxxi/p-79869f3f446665a7d4cbbaf2 (context), vat-rates-table-a-xxxi/p-82ce7fa7a2c474343f4a40b3 (context), vat-rates-table-a-xxxi/p-3b8363ce32308907003556d1 (cited), vat-rates-table-a-xxxi/p-e391cce40c9bf3f6df40641e (context), vat-rates-table-a-xxxi/p-741684f4b6ac0f174d04a67f (context), vat-rates-table-a-xxxi/p-0bbfd53a625ca88e2b786387 (cited), vat-rates-table-a-xxxi/p-cc022031cc1ec265321bcdf7 (context), vat-rates-table-a-xxxi/p-31a046b4ece21292d35bed6e (context), vat-rates-table-a-xxxi/p-40d045d3de929b8c406d8b51 (cited), vat-rates-table-a-xxxi/p-790ae06ec771e5bf323ee20f (context), vat-rates-table-a-xxxi/p-9a1c91b3b72437c2a4ccce67 (cited), vat-rates-table-a-xxxi/p-cb5712d214fb0e842bf45301 (cited), vat-rates-table-a-xxxi/p-079960d7ab1d456e5e57db3a (context), vat-rates-table-a-xxxi/p-2144de0e229a1102ce25ae51 (cited), vat-rates-table-a-xxxi/p-882ed9a3959f88c9194da305 (cited), vat-rates-table-a-xxxi/p-3f1991b1e1796833d4657412 (context), vat-rates-table-a-xxxi/p-46af62060bca1e5b483d6dfb (context), vat-rates-table-a-xxxi/p-e489dd2241656b751e4bb07f (context), vat-rates-table-a-xxxi/p-60c0bb65bf0e026c53a2f5c4 (cited), vat-rates-table-a-xxxi/p-1ecd43028101795a9c466bb7 (context), vat-rates-table-a-xxxi/p-8f708916146447fc63d156cd (cited), vat-rates-table-a-xxxi/p-b8234317afcb46006e975329 (cited), vat-rates-table-a-xxxi/p-e7fa609e487581416b13d179 (context), vat-rates-table-a-xxxi/p-8b482425cd3402278d457b06 (context), vat-rates-table-a-xxxi/p-beb79c68739291b2cf236152 (cited), vat-rates-table-a-xxxi/p-38f357b67c0bef804433425a (context), vat-rates-table-a-xxxi/p-02740017e0d7acb82b1d6a76 (context), vat-rates-table-a-xxxi/p-36c5f8d76cd5dd2b67b700f1 (context), vat-rates-royal-decree-20-coordinated/p-d916d78f32747bf92642d3da (context), vat-rates-royal-decree-20-coordinated/p-a7b3c0f4cca1db3790779f83 (cited), vat-rates-royal-decree-20-coordinated/p-317e21ca38b329df651fe1da (context), vat-rates-table-a-xxxi/p-99ba0d13c0d7014f955c9cd2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a3ace574-425d-4d8e-abd1-c74b1e369985","kind":"amendment","title":"Historical, until 2 November 2022: age condition for the 6% VAT rate of rubric XXXI (work on private dwellings). The dwelling had to be first occupied at least twenty years before the first chargeability of VAT (from 1 January 1993), fifteen years (from 1 November 1995), and fifteen calendar years before the first invoice (from 1 January 2022). Since 3 November 2022 ten calendar years are enough","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-table-a-xxxi","passageId":"p-cdfb5e0ea71e38329ccca51f","quote":"3° de handelingen moeten worden verricht aan een woning waarvan de eerste ingebruikneming ten minste twintig jaar voorafgaat aan het eerste tijdstip van verschuldigdheid van de BTW dat zich voordoet overeenkomstig artikel 22 van het Wetboek;"},{"id":"e2","sourceId":"vat-rates-table-a-xxxi","passageId":"p-27f7582253ac5e4d3ab13526","quote":"3° de handelingen moeten worden verricht aan een woning waarvan de eerste ingebruikneming ten minste vijftien jaar voorafgaat aan het eerste tijdstip van verschuldigdheid van de BTW dat zich voordoet overeenkomstig artikel 22 van het Wetboek (Vóór 1 november 1995 bedroeg de vereiste tijdspanne sedert de eerste ingebruikneming twintig jaar);"},{"id":"e3","sourceId":"vat-rates-table-a-xxxi","passageId":"p-3b8363ce32308907003556d1","quote":"ten minste vijftien jaar voorafgaat aan het eerste tijdstip van verschuldigdheid van de BTW"},{"id":"e4","sourceId":"vat-rates-table-a-xxxi","passageId":"p-0bbfd53a625ca88e2b786387","quote":"ten minste vijftien jaar voorafgaat aan het eerste tijdstip van verschuldigdheid van de BTW"},{"id":"e5","sourceId":"vat-rates-table-a-xxxi","passageId":"p-40d045d3de929b8c406d8b51","quote":"3° de handelingen moeten worden verricht aan een woning waarvan de eerste ingebruikneming ten minste vijftien jaar voorafgaat aan het eerste tijdstip van opeisbaarheid van de btw dat zich voordoet overeenkomstig artikel 22, § 1 of artikel 22bis van het Wetboek;"},{"id":"e6","sourceId":"vat-rates-table-a-xxxi","passageId":"p-cb5712d214fb0e842bf45301","quote":"3° de handelingen worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in de loop van een kalenderjaar dat ten minste vijftien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;"},{"id":"e7","sourceId":"vat-rates-table-a-xxxi","passageId":"p-882ed9a3959f88c9194da305","quote":"3° de handelingen worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in de loop van een kalenderjaar dat ten minste tien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;"},{"id":"e8","sourceId":"vat-rates-table-a-xxxi","passageId":"p-2144de0e229a1102ce25ae51","quote":"§ 1, eerste lid, werd gewijzigd met ingang van 03.11.2022 (Art. 24, W 16.10.2022, B.S. 24.10.2022 - Ed. 2, pg. 77534, Numac: 2022033779)"},{"id":"e9","sourceId":"vat-rates-table-a-xxxi","passageId":"p-60c0bb65bf0e026c53a2f5c4","quote":"3° de handelingen worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in de loop van een kalenderjaar dat ten minste tien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;"},{"id":"e10","sourceId":"vat-rates-table-a-xxxi","passageId":"p-b8234317afcb46006e975329","quote":"ten minste tien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;"},{"id":"e11","sourceId":"vat-rates-table-a-xxxi","passageId":"p-beb79c68739291b2cf236152","quote":"ten minste tien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;"},{"id":"e12","sourceId":"vat-rates-table-a-xxxi","passageId":"p-8f708916146447fc63d156cd","quote":"Tabel A, rubriek XXXI, met ingang van 01.11.1995 [§ 1, 3°, werd gewijzigd (Art. 2, A t/m C, KB 20.10.1995)]"},{"id":"e13","sourceId":"vat-rates-table-a-xxxi","passageId":"p-9a1c91b3b72437c2a4ccce67","quote":"§ 1, 3° en 5°, werd vervangen en de paragraaf werd aangevuld met een lid (Art. 23, W 27.12.2021, B.S. 31.12.2021 - Ed. 2, pg. 127779, Numac: 2021034489. Errata, B.S. 10.02.2022, pg. 9775) met ingang van 01.01.2022 (Art. 27, eerste lid, W 27.12.2021)"},{"id":"e14","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-a7b3c0f4cca1db3790779f83","quote":"XXXVIII. Renovatie en herstel van privéwoningen."},{"id":"e15","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-a7b3c0f4cca1db3790779f83","quote":"(De tekst van KB nr. 20, Tabel A, Rubriek XXXVIII, werd opgeheven met ingang van 03.11.2022 (Art. 25, W 16.10.2022, B.S. 24.10.2022 - Ed. 2, pg. 77534, Numac: 2022033779))"},{"id":"e16","sourceId":"vat-rates-table-a-xxxi","passageId":"p-03ad52474f1282ba2b56aaf9","quote":"is van toepassing met ingang van 01.01.1993 (Art. 2, A t/m O, KB 29.12.1992)"}],"actor":{"text":"Contractors invoicing immovable work on private dwellings at the 6% rate of rubric XXXI.","evidenceIds":["e1"]},"action":{"text":"Under rubric XXXI itself, the dwelling had to meet the age condition of the version in force: 20 years (1 January 1993 to 31 October 1995), 15 years before the first chargeability of VAT (1 November 1995 to 31 December 2021), 15 calendar years before the first invoice (1 January to 2 November 2022).","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Rubric XXXI was not the only rubric of table A on renovating private dwellings in those years: rubric XXXVIII ('Renovatie en herstel van privéwoningen') stood beside it until it was repealed from 3 November 2022, the day rubric XXXI went to ten years. Its text and its own age condition are not saved, so the periods above are rubric XXXI's own and do not show that a younger dwelling had no other route to the reduced rate.","evidenceIds":["e14","e15","e8"]}],"timing":[{"text":"Changes: 1 November 1995 (royal decree of 20 October 1995); 1 January 2022 (Act of 27 December 2021, art. 23); 3 November 2022 (Act of 16 October 2022, art. 24).","evidenceIds":["e2","e8","e12","e13"]},{"text":"From 3 November 2022 the condition is ten calendar years before the first invoice, also in the current text. The current rule is in lk-26061dab-8bbc-4ed1-8d97-dd95b68f7997.","evidenceIds":["e7","e8","e9","e10","e11"]}],"quantities":[{"text":"Until 2 November 2022: 20 years, then 15 years; in 2022 counted in calendar years before the first invoice. Ten years since 3 November 2022.","evidenceIds":["e1","e6","e7"]}],"limitations":["Research packages rq-b7d63c4bff3fd42a0444c03eaa9be19a (p-60c0bb65bf0e026c53a2f5c4, p-8f708916146447fc63d156cd, p-b8234317afcb46006e975329, p-beb79c68739291b2cf236152, p-2144de0e229a1102ce25ae51, p-882ed9a3959f88c9194da305, p-cb5712d214fb0e842bf45301, p-40d045d3de929b8c406d8b51, p-0bbfd53a625ca88e2b786387, p-3b8363ce32308907003556d1) and rq-9f3e11f52515b61aa0984cdff669e820 (p-27f7582253ac5e4d3ab13526, p-cdfb5e0ea71e38329ccca51f).","Source: royal decree no. 20 on VAT rates, annex table A, rubric XXXI, as published on FisconetPlus (vat-rates-table-a-xxxi): the current text 'met ingang van 29.07.2025', a history list and earlier versions back to 1 January 1993. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, the start date of each version is FisconetPlus's, and force on 8 December 2026 was not verified.","The source does not say to which works or invoices the ten-year rule applies from 3 November 2022 (for example works already invoiced in part); the Act of 16 October 2022 and the administration's comments are not archived. The current condition is also covered by lk-26061dab-8bbc-4ed1-8d97-dd95b68f7997 (coordinated text). One line of FisconetPlus's history list says 'met ingang van 01.01.2020' for the change by the Act of 27 December 2021; the version heading cited here, the transitional note and FisconetPlus's coordination of royal decree no. 20 say 1 January 2022 (see lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8). That Act is not archived.","Rubric XXXVIII is known here only from its heading and repeal note in FisconetPlus's unofficial coordination of royal decree no. 20 (vat-rates-royal-decree-20-coordinated, a secondary source); what it required in any year was not read and must not be inferred.","For Flie: Flie does not decide the VAT rate. A quote or invoice can carry the rate and the statement the office chooses, and a work order can hold the dwelling's first-occupation year as office-entered data; historical conditions matter only for corrections of old invoices.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1993-01-01","evidenceIds":["e16","e1"],"note":"Start of the oldest version of rubric XXXI on FisconetPlus. An earlier version may have applied before."},"applicationUntil":{"status":"KNOWN","value":"2022-11-03","evidenceIds":["e8","e7"],"note":"Exclusive. From this date the condition is ten years (Act of 16 October 2022, art. 24, according to FisconetPlus; that Act is not archived)."},"intervals":[{"from":"1993-01-01","until":"1995-11-01","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"HISTORICAL_VERSION","evidenceIds":["e16","e1","e12"]},{"from":"1995-11-01","until":"2022-01-01","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"AMENDMENT","evidenceIds":["e2","e12","e13"]},{"from":"2022-01-01","until":"2022-11-03","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"AMENDMENT","evidenceIds":["e6","e13","e8"]}],"verifiedOn":"2026-12-24"}}
```

## lk-44537055-77cf-4c23-a3ef-b7da245de5d9

- inputSha256: `ba38b3fecc632a3164637d00a2e0bba5c763d549cc987ecaebfda92b7259a64f`
- dependencyDigests: `{}`
- passages: vat-rates-table-a-xxxvii/p-3d5ec7e845a78e77ef4af0f5 (context), vat-rates-table-a-xxxvii/p-6b3b8fadb75c50a8892461a4 (cited), vat-rates-table-a-xxxvii/p-659b3f3e422d094f306443db (context), vat-rates-table-a-xxxvii/p-b3bd2d8d368c707aac5e4c8f (context), vat-rates-table-a-xxxvii/p-08b051d2252324dd76323251 (cited), vat-rates-table-a-xxxvii/p-47578d261dea07277fbd690a (context), vat-rates-table-a-xxxvii/p-4870c86291ae185e41773f55 (context), vat-rates-table-a-xxxvii/p-0a1abb34c8f801879f70a195 (cited), vat-rates-table-a-xxxvii/p-638d19de853b016c7aff07db (context), vat-circular-2025-c-2/p-54adcc0dc17840640a0982b6 (context), vat-circular-2025-c-2/p-06a4128360d2b22fa20d814c (cited), various-fiscal-provisions-act-2024-05-12/p-7002e7077c3644ddf68c8ea2 (context), various-fiscal-provisions-act-2024-05-12/p-7107ed97ed79b2cf52546de2 (cited), various-fiscal-provisions-act-2024-05-12/p-b12107b3bb72318a71a42fcb (context), various-fiscal-provisions-act-2024-05-12/p-f569f5b9083047b408544d26 (context), various-fiscal-provisions-act-2024-05-12/p-2e52c0e755d75f1cb22e805e (cited), various-fiscal-provisions-act-2024-05-12/p-9f30eebd9ceed97e322bcf61 (context), programme-act-2025-07-18/p-10c4cbbb5dddf19c2154d80e (context), programme-act-2025-07-18/p-b5b8e06bad644db1dd7f71dd (cited), programme-act-2025-07-18/p-72304fae201085ab103f1699 (context), programme-act-2025-07-18/p-616d332f59edda6873008295 (context), programme-act-2025-07-18/p-d52fa8469d04d41c6a755c85 (cited), programme-act-2025-07-18/p-d5d9fd25260ed5518fef12e2 (context), programme-act-2025-07-18/p-ac2e5e63234db8287739051c (context), programme-act-2025-07-18/p-0d003ee94f4f6f0ed99a152e (cited), programme-act-2025-07-18/p-56981f4faa6bf8bea1de7147 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-44537055-77cf-4c23-a3ef-b7da245de5d9","kind":"deadline","title":"Historical (text of 1 June 2024 to 28 July 2025; deadline passed): rubric XXXVII § 9: operations under the 31 December 2023 version that become subject to 6% under new §§ 1-2 from 1 January 2025, and operations under the 31 May 2024 version that become 6% under new § 4 from 1 June 2024, needed the new declaration, sent by 31 March 2025; FisconetPlus notes that circular 2025/C/2 of 8 January 2025 decided to read these dates as 1 July 2025 and 30 September 2025 because the Act of 10 December 2024 forgot to adapt them (administrative reading, not law)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-6b3b8fadb75c50a8892461a4","quote":"maken het voorwerp uit van de in paragraaf 1, tweede lid, 2°, of in paragraaf 2, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 januari 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen"},{"id":"e2","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-6b3b8fadb75c50a8892461a4","quote":"In het in het eerste lid bedoelde geval wordt de in paragraaf 1, tweede lid, 2°, a), of in paragraaf 2, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 31 maart 2025 verzonden overeenkomstig de in die bepalingen bedoelde nadere regels."},{"id":"e3","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-6b3b8fadb75c50a8892461a4","quote":"wanneer die handelingen vanaf 1 juni 2024 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 4 van deze rubriek in de versie van toepassing na 31 mei 2024."},{"id":"e4","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-08b051d2252324dd76323251","quote":"(*) De wet van 10.12.2024 (B.S. 24.12.2024) tot verlenging van de overgangsregeling tot uiterlijk 30.06.2025 liet bij vergetelheid na sommige data voorzien in § 9 van de vernieuwde rubriek XXXVII van tabel A van de bijlage bij het KB nr. 20 van 20.07.1970 aan te passen aan de verlengde toepassing van bedoelde overgangsmaatregelen."},{"id":"e5","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-08b051d2252324dd76323251","quote":"wanneer die handelingen vanaf 1 juli 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 1 of paragraaf 2 van deze rubriek in de versie van toepassing na 31 december 2023.'"},{"id":"e6","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-08b051d2252324dd76323251","quote":"bedoelde verklaring uiterlijk op 30 september 2025 verzonden overeenkomstig de in die bepalingen bedoelde nadere regels."},{"id":"e7","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-08b051d2252324dd76323251","quote":"Zie Circulaire 2025/C/2 van 08.01.2025 betreffende het verlaagd btw-tarief voor afbraak en heropbouw van woningen in het hele Belgische grondgebied, verlenging overgangsmaatregelen"},{"id":"e8","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-0a1abb34c8f801879f70a195","quote":"maken het voorwerp uit van de in paragraaf 1, tweede lid, 2°, of in paragraaf 2, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 januari 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen"},{"id":"e9","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-0a1abb34c8f801879f70a195","quote":"bedoelde verklaring uiterlijk op 31 maart 2025 verzonden overeenkomstig de in die bepalingen bedoelde nadere regels."},{"id":"e10","sourceId":"vat-circular-2025-c-2","passageId":"p-06a4128360d2b22fa20d814c","quote":"werd beslist dat § 9, van rubriek XXXVII, voormeld, als volgt moeten gelezen worden:"},{"id":"e11","sourceId":"vat-circular-2025-c-2","passageId":"p-06a4128360d2b22fa20d814c","quote":"bedoelde verklaring uiterlijk op 30 september 2025 verzonden overeenkomstig de in die bepalingen bedoelde nadere regels."},{"id":"e12","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-7107ed97ed79b2cf52546de2","quote":"Artikel 114 treedt in werking op de eerste dag van de maand na die waarin deze wet bekendgemaakt is in het Belgisch Staatsblad."},{"id":"e13","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-2e52c0e755d75f1cb22e805e","quote":"Publicatie: 29 mei 2024"},{"id":"e14","sourceId":"programme-act-2025-07-18","passageId":"p-b5b8e06bad644db1dd7f71dd","quote":"Art. 53. Rubriek XXXVII van tabel A van de bijlage bij hetzelfde besluit, ingevoegd bij de wet van 27 december 2006, vervangen bij de wet van 12 mei 2024 en gewijzigd bij de wet van 10 december 2024, wordt vervangen als volgt:"},{"id":"e15","sourceId":"programme-act-2025-07-18","passageId":"p-d52fa8469d04d41c6a755c85","quote":"Dit hoofdstuk treedt in werking op de dag van bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e16","sourceId":"programme-act-2025-07-18","passageId":"p-0d003ee94f4f6f0ed99a152e","quote":"Publicatie: 29 juli 2025"}],"actor":{"text":"Clients of demolition-rebuild works moving from the former rubric (or the 31 May 2024 text) to the new 6% regime.","evidenceIds":["e1"]},"action":{"text":"Had to send the client declaration of the new rubric (§ 1 or § 2, or § 4) to the Finance electronic address by 31 March 2025 under the legal text.","evidenceIds":["e1","e2","e3","e8","e9"]},"conditions":[{"text":"Conflict between the statute and the administrative reading: the text (1 January 2024 version § 8 and 1 June 2024 version § 9) says operations from 1 January 2025 (or from 1 June 2024 for § 4) and a declaration by 31 March 2025; circular 2025/C/2 of 8 January 2025 (archived, an instruction) says it was decided that § 9 must be read with 1 July 2025 and 30 September 2025, and FisconetPlus repeats this under the rubric. Both readings are recorded; a circular is guidance, not law.","evidenceIds":["e2","e4","e5","e6","e7","e10","e11"]}],"timing":[{"text":"Declaration by 31 March 2025 (text) or 30 September 2025 (circular reading).","evidenceIds":["e2","e6"]},{"text":"§ 9 applied from 1 June 2024 (Act of 12 May 2024, arts. 114 and 115). The rubric was replaced on 29 July 2025 (Programme Act of 18 July 2025, arts. 53 and 55).","evidenceIds":["e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-c940c09a356d9a5722f8768ca9abfe04. Passages cited: p-6b3b8fadb75c50a8892461a4 (§ 9, text from 1 June 2024), p-08b051d2252324dd76323251 (§ 9 with the FisconetPlus note, text from 24 December 2024), p-0a1abb34c8f801879f70a195 (§ 8, text from 1 January 2024).","Source: royal decree no. 20 on VAT rates, annex table A, rubric XXXVII, as published on FisconetPlus (vat-rates-table-a-xxxvii): the current text 'met ingang van 02.03.2026', a history list and earlier versions back to 1 January 2007. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, the start date of each version is FisconetPlus's, and force on 8 December 2026 was not verified.","Circular 2025/C/2 is archived (vat-circular-2025-c-2, FisconetPlus) and its remark has the same wording as the note under the rubric; it is an administrative instruction, not law, and it does not say who took the decision or on what legal basis. Under the project's rule on conflicting sources, the legal instrument's dates are the default and the circular reading is the company's own choice after advice; both deadlines have passed.","Historical. Bill text with the 31 March 2025 deadline: lk-44d305de-5acf-4768-b842-05593363f33b.","For Flie: Flie does not decide the VAT rate or file the client's declaration. A project can hold the client's declaration copy and the permit-application date as office-entered documents, and the office chooses the rate per invoice line.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-01","evidenceIds":["e12","e13"],"note":"First day of the month after the publication of the Act of 12 May 2024 (art. 115). The deadline for operations moving to new §§ 1 and 2 was already in § 8 of the text from 1 January 2024."},"applicationUntil":{"status":"KNOWN","value":"2025-07-29","evidenceIds":["e14","e15","e16"],"note":"Exclusive. Rubric XXXVII was replaced on this day. The legal deadline of 31 March 2025 had already passed."},"transitional":[{"text":"Administrative reading only (circular 2025/C/2): declaration by 30 September 2025. The circular does not say what happens to that date after the rubric was replaced on 29 July 2025; this is unknown.","evidenceIds":["e10","e11","e14"]}],"verifiedOn":"2026-12-24"}}
```

## lk-3fe6fa9d-41d1-4871-98b5-92dc52d14673

- inputSha256: `f8cf8b9a9765f8e4ab2ae2959972a08655a6693b34dd4ae12226e6435562b621`
- dependencyDigests: `{"lk-2ad3be53-a61f-4bc4-802d-704827eb38d3": "b316bb3c10a96145cc3fd334cebca1a8f6d206ecd006ca01be5ba378cc952477"}`
- passages: wellbeing-at-work-code-2017/p-61ba61891c816dffa450336c (context), wellbeing-at-work-code-2017/p-aad7eb694cd48c5cfc8c5ce4 (cited), wellbeing-at-work-code-2017/p-7163b0b86fb5754f16358435 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3fe6fa9d-41d1-4871-98b5-92dc52d14673","kind":"threshold","title":"Lead and its inorganic compounds: the binding biological limit value is 30 micrograms Pb per 100 ml blood up to and including 31 December 2028 and 15 from 1 January 2029; workers above it because of exposure before 9 April 2026 (but below 70, later 30) stay under regular health surveillance and may be permitted to continue lead work on a downward trend (Codex annex VI.1-2, point 1, a)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"Lood en de anorganische verbindingen daarvan"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"Tot en met 31 december 2028 is de bindende biologische grenswaarde 30"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"Vanaf 1 januari 2029 is de bindende biologische grenswaarde 15"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"Biomonitoring omvat meting van het bloedloodgehalte (PbB) aan de hand van absorptiespectrometrie of een methode die gelijkwaardige resultaten oplevert."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"Op regelmatige basis wordt gezondheidstoezicht uitgeoefend bij werknemers van wie het bloedloodgehalte de biologische grenswaarde van 30"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"maar lager ligt dan 70"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"Op regelmatige basis wordt gezondheidstoezicht uitgeoefend bij werknemers van wie het bloedloodgehalte de biologische grenswaarde van 15"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"maar lager ligt dan 30"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"r 9 april 2026"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"kan hun toestemming worden verleend om hun werk dat gepaard gaat met blootstelling aan lood, voort te zetten."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"<KB 2026-05-25/09, art. 3, 034; Inwerkingtreding : 13-06-2026>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"Bindende biologische grenswaarden en maatregelen voor gezondheidstoezicht"}],"actor":{"text":"Employer whose workers are exposed to lead and its inorganic compounds (the limit value binds work with the agent; the annex does not name who grants the permission to continue).","evidenceIds":["e1","e12"]},"action":{"text":"Applies the binding biological limit value for lead, measured as blood lead (PbB) by absorption spectrometry or an equivalent method; keeps workers whose blood lead exceeds the limit value because of exposure before 9 April 2026, but stays below 70 (from 2029: 30) micrograms Pb/100 ml, under regular health surveillance; where a downward trend towards the limit value is found they may be permitted to continue lead-exposed work.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"The transitional regime applies only to workers whose blood lead exceeds the limit value as a result of exposure before 9 April 2026 and is below 70 micrograms (up to 31 December 2028) or 30 micrograms (from 1 January 2029) Pb/100 ml.","evidenceIds":["e5","e6","e7","e8","e9"]}],"timing":[{"text":"30 micrograms Pb/100 ml blood up to and including 31 December 2028; 15 from 1 January 2029. According to the Justel amendment note (an annotation), the annex text comes from art. 3 of the royal decree of 25 May 2026, in force 13 June 2026.","evidenceIds":["e2","e3","e11"]}],"quantities":[{"text":"Limit values 30 then 15 micrograms Pb per 100 ml blood; transitional ceilings 70 then 30 micrograms Pb per 100 ml blood (the micro sign is a replacement character in the extraction; quotes stop before it).","evidenceIds":["e2","e3","e6","e8"]}],"limitations":["Split in LR5 improvement 2026-12-12 from lk-6d225808-837d-40a6-bcb3-be512f2cbf43 (research package rq-1b24a6ee7bf1ffea294c62cee70d27e0). Passages cited: p-aad7eb694cd48c5cfc8c5ce4.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The annex operates through art. VI.1-37, third paragraph (health surveillance mandatory where annex VI.1-2 sets a binding biological limit value, according to the annex procedures), modelled in lk-2ad3be53-a61f-4bc4-802d-704827eb38d3 (successor of the split lk-1d8c296b-7d98-4806-acca-83585eed0e1b). When surveillance shows the limit value exceeded, arts. VI.1-42 and VI.1-43 (read, p-e79a34b46b31611ab3c568ac and p-fb78cd6c8d3c1521327196c7) require the occupational physician to inform the worker and the employer to review the risk analysis and measures without delay; they are not modelled here (art. VI.1-42 is modelled in lk-f44d1176-7571-473c-a022-b1c1f1200c72). 'vóór' is garbled in the extraction, so the 9 April 2026 quote begins mid-word. Who grants the permission to continue work is not stated in the annex and stays unknown. Flie should not store blood values.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6d225808-837d-40a6-bcb3-be512f2cbf43","evidenceIds":["e1"],"note":"Atomic successor of the compound record."},{"type":"DEPENDS_ON","target":"lk-2ad3be53-a61f-4bc4-802d-704827eb38d3","evidenceIds":["e12"],"note":"Art. VI.1-37, third paragraph, makes health surveillance mandatory where annex VI.1-2 sets a binding biological limit value ('Bindende biologische grenswaarden'); the target, a successor of the split lk-1d8c296b-7d98-4806-acca-83585eed0e1b, models that article. The record does not depend on art. VI.1-42 (lk-f44d1176-7571-473c-a022-b1c1f1200c72)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-13","evidenceIds":["e11"],"note":"Justel note under annex VI.1-2: royal decree of 25 May 2026, art. 3. That decree is not archived, so its own article on entry into force was not read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule itself. The value 30 (ceiling 70) ends on 31 December 2028 and 15 (ceiling 30) follows, see the intervals."},"intervals":[{"from":"2026-06-13","until":"2029-01-01","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"AMENDMENT","evidenceIds":["e11","e2","e5","e6"]},{"from":"2029-01-01","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"APPLICATION","evidenceIds":["e3","e7","e8"]}],"verifiedOn":"2026-12-24"}}
```

## lk-943f9b75-a7fa-4831-a465-2c9797f136e6

- inputSha256: `b380622141ba32bfc56c6dae79eb03aa298dfe5f396b7297e6e4f6b50c790a49`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-50ea2a874770e9a07610d44a (cited), wellbeing-at-work-code-2017/p-dbd7061ed63736628af1fedc (cited), wellbeing-at-work-code-2017/p-bd4825aaf65539e0a5f36c5b (context), wellbeing-at-work-code-2017/p-b009bea09946cc889b51204b (context), wellbeing-at-work-code-2017/p-c900bfec86466fd81b3f7f47 (context), wellbeing-at-work-code-2017/p-f7374c7f111037c04ec86788 (cited), wellbeing-at-work-code-2017/p-a951546ba7c47a5e220f9a98 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-521d555cba5c97866f08f22b (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-76091c9e4c311b278c5bd5b0 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-e88be04237c25be99914dc4b (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-c033d484843fbeb0de0a350c (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-9a723a8595af7de13e4cb034 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-943f9b75-a7fa-4831-a465-2c9797f136e6","kind":"obligation","title":"Only where workers handle asbestos in the permitted treatment and dumping of materials from demolition and asbestos-removal works, or where demolition or asbestos removal is carried out near a place where workers of the employer in whose establishment it takes place work, the occupational physician, after consulting the safety prevention adviser and with the Committee's agreement, designates the workstations for airborne asbestos sampling and the sampling durations from the laboratory's sampling strategy, with individual sample durations based on optimal filter loading (point 7.2 of NBN ISO 14966:2021, or point 4.4 of NBN T96-102 for measurements under that standard up to and including 20 December 2027); without Committee agreement the inspector decides and may impose extra measurements at any time (Code arts. VI.3-24 and VI.3-25)","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-dbd7061ed63736628af1fedc","quote":"De preventieadviseur-arbeidsarts wijst na overleg met de preventieadviseur arbeidsveiligheid"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-dbd7061ed63736628af1fedc","quote":"de werkposten aan waar de monsternemingen zullen plaatshebben en bepaalt er de duur van, rekening houdend met de door het laboratorium opgestelde monsternemingsstrategie."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-dbd7061ed63736628af1fedc","quote":"en na akkoord van het Comit"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-dbd7061ed63736628af1fedc","quote":"De duur van de afzonderlijke monsternemingen wordt eveneens bepaald door rekening te houden met de optimale filterbelasting, vermeld onder punt [3 7.2 van de norm NBN ISO 14966:2021]3."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-dbd7061ed63736628af1fedc","quote":"In geval er geen akkoord wordt bereikt binnen het Comit"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-dbd7061ed63736628af1fedc","quote":"wordt dit voorgelegd aan de met het toezicht belaste ambtenaar die ambtshalve deze werkposten en de duur van deze monsternemingen bepaalt. Deze laatste kan te allen tijde bijkomende metingen opleggen."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-dbd7061ed63736628af1fedc","quote":"In afwijking van het tweede lid, mag de meting tot en met 20 december 2027 worden verricht volgens de norm NBN T96-102. In dat geval wordt de duur van de afzonderlijke monsternemingen eveneens bepaald door rekening te houden met de optimale filterbelasting, vermeld onder punt 4.4 van deze norm."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-dbd7061ed63736628af1fedc","quote":"(4)<KB 2025-12-19/29, art. 62, 033; Inwerkingtreding : 21-12-2027>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-50ea2a874770e9a07610d44a","quote":"De bepalingen van de artikelen VI.3-25 en VI.3-26 zijn uitsluitend van toepassing in de volgende gevallen :"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-50ea2a874770e9a07610d44a","quote":"wanneer de werknemers belast worden met de toegelaten werkzaamheden bedoeld in artikel VI.3-13, tweede lid, waarbij asbest behandeld wordt;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-50ea2a874770e9a07610d44a","quote":"wanneer de werken tot sloop of verwijdering van asbest worden uitgevoerd in de omgeving van een plaats waar er werknemers werken van de werkgever in wiens inrichting de verwijderingswerken worden uitgevoerd."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f7374c7f111037c04ec86788","quote":"In afwijking van het eerste lid zijn het behandelen en storten van materialen die afkomstig zijn van sloop- en asbestverwijderingswerken toegelaten."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-dbd7061ed63736628af1fedc","quote":"(3)<KB 2025-12-19/29, art. 16, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e14","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e15","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-76091c9e4c311b278c5bd5b0","quote":"wordt het vierde lid, ingevoegd bij dit besluit, opgeheven met ingang van 21 december 2027."},{"id":"e16","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-c033d484843fbeb0de0a350c","quote":"worden de woorden \"4.4 van de norm NBN T96-102\" vervangen door de woorden \"7.2 van de norm NBN ISO 14966:2021\";"}],"actor":{"text":"The employer's prevention adviser-occupational physician (preventieadviseur-arbeidsarts), after consulting the prevention adviser for occupational safety and with the Committee's agreement; failing agreement, the inspector.","evidenceIds":["e1","e3","e5","e6"]},"action":{"text":"Designate the workstations where airborne asbestos samples will be taken and set their duration, taking account of the sampling strategy drawn up by the laboratory; the duration of individual samples also takes account of the optimal filter loading under point 7.2 of NBN ISO 14966:2021.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Art. VI.3-25 applies exclusively (art. VI.3-24) when workers are charged with the work permitted by art. VI.3-13, second paragraph (treating and dumping materials from demolition and asbestos-removal works) in which asbestos is handled, or when demolition or asbestos-removal works are carried out near a place where workers of the employer in whose establishment the removal works take place are working.","evidenceIds":["e9","e10","e11","e12"]},{"text":"If no agreement is reached within the Committee, the matter goes to the inspector, who designates the workstations and sampling durations ex officio and may impose additional measurements at any time.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"By way of derogation, the measurement may be made under NBN T96-102 up to and including 20 December 2027; the individual sample duration then takes account of the optimal filter loading under point 4.4 of that standard.","evidenceIds":["e7"]}],"timing":[{"text":"The reference to NBN ISO 14966:2021 and the derogation for NBN T96-102 apply from 22 December 2025 (royal decree of 19 December 2025, arts. 16 and 64). The derogation is repealed from 21 December 2027 (art. 62); 20 December 2027 is its last day. The rest of the article continues.","evidenceIds":["e16","e14","e15","e7","e8","e13"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 12 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","The measurement method of art. VI.3-19 (NBN ISO 14966:2021 or an equivalent or more precise alternative, at least 4 hours of sampling, limit of quantification of 1,000 fibres/m3) is stated in lk-d6c72927-5930-4b4f-b2dc-adca9f1383ef and not repeated here. Arts. VI.3-18 (recognised laboratories, NBN EN ISO/IEC 17025 accreditation by 20 December 2029, sampling strategy under NBN EN 689), VI.3-20 (representative of an eight-hour reference period) and VI.3-26 (also limited by art. VI.3-24) are not restated. The standards are not archived and were not read.","This record replaces lk-7d6c8fe9-ad65-469b-b760-423c6e96039b for its art. VI.3-25 part; the art. VI.3-19 part is stated elsewhere (see above).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SUPERSEDES","target":"lk-7d6c8fe9-ad65-469b-b760-423c6e96039b","evidenceIds":["e1"],"note":"Replaces the compound record for its art. VI.3-25 part, now with the art. VI.3-24 scope; the art. VI.3-19 method part is stated in lk-d6c72927-5930-4b4f-b2dc-adca9f1383ef."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e14","e16","e13"],"note":"Art. 64 of the royal decree of 19 December 2025. An earlier wording of the article, with point 4.4 of NBN T96-102 as the general rule, applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the main rule. Only the derogation for NBN T96-102 ends: 20 December 2027 is its last day, see the intervals."},"intervals":[{"from":"2025-12-22","until":"2027-12-21","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"AMENDMENT","evidenceIds":["e14","e16","e7","e15"]},{"from":"2027-12-21","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"EXPIRATION","evidenceIds":["e15","e4"]}],"verifiedOn":"2026-12-24"}}
```

## lk-be3ba36f-dcb8-43ab-b2a8-a08c344dcea6

- inputSha256: `eb78d2f728378aedfedeb574bee52c79489796fcc8bd8c65210d1364a9c54d0f`
- dependencyDigests: `{}`
- passages: withholding-scales-annex-iii-income-2026/p-1efa27f5553709151be543d1 (cited), withholding-scales-annex-iii-income-2026/p-52df1ab2bf9c1103f723d2b2 (cited), withholding-scales-annex-iii-income-2026/p-b68efd8af8138d362ec94bfa (context), withholding-scales-annex-iii-income-2026/p-acd7295a00bfe19b00094817 (context), withholding-scales-annex-iii-income-2026/p-020b15d50a6e5b8424336348 (cited), withholding-scales-annex-iii-income-2026/p-6e6beacfc559ea998f002bc2 (context), rva-temporary-unemployment-wage-ceiling-t66/p-d60f385d22f36b6336f777f6 (context), rva-temporary-unemployment-wage-ceiling-t66/p-0ecf16a498c0cdbb2d4e503f (cited), rva-temporary-unemployment-wage-ceiling-t66/p-e0cfbfd67ce416776a982434 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-be3ba36f-dcb8-43ab-b2a8-a08c344dcea6","kind":"financial","title":"Withholding tax of 26.75% (without reduction; 2026 scales, rate for 2027 not verified) on the statutory and extra-statutory allowances paid or granted to temporarily unemployed persons, by derogation from the 10.09% rate for unemployment allowances, on income paid or granted from 1 January 2026 (annex III to the royal decree implementing the Income Tax Code 1992, nos. 79.1 and 79.2.2)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"withholding-scales-annex-iii-income-2026","passageId":"p-52df1ab2bf9c1103f723d2b2","quote":"79.2.2. In afwijking van nr. 79.1 zijn de wettelijke en extra-wettelijke uitkeringen die worden"},{"id":"e2","sourceId":"withholding-scales-annex-iii-income-2026","passageId":"p-52df1ab2bf9c1103f723d2b2","quote":"betaald of toegekend aan tijdelijk werklozen zoals bedoeld in artikel 27, 2°, van het koninklijk"},{"id":"e3","sourceId":"withholding-scales-annex-iii-income-2026","passageId":"p-52df1ab2bf9c1103f723d2b2","quote":"bedrijfsvoorheffing onderworpen tegen het tarief van 26,75 pct. (zonder vermindering)."},{"id":"e4","sourceId":"withholding-scales-annex-iii-income-2026","passageId":"p-1efa27f5553709151be543d1","quote":"afdelingen 2 en 3, zijn aan de bedrijfsvoorheffing onderworpen tegen het tarief van 10,09 pct."},{"id":"e5","sourceId":"withholding-scales-annex-iii-income-2026","passageId":"p-020b15d50a6e5b8424336348","quote":"bron verschuldigd op inkomsten betaald of toegekend vanaf 01.01.2026 (KB 11.12.2025 -"},{"id":"e6","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0ecf16a498c0cdbb2d4e503f","quote":"Un précompte professionnel de 26,75 % est retenu sur toutes les allocations de chômage temporaire."}],"actor":{"text":"Whoever pays or grants statutory or extra-statutory allowances to temporarily unemployed persons within the meaning of art. 27, 2°, of the royal decree of 25 November 1991 (the withholding agent; who that is for each payment is set by the Income Tax Code, which was not read for this record).","evidenceIds":["e1","e2"]},"action":{"text":"Withholds professional withholding tax at 26.75%, without reduction, on those statutory and extra-statutory allowances, by derogation from the general rate of 10.09% (without reduction) that no. 79.1 applies to statutory and extra-statutory unemployment allowances. The rate therefore also covers extra-statutory supplements paid on top of the temporary-unemployment benefit, not only the RVA benefit.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Annex III in the version archived applies to income paid or granted from 1 January 2026 (royal decree of 11 December 2025). The versions for earlier and later income years are not archived and were not read, so the rate outside 2026 income is unknown here.","evidenceIds":["e5"]}],"quantities":[{"text":"26.75%, without reduction (general unemployment-allowance rate of no. 79.1: 10.09%).","evidenceIds":["e3","e4"]},{"text":"Guidance (RVA leaflet T66, not law): a withholding tax of 26.75% is withheld on all temporary-unemployment allowances.","evidenceIds":["e6"]}],"limitations":["The benefit itself is in lk-08b87e97-1139-4707-9ede-712c2b710ef2. The withholding-tax scales are another instrument and are normally replaced each income year.","Source: annex III to the royal decree implementing the Income Tax Code 1992, coordinated version for income paid or granted from 1 January 2026 (withholding-scales-annex-iii-income-2026, FisconetPlus, legislation). Art. 27, 2°, of the royal decree of 25 November 1991 (definition of a temporarily unemployed person) was not re-read for this record.","The archived version notes that the royal decree of 11 December 2025 was ratified by an Act of 23 September 2026; the effect of that ratification was not analysed here.","For Flie: no calculation; employer supplements are computed by the payroll provider.","Research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ea62d999-2c8d-4467-9ac4-79a4b6fcd11d","evidenceIds":["e1","e2","e3","e6"],"note":"Atomic successor for the withholding-tax rule of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e5"],"note":"Heading of annex III: scales for income paid or granted from 1 January 2026 (royal decree of 11 December 2025). The same rate may have applied before."},"applicationUntil":{"status":"UNKNOWN","note":"The heading gives no end date, but these scales are normally replaced for each income year. No version for 2027 is archived, so it is unknown whether the rate continues from 1 January 2027."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ten-year-liability-insurance-act-2017 p-dacbaa59b1ff199b163302fa (context by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 2.Voor de toepassing van deze wet wordt verstaan onder:
1° aannemer: iedere natuurlijke of rechtspersoon, die zich er toe verbindt om voor rekening van een ander en tegen rechtstreekse of onrechtstreekse vergoeding, in volledige onafhankelijkheid maar zonder vertegenwoordigingsbevoegdheid, een bepaald onroerend werk op woningen die in België gelegen zijn te verrichten waarvoor de tussenkomst van een architect verplicht is krachtens artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;
2° architect: elke natuurlijke persoon of rechtspersoon die ertoe gemachtigd is het beroep van architect uit te oefenen overeenkomstig artikel 2 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect wanneer zijn tussenkomst wettelijk verplicht is krachtens artikel 4 van dezelfde wet en voor zover zijn of haar activiteit betrekking heeft op in België uitgevoerde werken en geleverde prestaties;
3° andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid maar zonder vertegenwoordigingsbevoegdheid, immateriële prestaties te verrichten die betrekking hebben op een bepaald onroerend werk op woningen die in België gelegen zijn. Het betreft onroerende werken waarvoor de tussenkomst van de architect verplicht is krachtens artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;
4° woning: gebouw bestemd voor bewoning;
Hieronder wordt verstaan een gebouw of het gedeelte van een gebouw, inzonderheid een eengezinswoning of een appartement, dat van bij de aanvang van de onroerende werken wegens zijn aard uitsluitend of hoofdzakelijk is bestemd voor bewoning door een gezin of door een alleenstaande, en waar de verschillende gezinsactiviteiten worden uitgeoefend.
Zijn geen woning in de zin van deze omschrijving: de kamers in gemeenschappelijke gebouwen, d.w.z. de gebouwen waarvan ten minste één woonplaats of een sanitair lokaal wordt gebruikt door meerdere personen die onderling geen familiale band met elkaar hebben.
De Koning kan specifieke vormen van bewoning uitsluiten van het begrip woning.
5° [1 verzekeringsonderneming: de verzekeringsonderneming zoals gedefinieerd door artikel 5, 6°, en 7°, van de wet van 4 april 2014 betreffende de verzekeringen;]1
[1 6° de FSMA: de Autoriteit voor Financiële Diensten en Markten, bedoeld in artikel 44 van de wet van 2 augustus 2002 betreffende het toezicht op de financiële sector en de financiële diensten;
7° de minister: de minister bevoegd [2 voor Verzekeringen;]2]1
[2 8° gesloten ruwbouw: de elementen die bijdragen tot de stabiliteit of de stevigheid van het bouwwerk alsook de elementen die voor de wind- en waterdichtheid van het bouwwerk zorgen.]2
----------
(1)<W 2018-07-30/47, art. 96, 002; Inwerkingtreding : 15-09-2018>
(2)<W 2019-05-09/16, art. 23, 003; Inwerkingtreding : 01-07-2018>
```

### ten-year-liability-insurance-act-2017 p-ed06e887faccc786deb35a7d (cited by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 3.Voor de toepassing van deze wet wordt met verzekering van de tienjarige burgerlijke aansprakelijkheid bedoeld, de verzekering die de burgerlijke aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek dekt, voor een periode van tien jaar na de aanvaarding van de werken, beperkt tot de soliditeit, stabiliteit en waterdichtheid van de gesloten ruwbouw, wanneer deze laatste de soliditeit of de stabiliteit van de woning in gevaar brengt, met uitsluiting van:
1° de schade ingevolge radioactiviteit;
2° de schade voortvloeiend uit lichamelijke letsels [1 ...]1;
3° de schade van esthetische aard;
4° de zuivere immateriële schade;
5° de zichtbare schade of schade die door de verzekerde is gekend op het moment van voorlopige oplevering of die rechtstreeks volgt uit fouten, gebreken of wanprestaties door hem gekend op het moment van voormelde oplevering;
6° de schade ingevolge niet-accidentele pollutie;
7° de meerkosten voortvloeiend uit de wijzigingen en/of verbeteringen aan de woning na schadegeval;
8° de materiële en immateriële schade lager dan 2 500 euro. Dit bedrag is verbonden met de ABEX-index, met als basisindex deze van het eerste semester van 2007 en de index te weerhouden voor de indexatie zijnde deze op het moment van de aangifte van het schadegeval;
[1 9° schade voor dewelke de regelgeving een financiële tussenkomst voorziet ten voordele van slachtoffers van terreurdaden.]1
De uitsluitingen bepaald in de wet van 4 april 2014 betreffende de verzekeringen zijn eveneens van toepassing.
----------
(1)<W 2019-05-09/16, art. 23, 003; Inwerkingtreding : 01-07-2018>
```

### ten-year-liability-insurance-act-2017 p-39c70c9b6991eb3d2e283cd4 (context by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 4. Wordt beschouwd als verzekerde, elke natuurlijke persoon of rechtspersoon die het beroep van architect, aannemer of andere dienstverlener van de bouwsector uitoefent en die vermeld wordt in de verzekeringsovereenkomst, evenals zijn aangestelden en onderaannemers.
Het personeel, de stagiairs, de leerlingen en andere medewerkers van een natuurlijke persoon of rechtspersoon die het beroep van architect, aannemer of andere dienstverlener van de bouwsector uitoefenen, worden beschouwd als zijn aangestelden wanneer zij voor zijn rekening handelen.
Zijn eveneens gedekt in het geval van een rechtspersoon, de bestuurders, zaakvoerders, leden van het directiecomité en alle andere organen van de rechtspersoon die belast zijn met het beheer of het bestuur van de rechtspersoon, welke de benaming van hun functie ook is, wanneer zij handelen voor rekening van de rechtspersoon in het kader van de uitoefening van het beroep van architect, van aannemer of van andere dienstverlener in de bouwsector.
Hoofdstuk 3. - Verplichting tot verzekering
```

### ten-year-liability-insurance-act-2017 p-bcb68c6c6370f5c37696ad56 (context by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 6. In de verzekeringsovereenkomst mag de dekking van de aansprakelijkheid bedoeld in artikel 3, per schadegeval, voor het totaal van de materiële en immateriële schade niet lager zijn dan :
1° 500 000 euro, ingeval de waarde van de wederopbouw van het gebouw bestemd voor bewoning 500 000 euro overstijgt;
2° de waarde van de wederopbouw van de woning, indien de waarde van de wederopbouw van het gebouw bestemd voor bewoning minder bedraagt dan 500 000 euro.
De bedragen bedoeld in het eerste lid zijn gekoppeld aan de ABEX-index, met als basisindex deze van het eerste semester van 2007 en de index te weerhouden voor de indexatie zijnde deze op het moment van de aangifte van het schadegeval.
```

### ten-year-liability-insurance-act-2017 p-46474f927ee10df92f9b9ae7 (cited by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 7. De waarborg van de verzekering bedoeld in artikel 3 dekt de schade opgelopen gedurende de periode van tien jaar volgend op de aanvaarding van de werken en die het gevolg is van de aansprakelijkheid van de verzekeringsplichtige.
```

### ten-year-liability-insurance-act-2017 p-5be9be1bc982d0615d1d9626 (context by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 8. De verzekeringen bedoeld in deze wet en die de aansprakelijkheid dekken van de aannemers, architecten en andere dienstverleners in de bouwsector mogen worden onderschreven ofwel onder de vorm van een jaarpolis ofwel onder de vorm van een polis per project.
Deze verzekeringen kunnen deel uitmaken van een globale verzekering onderschreven voor rekening van alle verzekeringsplichtigen die op een bepaalde werf moeten optreden. In dit geval is de verzekeringnemer, behoudens andersluidend beding, steeds verzekerd.
In het geval dat er een globale verzekering wordt onderschreven voor een project, zullen alle betrokkenen, die door deze globale verzekering worden gedekt, vrijgesteld zijn van een individuele verzekering voor dat project.
```

### civil-code-book-7-act-2026 p-0a6c89a60d1c0ab1a60941b6 (context by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 37. In artikel 2.4.2.2, § 3, van het Belgisch Scheepvaartwetboek, worden de woorden "Titel XIII van boek III van het Burgerlijk Wetboek" vervangen door "Titel 4 van boek 7 van het Burgerlijk Wetboek".
Afdeling 7. - Wijziging van de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect
```

### civil-code-book-7-act-2026 p-a312a9d3346a8a92a60875d6 (cited by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 38. In artikel 3, eerste lid, inleidende zin, van de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect worden de woorden "de artikelen 1792 en 2270 van het Burgerlijk Wetboek dekt, voor een periode van tien jaar na de aanvaarding van de werken" vervangen door de woorden "artikel 7.4.57 van het Burgerlijk Wetboek dekt, voor elk conformiteitsgebrek dat zich voordoet ten laatste tien jaar vanaf de aanvaarding van het bouwwerk".
```

### civil-code-book-7-act-2026 p-ca60cab7189bb50d0496d2fe (cited by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 39. In artikel 7 van dezelfde wet worden de woorden "gedurende de periode van tien jaar volgend op de aanvaarding van de werken en" vervangen door de woorden "voor elk conformiteitsgebrek dat zich voordoet ten laatste tien jaar vanaf de aanvaarding van het bouwwerk".
Afdeling 8. - Wijziging van de wet van 9 mei 2019 betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid van architecten, landmeters-experten, veiligheids- en gezondheidscoördinatoren en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van diverse wetsbepalingen betreffende de verzekering burgerrechtelijke aansprakelijkheid in de bouwsector
```

### civil-code-book-7-act-2026 p-ae98c82f9a537068d0a700de (context by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 40. In artikel 3 van de wet van 9 mei 2019 betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid van architecten, landmeters-experten, veiligheids- en gezondheidscoördinatoren en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van diverse wetsbepalingen betreffende de verzekering burgerrechtelijke aansprakelijkheid in de bouwsector worden de woorden "de artikelen 1792 en 2270" vervangen door "artikel 7.4.57".
Afdeling 9. - Wijziging van de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen
```

### civil-code-book-7-act-2026 p-9b050d20d4c883a5b70e6267 (cited by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 49. De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-7-act-2026 p-a1b1b703e0b194d9db44abbe (cited by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 50. Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### civil-code-book-7-act-2026 p-5b6ea5b8f1133c3afcd8e3f1 (context by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-0743 Integraal Verslag : 16 juli 2026
```

### civil-code-book-7-act-2026 p-01593d547a6ddaa2caf5a56e (context by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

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

### civil-code-book-7-act-2026 p-da7fd04b0ab41bd3c847781a (cited by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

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

### civil-code-book-7-act-2026 p-816dfffbce92f163f1326254 (context by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### civil-code-book-7-act-2026 p-7185c63506fb839b07bfd8b0 (context by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 48. De artikelen VI.43 en VI.44 van het Wetboek van economisch recht worden opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### ten-year-liability-insurance-act-2017 p-1ae061e0838f27ad45322ee4 (cited by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 5. Iedere architect, aannemer of andere dienstverlener van de bouwsector waarvan de tienjarige burgerlijke aansprakelijkheid in het gedrang kan komen als gevolg van handelingen die hij beroepshalve op in België gelegen woningen verricht of van handelingen van zijn aangestelden, wordt verplicht gedekt door een verzekering bedoeld in artikel 3.
```

### ten-year-liability-insurance-act-2017 p-9f11a10424ff3fdb970c429d (cited by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 21.De bepalingen van deze wet en van haar uitvoeringsbesluiten zijn van toepassing op de verzekeringsovereenkomsten onderschreven vanaf de inwerkingtreding van deze wet en van haar uitvoeringsbesluiten.
De verzekeringsondernemingen gaan over tot de formele aanpassing van de verzekeringsovereenkomsten en andere verzekeringsdocumenten aan de bepalingen van deze wet en van haar uitvoeringsbesluiten ten laatste op de datum van wijziging, hernieuwing, verlenging of omvorming van de lopende overeenkomsten.
Zij geldt voor werken in onroerende staat waarvan de definitieve stedenbouwkundige vergunning werd afgeleverd na inwerkingtreding van deze wet.
[1 Gedurende een jaar te rekenen vanaf de inwerkingtreding van deze wet, is indien het gaat om een overeenkomst als bedoeld bij artikel 1 van de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen, de wet van toepassing op onroerende werken voor dewelke de aanvraag tot stedenbouwkundige vergunning later valt dan de inwerkingtreding van deze wet.]1
----------
(1)<W 2019-05-09/16, art. 30, 003; Inwerkingtreding : 01-07-2018>
```

### ten-year-liability-insurance-act-2017 p-cfb8434f6b28a7693cba052f (cited by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 22. Met uitzondering van artikel 10 dat in werking treedt op 1 december 2017, treedt deze wet in werking op 1 juli 2018.
```

### ten-year-liability-insurance-act-2017 p-64f0c51dda17d33bd532aaa8 (context by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers : (www.dekamer.be) Stukken : 54-2412 (2016/2017) Integraal Verslag : 11 mei 2017.
```

### ten-year-liability-insurance-act-2017 p-fad626b986c95ac0bc2691fa (context by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 20/1. [1 Deze wet wordt ook "Wet betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid in de bouwsector" genoemd.]1
----------
(1)<Ingevoegd bij W 2019-05-09/16, art. 29, 003; Inwerkingtreding : 01-07-2018>
```

### various-fiscal-provisions-act-2024-05-12 p-6ae75c8fc9e0f5bdad3b4388 (context by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Art. 3. Artikel 68 van hetzelfde Wetboek wordt aangevuld met een lid, luidende:
"Wanneer evenwel in de aanschaffingswaarde of beleggingswaarde van de vaste activa die in nieuwe staat tot stand worden gebracht, bezoldigingen zijn begrepen, waarvan de werkgever in toepassing van titel 6, hoofdstuk 1, afdeling 4, onderafdeling 3, een deel of het geheel van de bedrijfsvoorheffing niet in de Schatkist heeft gestort, mag deze niet doorgestorte bedrijfsvoorheffing niet in de berekeningsbasis van de investeringsaftrek worden opgenomen.".
```

### various-fiscal-provisions-act-2024-05-12 p-13beed4942e931556e450e3c (cited by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Art. 4. Artikel 69 van hetzelfde Wetboek, vervangen bij de wet van 28 juli 1992 en laatstelijk gewijzigd bij de wet van 25 november 2021, wordt vervangen als volgt:
"Art. 69. De investeringsaftrek komt in mindering van de winst of de baten van het belastbare tijdperk waarin de vaste activa zijn verkregen of tot stand gebracht en kent volgende aftrekcategorieën:
1° de basisaftrek van 10 pct.;
2° de verhoogde thematische aftrek van 40 pct.;
3° de technologie-aftrek van 13,5 pct.
De belastingplichtige kan voor éénzelfde vast actief slechts één aftrekcategorie kiezen.
De in het eerste lid, 1°, bedoelde basisaftrek wordt verhoogd met 10 percentpunten indien het digitale vaste activa betreft."
```

### various-fiscal-provisions-act-2024-05-12 p-195f694d210cc512c4eabe1f (cited by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Art. 5. In titel II, hoofdstuk II, afdeling IV, onderafdeling III, onderdeel B, 2°, van hetzelfde Wetboek, wordt een artikel 69/1 ingevoegd, luidende:
"Art. 69/1. § 1. De verhoogde thematische aftrek bedoeld in artikel 69, eerste lid, 2°, kent volgende thema's waarbinnen de investeringen moeten gebeuren:
1° investering in efficiënt energieverbruik en hernieuwbare energie;
2° investering in koolstofemissievrij vervoer;
3° milieuvriendelijke investering;
4° ondersteunende digitale investering.
De verhoogde thematische aftrek kan niet worden toegepast door ondernemingen in moeilijkheden of door een onderneming waarvoor een bevel tot terugvordering uitstaat ingevolge een besluit van de Commissie die een door België verleende steun onrechtmatig en onverenigbaar met de interne markt heeft verklaard.
De verhoogde thematische aftrek kan bovendien enkel worden toegepast op vaste activa waarvoor geen gewestelijke steun wordt aangevraagd, behalve in de gevallen die door de Koning worden bepaald.
§ 2. De aftrek voor investeringen in efficiënt energieverbruik en hernieuwbare energie bedoeld in paragraaf 1, eerste lid, 1°, betreffen aanschaffingen van vaste activa voor de productie van hernieuwbare energie en het efficiënt verbruik van energie.
De Koning bepaalt, wijzigt of vervangt in een besluit vastgelegd na overleg in de Ministerraad, op basis van het energiebeleid en de budgettaire impact, de lijst van de in het eerste lid bedoelde vaste activa, na voorafgaandelijk advies van de Overleggroep Staat-Gewesten voor de energie ingericht door het samenwerkingsakkoord van 18 december 1991 tussen de Staat, het Waals gewest, het Vlaams gewest en het Brussels gewest betreffende de coördinatie van de activiteiten verbonden aan Energie. Deze lijst wordt de "energie-investeringslijst" genoemd.
Het in het tweede lid bedoelde advies wordt verwacht binnen de drie maanden na de vraag van de minister van Financiën tot advies.
Indien de in het tweede lid bedoelde overleggroep geen advies overmaakt binnen de drie maanden, wordt door de minister van Financiën een adviesvraag gesteld aan de verschillende ministers van Energie in België afzonderlijk, met een antwoordtermijn van één maand.
Indien in het vierde lid bedoelde geval, één of meerdere van de bevoegde ministers van Energie geen antwoord op de adviesvraag geven binnen de termijn van een maand, kan zonder hun advies overgegaan worden tot de overlegging van het ontwerp van besluit houdende de opmaak, wijziging of vervanging van de energie-investeringslijst.
De energie-investeringslijst, een wijziging of een latere toevoeging eraan is drie jaar geldig.
Bij gebrek aan een tijdige aanneming van een nieuwe lijst zal de Koning de geldigheidstermijn van de energie-investeringslijst éénmalig met een termijn van twee jaar verlengen.
§ 3. De aftrek voor investeringen in koolstofemissievrij vervoer bedoeld in paragraaf 1, eerste lid, 2°, betreffen aanschaffingen van vaste activa voor vervoersmiddelen die geen CO2 uitstoten.
De Koning bepaalt, wijzigt of vervangt in een besluit vastgelegd na overleg in de Ministerraad, op basis van het transportbeleid en de budgettaire impact, de lijst van de in het eerste lid bedoelde vaste activa, na voorafgaandelijk advies gevraagd aan de minister bevoegd voor Mobiliteit. Deze lijst wordt de "vervoer-investeringslijst" genoemd.
Het in het tweede lid bedoelde advies wordt verwacht binnen de drie maanden na de vraag van de minister van Financiën tot advies.
Indien de minister bevoegd voor Mobiliteit geen antwoord op de adviesvraag geeft binnen de drie maanden, kan, in afwijking van het tweede lid, zonder voorafgaandelijk advies overgegaan worden tot de overlegging van het ontwerp van besluit houdende de opmaak, wijziging of vervanging van de vervoer-investeringslijst.
De vervoer-investeringslijst, een wijziging of een latere toevoeging eraan is drie jaar geldig.
```

### various-fiscal-provisions-act-2024-05-12 p-bf68cab2f662f9119f7ff798 (context by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Art. 12. In artikel 77 van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 10 augustus 2015, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "ingevolge artikel 69, § 1, eerste lid, 2°, f)" telkens vervangen door de woorden "bedoeld in artikel 69, derde lid";
2° tussen het eerste lid en het tweede lid, dat het derde lid wordt, wordt een lid ingevoegd, luidende:
"De Koning kan in de in artikel 69/1, §§ 2 tot 5 bedoelde lijsten een maximumbedrag inschrijven voor één of meerdere specifieke vaste activa die in aanmerking komen voor de verhoogde thematische aftrek.";
3° het vroegere tweede lid, dat het derde lid wordt, wordt vervangen als volgt:
"De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de in de artikelen 69/1, §§ 2 tot 5, en 75 bedoelde lijsten en hun eventuele éénmalige verlenging met inbegrip van de in het tweede lid bedoelde maximumbedragen, en van de in uitvoering van het eerste lid, eerste streepje, genomen besluiten. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad worden de lijsten en besluiten geacht nooit uitwerking te hebben gehad."
4° in het vroegere derde lid, dat het vierde lid wordt, worden de woorden "op de verhoogde aftrek ingevolge artikel 69, § 1, eerste lid, 2°, a) tot e) en 3° " vervangen door de woorden "op de aftrekken bedoeld in artikel 69, eerste lid, 2° en 3° ";
5° het artikel wordt aangevuld met een lid, luidende:
"De Koning bepaalt de aanvraagprocedure, de vorm en inhoud van het in artikel 69/3 bedoelde attest dat de bevoegde ministers moeten afleveren."
```

### various-fiscal-provisions-act-2024-05-12 p-63cfa357cc38ec4a633e9a60 (cited by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Art. 13. In artikel 201 van hetzelfde Wetboek, vervangen bij de wet van 28 juli 1992 en laatstelijk gewijzigd bij de programmawet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° de inleidende zin van paragraaf 1, eerste lid, wordt vervangen als volgt:
" § 1. De in artikel 69, eerste lid, 1°, bedoelde basisaftrek van de investeringsaftrek bedraagt:";
2° paragraaf 1, eerste lid, 1°, wordt vervangen als volgt:
"1° voor vaste activa verkregen of tot stand gebracht door een vennootschap die als kleine vennootschap wordt aangemerkt voor het aanslagjaar dat verbonden is aan het belastbare tijdperk waarin die investeringen worden verricht, 10 pct. van de aanschaffings- of beleggingswaarde van de nieuwe materiële of immateriële vaste activa voor zover deze vaste activa rechtstreeks verband houden met de bestaande of geplande economische werkzaamheid die door de vennootschap werkelijk wordt uitgeoefend. Evenwel wordt dit basispercentage verhoogd met 10 percentpunten als het digitale vaste activa betreft;";
3° in paragraaf 1, derde lid, worden de woorden "en met betrekking tot de van 1 januari 2019 tot 31 december 2021 verkregen of tot stand gebrachte vaste activa, in de twee volgende belastbare tijdperken" opgeheven;
4° in paragraaf 1, worden het vierde, vijfde en zesde lid opgeheven;
5° in paragraaf 1, zevende lid, dat het vierde lid wordt, worden de woorden "artikelen 69, § 1, eerste lid, 2°, a) en b) en 70, eerste lid, 1°, " vervangen door de woorden "artikelen 69, eerste lid, 2° en 3°, en 70,";
6° paragraaf 2 wordt vervangen als volgt:
" § 2. Het percentage van de verhoogde thematische aftrek bedoeld in artikel 69, eerste lid, 2°, bedraagt 30 pct. voor vennootschappen die niet als kleine vennootschappen worden aangemerkt voor het aanslagjaar dat verbonden is aan het belastbare tijdperk waarin die investeringen worden verricht."
```

### various-fiscal-provisions-act-2024-05-12 p-0e34395863b736e7eb8fa612 (context by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Art. 14. In artikel 289quater, eerste lid, van hetzelfde Wetboek, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 22 december 2008, worden de woorden "artikel 69, § 1, eerste lid, 2°, a) en b)," vervangen door de woorden "artikel 69/2".
```

### various-fiscal-provisions-act-2024-05-12 p-7f0846c235af92d978c9f98b (cited by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Art. 20. In titel X van hetzelfde Wetboek, wordt een artikel 552 ingevoegd, luidende:
"Art. 552. Voor de activa die werden verkregen of tot stand gebracht voor 1 januari 2025, worden de artikelen 69 tot 77, 201 en 289quater tot novies toegepast zoals deze bestonden voor te zijn vervangen of gewijzigd door de wet van 12 mei 2024 houdende diverse fiscale bepalingen."
```

### various-fiscal-provisions-act-2024-05-12 p-71ee8c68a67ce870175d79c4 (cited by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Art. 21. Artikel 2 treedt in werking op 1 januari 2025 en is van toepassing vanaf aanslagjaar 2026 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2025.
De artikelen 3 tot 17 en 20 zijn van toepassing op vanaf 1 januari 2025 verkregen of tot stand gebrachte vaste activa.
```

### various-fiscal-provisions-act-2024-05-12 p-c53bcc1adedd27f6d3e8864c (context by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Artikel 18 treedt in werking vanaf aanslagjaar 2024.
```

### various-fiscal-provisions-act-2024-05-12 p-f68a8af3d80caba457ca3c09 (context by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Art. 19. In artikel 530, § 1, eerste lid, van hetzelfde Wetboek, ingevoegd bij de wet van 23 december 2005 en gewijzigd bij de wet van 22 december 2008, worden de woorden "zoals ze bestonden voor ze werden gewijzigd bij de artikelen 4 en 8 van de wet van 12 mei 2024 houdende diverse fiscale bepalingen, of de artikelen 69, eerste lid, 3°, en 70, tweede lid," ingevoegd tussen de woorden de woorden "bepaalde investeringsaftrekken" en de woorden "voor de drie voorafagaande aanslagjaren".
```

### various-fiscal-provisions-act-2024-05-12 p-f569f5b9083047b408544d26 (context by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1, lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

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
Dossiernummer : 2024051211
Naar boven
Naar boven
```

### various-fiscal-provisions-act-2024-05-12 p-2e52c0e755d75f1cb22e805e (cited by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1, lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
Titel
2024004641
12 MEI 2024. - Wet houdende diverse fiscale bepalingen(NOTA : Raadpleging van vroegere versies vanaf 29-05-2024 en tekstbijwerking tot 27-02-2026)
Bron: Financiën
Publicatie: 29 mei 2024
Nummer: 2024004641
bladzijde: 65677
Dossiernummer: 2024-05-12/11
Inwerkingtreding :
1 januari 2021 (Art.68-Art.69)
27 december 2021 (Art.64)
1 januari 2023 (Art.18) (Art.22)
31 december 2023 (Art.29) (Art.29-Art.45) (Art.30) (Art.31) (Art.32) (Art.33) (Art.34) (Art.35) (Art.36) (Art.37) (Art.39) (Art.40) (Art.41) (Art.42) (Art.43) (Art.44) (Art.45)
1 januari 2024 (Art.23) (Art.24-Art.26) (Art.47-Art.50) (Art.52-Art.54) (Art.56-Art.60) (Art.74-Art.75)
1 juni 2024 (Art.114) (Art.62) (Art.64-Art.66)
8 juni 2024 (Art.108) (Art.109) (Art.81) (Art.82)
1 januari 2025 (Art.19) (Art.2) (Art.20) (Art.3-Art.17)
1 januari 2026 (Art.51)
1 januari 2028 (Art.100) (Art.101) (Art.102) (Art.103) (Art.104) (Art.105) (Art.106) (Art.107) (Art.83) (Art.83-Art.107) (Art.84) (Art.85) (Art.86) (Art.87) (Art.88) (Art.89) (Art.90) (Art.91) (Art.92) (Art.93) (Art.94) (Art.95) (Art.96) (Art.97) (Art.98) (Art.99)
Erratum :Publicatie van 8 juli 2024, nummer 2024006422, bladzijde 81276, Rechtzetting beeld van de officiële publicatie
```

### various-fiscal-provisions-act-2024-05-12 p-9f30eebd9ceed97e322bcf61 (context by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1, lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
Deze tekst heeft de volgende teksten gewijzigd:
1970072012 2024004641 1936033102 2021043625 1927030201 2004021170 2023048529
3 gearchiveerde versies
1 uitvoeringbesluit
```

### act-2025-12-18-various-tax p-bddd69355bb8ff1ec4a53771 (context by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Art. 31. In artikel 72 van hetzelfde Wetboek, gewijzigd bij het koninklijk besluit van 20 juli 2000, zelf gewijzigd bij het koninklijk besluit van 13 juli 2001, wordt het tweede lid opgeheven.
```

### act-2025-12-18-various-tax p-f33bd478095efa17cae6c7f7 (cited by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Art. 32. In artikel 201 van hetzelfde Wetboek, vervangen bij de wet van 28 juli 1992 en laatstelijk gewijzigd bij de wet van 12 mei 2024, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, inleidende zin, worden de woorden "artikel 69, eerste lid, 1° " vervangen door de woorden "artikel 69, eerste lid, 1°, en derde lid";
2° in paragraaf 1, eerste lid, 1°, worden de woorden "Evenwel wordt dit basispercentage verhoogd met 10 percentpunten als het digitale vaste activa betreft" opgeheven;
3° in paragraaf 1, eerste lid, wordt een bepaling onder 1° /1 ingevoegd, luidende:
"1/1° voor digitale vaste activa verkregen of tot stand gebracht door een vennootschap die als kleine vennootschap wordt aangemerkt voor het aanslagjaar dat verbonden is aan het belastbare tijdperk waarin die investeringen worden verricht, het basispercentage, zoals bedoeld in de bepaling onder 1°, verhoogd met 10 percentpunten;";
4° in paragraaf 1, eerste lid, 2°, worden de woorden "in de bepaling onder 1° " vervangen door de woorden "in de bepalingen onder 1° en 1° /1";
5° in paragraaf 1 wordt het derde lid opgeheven;
6° in paragraaf 1, in het vroegere vierde lid, dat het derde lid wordt, worden de woorden "artikelen 69, eerste lid, 2° en 3°, en 70" vervangen door de woorden "artikelen 69, eerste lid, 3°, en 70" en worden de woorden "en voor die belastingplichtige, worden de in artikel 72, tweede lid, bedoelde bedragen van 620.000 euro en 2.480.000 euro respectievelijk op 310.000 euro en 1.240.000 euro bepaald. Deze bedragen worden jaarlijks aan het indexcijfer van de consumptieprijzen van het Rijk aangepast. Die aanpassing gebeurt met behulp van de in artikel 178, § 3, eerste lid, 2°, bepaalde coëfficiënt" opgeheven;
7° paragraaf 2 wordt opgeheven;
8° in paragraaf 1, eerste lid, inleidende zin, worden de woorden " § 1. De in artikel 69" vervangen door de woorden "De in artikel 69".
```

### act-2025-12-18-various-tax p-626f54d8ec1376615154d5eb (cited by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Art. 33. De artikelen 30, 31 en 32, 1° tot 6°, zijn van toepassing op activa verkregen of tot stand gebracht vanaf 1 januari 2025.
```

### act-2025-12-18-various-tax p-d066038afa56a7850ea5b762 (cited by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Artikel 32, 7° en 8°, treedt in werking vanaf aanslagjaar 2027.
Afdeling 6. - Onderhoudsuitkeringen
```

### act-2025-12-18-various-tax p-73f2bc499e66c7b06e874703 (context by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Art. 34. In artikel 99 van hetzelfde Wetboek, gewijzigd bij de wet van 26 december 2015, worden de volgende wijzigingen aangebracht:
1° de woorden "80 pct." worden vervangen door de woorden "70 pct.";
2° de woorden "70 pct." worden vervangen door de woorden "60 pct.";
3° de woorden "60 pct." worden vervangen door de woorden "50 pct.".
```

### act-2025-12-18-various-tax p-ca98e79192a2fc61350d8360 (context by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Artikel 23, 5°, treedt in werking op 1 januari 2030.
Afdeling 5. - Investeringsaftrek
```

### act-2025-12-18-various-tax p-544b34955ca80de6070dfbd2 (cited by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Art. 30. In artikel 69/1, § 1, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 12 mei 2024, wordt het derde lid opgeheven.
```

### act-2025-12-18-various-tax p-cf7e9a975e0b6aeb9fbe0baf (context by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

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
Dossiernummer : 2025121806
Naar boven
Naar boven
```

### act-2025-12-18-various-tax p-4b765a058a4155c7af6b920f (cited by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Titel
2025009647
18 DECEMBER 2025. - Wet houdende diverse bepalingen
Bron: Kanselarij van de Eerste Minister
Publicatie: 30 december 2025
Nummer: 2025009647
bladzijde: 97989
Dossiernummer: 2025-12-18/06
Inwerkingtreding : 9 januari 2026
Erratum :Publicatie van 15 januari 2026, nummer 2026200051, bladzijde 2114, Rechtzetting beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2000012029 2000012173 2000012174 2005021175 2008003294 2012021092 2012003257 2013203870 2016022135 2021033910 2024005174 2024011458 2018031445 1971031602 1981001048 1991003014 1927030201 1978070303 2011022356 2023048600 1994021117 2024202431 2010A09589 1969070305
```

### act-2025-12-18-various-tax p-727d529f916b1d50440cfd3b (context by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Inhoudstafel
TITEL I. - ALGEMENE BEPALING
```

### various-fiscal-provisions-act-2024-05-12 p-fd4c1ff28a7aaa8db8471ea1 (context by lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1)

```text
Bij gebrek aan een tijdige aanneming van een nieuwe lijst zal de Koning de geldigheidstermijn van de vervoer-investeringslijst éénmalig met een termijn van twee jaar verlengen.
§ 4. De aftrek voor milieuvriendelijke investeringen bedoeld in paragraaf 1, eerste lid, 3°, betreft aanschaffingen van vaste activa die een gunstige milieu-impact hebben buiten de in de paragrafen 2 en 3 bedoelde specifieke gevallen.
De Koning bepaalt, wijzigt of vervangt in een besluit vastgelegd na overleg in de Ministerraad, op basis van het milieubeleid en de budgettaire impact, de lijst van de in het eerste lid bedoelde vaste activa, na voorafgaandelijk advies van de bij samenwerkingsakkoord opgerichte thematische overleggroepen binnen de bevoegdheden Leefmilieu en Omgeving, of van de Interministeriële conferentie leefmilieu opgericht overeenkomstig artikel 31bis van de gewone wet van 9 augustus 1980 tot hervorming der instellingen. Deze lijst wordt de "milieu-investeringslijst" genoemd.
Het in het tweede lid bedoelde advies wordt verwacht binnen de drie maanden na de vraag van de minister van Financiën tot advies.
Indien de in het tweede lid bedoelde overleggroepen geen advies overmaken binnen de drie maanden, wordt opnieuw een adviesvraag gesteld aan de verschillende ministers bevoegd voor Leefmilieu afzonderlijk, met een antwoordtermijn van één maand.
Indien, in het vierde lid bedoelde geval, één of meerdere van de bevoegde ministers geen antwoord op de adviesvraag geven binnen de termijn van een maand, kan zonder hun advies overgegaan worden tot de overlegging van het ontwerp van besluit houdende de opmaak, wijziging of vervanging van de milieu-investeringslijst.
De milieu-investeringslijst, een wijziging of een latere toevoeging eraan is drie jaar geldig.
Bij gebrek aan een tijdige aanneming van een nieuwe lijst zal de Koning de geldigheidstermijn van de milieu-investeringslijst éénmalig met een termijn van twee jaar verlengen.
§ 5. De investeringsaftrek voor ondersteunende digitale investeringen bedoeld in paragraaf 1, eerste lid, 4°, betreft aanschaffingen van digitale vaste activa ter ondersteuning van de in paragraaf 1, eerste lid, 1° tot 3° bedoelde investeringen.
De Koning bepaalt, wijzigt of vervangt, in een besluit vastgelegd na overleg in de Ministerraad, op basis van de budgettaire impact, de lijst van de in het eerste lid bedoelde vaste activa, na voorafgaandelijk advies van de minister bevoegd voor Digitalisering. Deze lijst wordt de "investeringslijst voor digitale ondersteuning" genoemd.
Het in het tweede lid bedoelde advies wordt verwacht binnen de drie maanden na de vraag van de minister van Financiën tot advies.
Indien de minister bevoegd voor Digitalisering geen antwoord op de adviesvraag geeft binnen de drie maanden, kan, in afwijking van het tweede lid, zonder voorafgaandelijk advies overgegaan worden tot de overlegging van het ontwerp van besluit houdende de opmaak, wijziging of vervanging van de investeringslijst voor digitale ondersteuning.
De investeringslijst voor digitale ondersteuning, een wijziging of een latere toevoeging eraan is drie jaar geldig.
Bij gebrek aan een tijdige aanneming van een nieuwe lijst zal de Koning de geldigheidstermijn van de investeringslijst voor digitale ondersteuning éénmalig met een termijn van twee jaar verlengen."
```

### vat-code-art-60 p-d1cbc26c66f9914295b411af (context by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
Artikel 60
(De tekst van art. 60, werd gewijzigd met ingang van 01.01.1993 (Art. 74, W 28.12.1992))
```

### vat-code-art-60 p-998e3e7de14608fedfdc4d6f (cited by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 1. De boeken en stukken, waarvan dit wetboek of de ter uitvoering ervan gegeven regelen het houden, het opmaken of het uitreiken voorschrijven, dienen te worden bewaard door hen die ze hebben gehouden, opgemaakt of ontvangen gedurende tien jaar te rekenen vanaf de eerste januari van het jaar volgend op hun sluiting wat boeken betreft of op hun datum wat stukken betreft.
Belastingplichtigen en niet-belastingplichtige rechtspersonen zijn tot die verplichting ook gehouden ten aanzien van de facturen of de als zodanig geldende stukken in verband met de intracommunautaire verwervingen van goederen of met de in het buitenland verrichte aankopen, van de handelsboeken, de boekingsstukken, de contracten, de stukken met betrekking tot de bestelling van goederen en diensten, tot de verzending, tot de afgifte en tot de levering van goederen, van de rekeninguittreksels, van de betalingsstukken, alsmede van de andere boeken en stukken met betrekking tot de uitgeoefende werkzaamheid.
```

### vat-code-art-60 p-3bfd90c562c17dabb4f31f09 (cited by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 2. In afwijking van § 1, begint de daar bedoelde termijn, ten aanzien van de gegevens met betrekking tot de analyses, de programma's en de uitbating van geïnformatiseerde systemen, te lopen vanaf de eerste januari van het jaar volgend op het laatste jaar waarin het in deze gegevens omschreven systeem werd gebruikt.
Daarenboven kan de Koning de in § 1 bedoelde bewaringstermijn verlengen, teneinde de controle van de ter uitvoering van artikel 49, 2 en 3, verrichte herzieningen van de aftrek te verzekeren.
```

### vat-code-art-60 p-ec7200fcf743c3bf8d377b47 (cited by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 3. In de gevallen waarin het bewaren van boeken of stukken aanleiding geeft tot ernstige moeilijkheden kan door of vanwege de Minister van Financiën aan personen of groepen van personen die zij vermelden, een kortere bewaringstermijn of een afwijking op de verplichting inzake het bewaren van de originele boeken en stukken worden toegestaan en de wijze van bewaren worden bepaald.
[Top]
```

### vat-code-art-60 p-0ce5e55c8186a88fa887498f (context by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
Artikel 60
(De tekst van art. 60, werd gewijzigd met ingang van 01.01.1995 (Art. 7, KB 23.12.1994))
```

### vat-code-art-60 p-0b5894fa8070c10077f8784c (cited by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 1. De boeken en stukken, waarvan dit wetboek of de ter uitvoering ervan gegeven regelen het houden, het opmaken of het uitreiken voorschrijven, dienen te worden bewaard door hen die ze hebben gehouden, opgemaakt of ontvangen gedurende tien jaar te rekenen vanaf de eerste januari van het jaar volgend op hun sluiting wat boeken betreft of op hun datum wat andere stukken betreft of op het jaar waarin het recht op aftrek is ontstaan in de gevallen bedoeld in artikel 58, § 4, 7°, tweede lid, indien het gaat om stukken bedoeld in artikel 58, § 4, 7°, vierde lid.
Belastingplichtigen en niet-belastingplichtige rechtspersonen zijn tot die verplichting ook gehouden ten aanzien van de facturen of de als zodanig geldende stukken in verband met de intracommunautaire verwervingen van goederen of met de in het buitenland verrichte aankopen, van de handelsboeken, de boekingsstukken, de contracten, de stukken met betrekking tot de bestelling van goederen en diensten, tot de verzending, tot de afgifte en tot de levering van goederen, van de rekeninguittreksels, van de betalingsstukken, alsmede van de andere boeken en stukken met betrekking tot de uitgeoefende werkzaamheid.
```

### vat-code-art-60 p-4224fa9cfeaa2310615d8ccf (cited by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 2. In afwijking van § 1, begint de daar bedoelde termijn, ten aanzien van de gegevens met betrekking tot de analyses, de programma's en de uitbating van geïnformatiseerde systemen, te lopen vanaf de eerste januari van het jaar volgend op het laatste jaar waarin het in deze gegevens omschreven systeem werd gebruikt.
Daarenboven kan de Koning de in § 1 bedoelde bewaringstermijn verlengen, teneinde de controle van de ter uitvoering van artikel 49, 2° en 3°, verrichte herzieningen van de aftrek te verzekeren.
```

### vat-code-art-60 p-e6a2ae0a357ded978278869d (cited by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 3. In de gevallen waarin het bewaren van boeken of stukken aanleiding geeft tot ernstige moeilijkheden kan door of vanwege de Minister van Financiën aan personen of groepen van personen die zij vermelden, een kortere bewaringstermijn of een afwijking op de verplichting inzake het bewaren van de originele boeken en stukken worden toegestaan en de wijze van bewaring worden bepaald.
[Top]
```

### vat-code-art-60 p-765f4846dbe7f2d7e03ae75b (context by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
Artikel 60
(De tekst van art. 60, § 1, eerste lid, §§ 3 en 4, werd gewijzigd met ingang van 01.01.2004 (Art. 11, W 28.01.2004, B.S. 10.02.2004))
```

### vat-code-art-60 p-6935930f9ab85d551738102b (cited by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 1. De boeken, facturen en andere stukken, waarvan dit wetboek of de ter uitvoering ervan gegeven regelen het houden, het opmaken of het uitreiken voorschrijven, dienen te worden bewaard door hen die ze hebben gehouden, opgemaakt, uitgereikt of ontvangen gedurende tien jaar te rekenen vanaf de eerste januari van het jaar volgend op hun sluiting wat boeken betreft, op hun datum wat facturen of andere stukken betreft of op het jaar waarin het recht op aftrek is ontstaan in de gevallen bedoeld in artikel 58, § 4, 7°, tweede lid, indien het gaat om stukken bedoeld in artikel 58, § 4, 7°, vierde lid.
Belastingplichtigen en niet-belastingplichtige rechtspersonen zijn tot die verplichting ook gehouden ten aanzien van de facturen of de als zodanig geldende stukken in verband met de intracommunautaire verwervingen van goederen of met de in het buitenland verrichte aankopen, van de handelsboeken, de boekingsstukken, de contracten, de stukken met betrekking tot de bestelling van goederen en diensten, tot de verzending, tot de afgifte en tot de levering van goederen, van de rekeninguittreksels, van de betalingsstukken, alsmede van de andere boeken en stukken met betrekking tot de uitgeoefende werkzaamheid.
```

### vat-code-art-60 p-44be5dddf7e4df5bf58e58bb (cited by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 2. In afwijking van § 1, begint de daar bedoelde termijn, ten aanzien van de gegevens met betrekking tot de analyses, de programma's en de uitbating van geïnformatiseerde systemen, te lopen vanaf de eerste januari van het jaar volgend op het laatste jaar waarin het in deze gegevens omschreven systeem werd gebruikt.
Daarenboven kan de Koning de in § 1 bedoelde bewaringstermijn verlengen, teneinde de controle van de ter uitvoering van artikel 49, 2° en 3°, verrichte herzieningen van de aftrek te verzekeren.
```

### vat-code-art-60 p-1b8c82ee4fbc97c0cf66e210 (context by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 3. Alle door belastingplichtigen hetzij door henzelf, hetzij in hun naam en voor hun rekening door hun medecontractant of door een derde, uitgereikte facturen en alle door hen ontvangen facturen dienen op het Belgische grondgebied te worden bewaard. Facturen die worden bewaard langs elektronische weg die in België een volledige on-line toegang tot de betrokken gegevens waarborgt, mogen evenwel in een andere lidstaat van de Gemeenschap worden bewaard op voorwaarde dat de administratie die de belasting over de toegevoegde waarde onder haar bevoegdheid heeft hiervan op voorhand wordt in kennis gesteld.
De authenticiteit van de herkomst en integriteit van de inhoud van de facturen, alsmede de leesbaarheid ervan, moeten gedurende de volledige bewaringstermijn worden gewaarborgd.
De facturen moeten worden bewaard in de oorspronkelijke vorm, papier of elektronisch, waarin zij werden ontvangen. Voor de facturen die langs elektronische weg worden bewaard, dienen de gegevens die de authenticiteit van de herkomst en de integriteit van de inhoud van elke factuur waarborgen, eveneens te worden bewaard.
Onder het elektronisch bewaren van een factuur wordt verstaan de bewaring via elektronische apparatuur voor het bewaren van gegevens met inbegrip van digitale compressie.
```

### vat-code-art-60 p-1dc505e90a0ed12cf48a02d6 (cited by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 4. In de gevallen waarin het bewaren van boeken, facturen of andere stukken aanleiding geeft tot ernstige moeilijkheden, kan door of vanwege de Minister van Financiën, in afwijking van de §§ 1 en 3, aan door hem aan te duiden personen of groepen van personen, een kortere bewaringstermijn of een afwijking op de verplichting inzake het bewaren van de boeken, facturen of andere stukken worden toegestaan en de wijze van bewaren worden bepaald.
[Top]
```

### vat-code-art-60 p-eb15022a14cef4e61f68fbda (cited by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
Artikel 60
(De tekst van art. 60, § 1, eerste lid, §§ 3 en 4, werd gewijzigd met ingang van 09.01.2006 (Art. 32, W 27.12.2005, B.S. 30.12.2005))
```

### vat-code-art-60 p-35a3d94986cbd5e3d5ee947a (cited by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 1. De boeken, facturen en andere stukken, waarvan dit wetboek of de ter uitvoering ervan gegeven regelen het houden, het opmaken of het uitreiken voorschrijven, dienen te worden bewaard door hen die ze hebben gehouden, opgemaakt, uitgereikt of ontvangen gedurende zeven jaar te rekenen vanaf de eerste januari van het jaar volgend op hun sluiting wat boeken betreft, op hun datum wat facturen of andere stukken betreft of op het jaar waarin het recht op aftrek is ontstaan in de gevallen bedoeld in artikel 58, § 4, 7°, tweede lid, indien het gaat om stukken bedoeld in artikel 58, § 4, 7°, vierde lid.
Belastingplichtigen en niet-belastingplichtige rechtspersonen zijn tot die verplichting ook gehouden ten aanzien van de facturen of de als zodanig geldende stukken in verband met de intracommunautaire verwervingen van goederen of met de in het buitenland verrichte aankopen, van de handelsboeken, de boekingsstukken, de contracten, de stukken met betrekking tot de bestelling van goederen en diensten, tot de verzending, tot de afgifte en tot de levering van goederen, van de rekeninguittreksels, van de betalingsstukken, alsmede van de andere boeken en stukken met betrekking tot de uitgeoefende werkzaamheid.
```

### vat-code-art-60 p-3f9e0fa4564f9b62086a8e8d (cited by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 2. In afwijking van § 1, begint de daar bedoelde termijn, ten aanzien van de gegevens met betrekking tot de analyses, de programma's en de uitbating van geïnformatiseerde systemen, te lopen vanaf de eerste januari van het jaar volgend op het laatste jaar waarin het in deze gegevens omschreven systeem werd gebruikt.
Daarenboven kan de Koning de in § 1 bedoelde bewaringstermijn verlengen, teneinde de controle van de ter uitvoering van artikel 49, 2° en 3°, verrichte herzieningen van de aftrek te verzekeren.
```

### vat-code-art-60 p-0219e3ffbaf6c4a4afbbcc6a (context by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 3. Alle door belastingplichtigen hetzij door henzelf, hetzij in hun naam en voor hun rekening door hun medecontractant of door een derde, uitgereikte facturen en alle door hen ontvangen facturen dienen op het Belgische grondgebied te worden bewaard. Facturen die worden bewaard langs elektronische weg die in België een volledige on-line toegang tot de betrokken gegevens waarborgt, mogen evenwel in een andere lidstaat van de Gemeenschap worden bewaard op voorwaarde dat de administratie die de belasting over de toegevoegde waarde onder haar bevoegdheid heeft hiervan op voorhand wordt in kennis gesteld.
De authenticiteit van de herkomst en integriteit van de inhoud van de facturen, alsmede de leesbaarheid ervan, moeten gedurende de volledige bewaringstermijn worden gewaarborgd.
De facturen die elektronisch werden ontvangen worden in hun oorspronkelijke vorm bewaard, met inbegrip van de gegevens die de authenticiteit van de herkomst en de integriteit van de inhoud van elke factuur waarborgen. Onder het elektronisch bewaren van een factuur wordt verstaan de bewaring via elektronische apparatuur voor het bewaren van gegevens met inbegrip van digitale compressie.
De facturen die in papieren vorm werden ontvangen worden ofwel in hun oorspronkelijke vorm ofwel digitaal bewaard. In geval van digitale bewaring moeten de gebruikte technologieën of procesmatige middelen de authenticiteit van de herkomst en de integriteit van de inhoud van de facturen waarborgen.
```

### vat-code-art-60 p-452d695428fdb2e11284e380 (cited by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 4. In de gevallen waarin het bewaren van boeken, facturen of andere stukken aanleiding geeft tot ernstige moeilijkheden, kan door of vanwege de Minister van Financiën, in afwijking van de §§ 1 en 3, aan door hem aan te duiden personen of groepen van personen, een kortere bewaringstermijn of een afwijking op de verplichting inzake het bewaren van de boeken, facturen of andere stukken worden toegestaan.
[Top]
```

### vat-code-art-60 p-7fcd142c61a4f77eed1c0e71 (context by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
Artikel 60
(De tekst van art. 60, § 2, eerste lid, werd gewijzigd met ingang van 16.05.2014 (Art. 42, W 25.04.2014, B.S. 16.05.2014, pg. 39621))
```

### vat-code-art-60 p-935a2e9952d171c6753d5080 (cited by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 1. Iedere belastingplichtige is ertoe gehouden de kopieën te bewaren van de facturen die door hemzelf, door zijn afnemer of zijn verkrijger of, in zijn naam en voor zijn rekening, door een derde worden uitgereikt.
Eenieder is gehouden zijn ontvangen facturen te bewaren.
```

### vat-code-art-60 p-d341b7b790081a841d849eb0 (cited by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 2. De belastingplichtige mag de plaats van bewaring van de in paragraaf 1 bedoelde facturen en kopieën van facturen vrij bepalen op voorwaarde dat hij deze op ieder verzoek en zonder onnodig uitstel ter beschikking stelt van de administratie belast met de belasting over de toegevoegde waarde.
In afwijking van het eerste lid dienen alle kopieën van facturen die door in België gevestigde belastingplichtigen werden uitgereikt hetzij door henzelf, hetzij in hun naam en voor hun rekening door hun medecontractant of door een derde, en alle door hen ontvangen facturen op het Belgische grondgebied te worden bewaard, voor zover deze bewaring niet gebeurt in een elektronisch formaat dat een volledige online toegang tot de betrokken gegevens in België waarborgt.
```

### vat-code-art-60 p-af9ba0f50a0a57ee602f6f06 (context by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 3. De facturen en kopieën van facturen bedoeld in paragraaf 1 dienen te worden bewaard gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op de datum van uitreiking.
```

### vat-code-art-60 p-c66bbaab287c4aa6c26abe3c (context by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 5. De authenticiteit van de herkomst, de integriteit van de inhoud, en de leesbaarheid van de factuur, op papier of in elektronisch formaat, moeten worden gewaarborgd vanaf het tijdstip waarop de factuur wordt uitgereikt tot het einde van de bewaringstermijn.
Onder ″authenticiteit van de herkomst″ wordt verstaan het waarborgen van de identiteit van de leverancier of de uitreiker van de factuur.
Onder ″integriteit van de inhoud″ wordt verstaan het feit dat de inhoud die voorgeschreven is door de toepasselijke regels inzake de facturering geen wijzigingen heeft ondergaan.
De belastingplichtige bepaalt zelf hoe de authenticiteit van de herkomst, de integriteit van de inhoud en de leesbaarheid van de factuur worden gewaarborgd. Elke bedrijfscontrole die een betrouwbaar controlespoor tussen een factuur en een levering van een goed of een dienst aantoont, kan worden gebruikt om deze waarborg te leveren.
```

### vat-code-art-60 p-074ed521df043d53791c5c01 (cited by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 6. Facturen moeten ofwel in een elektronisch formaat ofwel op papier worden bewaard.
Onder de bewaring van een factuur in een elektronisch formaat wordt verstaan de bewaring via elektronische apparatuur voor het bewaren van gegevens met inbegrip van digitale compressie.
De bewaring moet de authenticiteit van de herkomst en de integriteit van de inhoud van deze facturen waarborgen.
[Top]
```

### vat-code-art-60 p-022e1960720ce437a978f53e (context by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
Artikel 60
(De tekst van art. 60, werd vervangen met ingang van 01.01.2013 (Art. 36, W 17.12.2012 (I), B.S. 21.12.2012 – Ed. 2, erratum B.S. 22.01.2013))
```

### vat-code-art-60 p-b3ad7f0e33a58b27eb7f2377 (context by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
Art. 60, met ingang van 01.01.1995 [het artikel werd gewijzigd (Art. 7, KB 23.12.1994)]
```

### vat-code-art-60 p-4b00ad170f2da28dd34ccf2f (cited by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
Art. 60, met ingang van 01.01.1993 [het artikel werd gewijzigd (Art. 74, W 28.12.1992)]
```

### vat-code-art-60 p-1b399ea679bd04c5377368ef (context by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
Artikel 60
(De tekst van art. 60 werd gewijzigd met ingang van 01.01.2023 *retroactief (Art. 97, W 18.12.2025, B.S. 30.12.2025, Numac: 2025009647)
```

### vat-code-art-60 p-74fef7298610040c0ac8c17e (context by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 6. Facturen moeten ofwel in een elektronisch formaat ofwel op papier worden bewaard.
Onder de bewaring van een factuur in een elektronisch formaat wordt verstaan de bewaring via elektronische apparatuur voor het bewaren van gegevens met inbegrip van digitale compressie.
De bewaring moet de authenticiteit van de herkomst en de integriteit van de inhoud van deze facturen waarborgen.
[Top]
```

### vat-code-art-60 p-9540554057bb5ae8b91de7c6 (context by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
Art. 60, met ingang van 16.05.2014 [§ 2, eerste lid, werd gewijzigd (Art. 42, W 25.04.2014, B.S. 16.05.2014, pg. 39621)]
```

### vat-code-art-60 p-9506db20334ac2711a741e8d (cited by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
Art. 60, met ingang van 01.01.2013 [het artikel werd vervangen (Art. 36, W 17.12.2012 (I), B.S. 21.12.2012 – Ed. 2, erratum B.S. 22.01.2013)]
```

### vat-code-art-60 p-1816958d6e695e44b24ac67a (context by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
Art. 60, met ingang van 09.01.2006 [§ 1, eerste lid, §§ 3 en 4, werden gewijzigd (Art. 32, W 27.12.2005, B.S. 30.12.2005)]
```

### vat-code-art-60 p-7fb20cfed20aab85f52f65f1 (context by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 2. De belastingplichtige mag de plaats van bewaring van de in paragraaf 1 bedoelde facturen en kopieën van facturen vrij bepalen op voorwaarde dat hij deze op ieder verzoek en zonder onnodig uitstel ter beschikking stelt van de administratie die de belasting over de toegevoegde waarde onder haar bevoegdheid heeft.
In afwijking van het eerste lid dienen alle kopieën van facturen die door in België gevestigde belastingplichtigen werden uitgereikt hetzij door henzelf, hetzij in hun naam en voor hun rekening door hun medecontractant of door een derde, en alle door hen ontvangen facturen op het Belgische grondgebied te worden bewaard, voor zover deze bewaring niet gebeurt in een elektronisch formaat dat een volledige online toegang tot de betrokken gegevens in België waarborgt.
```

### vat-code-art-60 p-b17f2c0392facf447cb3193f (cited by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 3. De facturen en kopieën van facturen bedoeld in paragraaf 1 dienen te worden bewaard gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op de datum van uitreiking.
```

### vat-code-art-60 p-33ee1ce89660bf55680647fa (context by lk-c7418546-8abf-4e05-824a-63b1bd12bffa)

```text
§ 4. De boeken en andere stukken, waarvan dit Wetboek of de ter uitvoering ervan gegeven regelen het houden, het opstellen of het uitreiken voorschrijven, dienen te worden bewaard door hen die ze hebben gehouden, opgesteld, uitgereikt of ontvangen gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op hun sluiting wat boeken betreft, op hun datum wat de andere stukken betreft of op het jaar waarin het recht op aftrek is ontstaan in de gevallen bedoeld in artikel 58, § 4, 7°, tweede lid, indien het gaat om stukken bedoeld in artikel 58, § 4, 7°, vierde lid.
Belastingplichtigen en niet-belastingplichtige rechtspersonen, gevestigd in België, zijn tot die verplichting ook gehouden ten aanzien van de facturen of de als zodanig geldende stukken in verband met de intracommunautaire verwervingen van goederen of met de in het buitenland verrichte aankopen, van de handelsboeken, de boekingsstukken, de contracten, de stukken met betrekking tot de bestelling van goederen en diensten, tot de verzending, tot de afgifte en tot de levering van goederen, van de rekeninguittreksels, van de betalingsstukken, alsmede van de andere boeken en stukken met betrekking tot de uitgeoefende werkzaamheid.
In afwijking van het tweede lid, begint de bewaringstermijn, ten aanzien van de gegevens met betrekking tot de analyses, de programma’s en de uitbating van geïnformatiseerde systemen, te lopen vanaf 1 januari van het jaar volgend op het laatste jaar waarin het in deze gegevens omschreven systeem werd gebruikt.
De Koning kan de in het eerste lid en paragraaf 3 bedoelde bewaringstermijn verlengen, teneinde de controle van de ter uitvoering van artikel 49, 2° en 3°, verrichte herzieningen van de aftrek te verzekeren. Hij kan, in de gevallen en volgens de regels die Hij bepaalt, de bewaringstermijn beperken van stukken, andere dan facturen en boeken.
```

### vat-rates-royal-decree-20-coordinated p-3b9d8cb3eec5c6b1437b3ba9 (cited by lk-40a87494-ab3b-4944-a54e-fce900c88cbc, lk-5f0f33e4-4d75-4627-a538-83c735dbad00)

```text
Artikel 1quater
(De tekst van KB nr. 20, artikel 1quater, is vervallen met ingang van 01.01.2024 (Art. 1, KB 27.03.2022, B.S. 31.03.2022, pg. 26189, Numac: 2022031427))
[historiek]
(Vervallen)
[Top]
Artikel 1quater/1
[Tekst met ingang van 01.01.2026] [historiek]
```

### vat-rates-royal-decree-20-coordinated p-44df5536be372423eb4a8b1c (cited by lk-40a87494-ab3b-4944-a54e-fce900c88cbc, lk-5f0f33e4-4d75-4627-a538-83c735dbad00)

```text
§ 1. In afwijking van artikel 1 worden vanaf 1 januari 2026 tot en met 31 december 2030 onderworpen aan het verlaagd tarief van zes pct., het werk in onroerende staat dat tot voorwerp heeft de levering met plaatsing van warmtepompen die bestemd zijn voor verwarming, ongeacht of ze ook voor koeling kunnen worden gebruikt, in, op of in de onmiddellijke nabijheid van woningen, met uitzondering van warmtepompen die worden gecombineerd met een ander verwarmingstoestel dat:
1° samen met de warmtepomp is aangesloten op hetzelfde gemeenschappelijke hydronische warmtedistributiesysteem;
2° gebruik maakt van een andere energiebron dan elektriciteit;
3° zowel afzonderlijk als gelijktijdig kan functioneren;
4° al dan niet gelijktijdig werd geïnstalleerd met de warmtepomp.
Wordt eveneens beoogd, in de mate waarin het geen werk in onroerende staat betreft in de zin van het eerste lid, de handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw of de plaatsing in de onmiddellijke nabijheid van een gebouw van de warmtepompen bedoeld in het eerste lid, als bestanddelen of het gedeelte van bestanddelen van sanitaire installatie of installatie voor centrale verwarming.
```

### vat-rates-royal-decree-20-coordinated p-87dc8f517069889d5087fd14 (cited by lk-40a87494-ab3b-4944-a54e-fce900c88cbc, lk-5f0f33e4-4d75-4627-a538-83c735dbad00)

```text
§ 2. De toepassing van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen worden verstrekt en gefactureerd aan een eindverbruiker in de zin van rubriek XXXI, §§ 1 en 2, van tabel A van de bijlage van dit besluit;
2° de handelingen hebben betrekking op een woning die, na de uitvoering ervan, daadwerkelijk hetzij uitsluitend, hetzij hoofdzakelijk, als privéwoning wordt gebruikt;
3° de handelingen worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in de loop van een kalenderjaar dat minder dan tien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;
4° de warmtepompen die het voorwerp uitmaken van de in paragraaf 1 bedoelde handelingen voldoen aan de benchmarks voor emissies als respectievelijk vastgesteld in bijlage V bij Verordening (EU) 2015/1189 van de Commissie van 28 april 2015 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat de eisen inzake ecologisch ontwerp voor verwarmingsketels voor vaste brandstoffen betreft en in bijlage V bij Verordening (EU) 2015/1185 van de Commissie van 24 april 2015 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp betreft voor toestellen voor lokale ruimteverwarming die vaste brandstoffen gebruiken, en waaraan een EU-energielabel is toegekend waaruit blijkt dat is voldaan aan het criterium van artikel 7, lid 2, van Verordening (EU) 2017/1369 van het Europees Parlement en de Raad van 4 juli 2017 tot vaststelling van een kader voor energie-etikettering en tot intrekking van Richtlijn 2010/30/EU;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen en bevatten de volgende vermelding:
"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in een kalenderjaar dat minder dan tien jaar voorafgaat aan de datum van de eerste factuur met betrekking tot die werken, (2) de woning, na uitvoering van die werken, uitsluitend of hoofdzakelijk als privéwoning wordt gebruikt en (3) de werken worden verstrekt en gefactureerd aan een eindverbruiker. Wanneer minstens één van de onder (2) en (3) bedoelde voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 5°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 5°.
Het verlaagd tarief is niet van toepassing op de in paragraaf 1 bedoelde handelingen met betrekking tot de warmtepompen die uitsluitend instaan voor de warmtevoorziening van elementen van de woning die niet voor bewoning in de strikte zin worden gebruikt zoals zwembaden, sauna's en dergelijke installaties.
[Top]
```

### vat-rates-royal-decree-20-coordinated p-fd481cad0be35cfc95b8cfa5 (context by lk-40a87494-ab3b-4944-a54e-fce900c88cbc, lk-5f0f33e4-4d75-4627-a538-83c735dbad00)

```text
Artikel 1quinquies
(De tekst van KB nr. 20, artikel 1quinquies, is vervallen met ingang van 01.01.2011))
[historiek]
(Vervallen)
[Top]
```

### vat-rates-royal-decree-20-coordinated p-fabddd8148b71c8767906fcc (context by lk-40a87494-ab3b-4944-a54e-fce900c88cbc, lk-5f0f33e4-4d75-4627-a538-83c735dbad00)

```text
Artikel 1ter
(De tekst van KB nr. 20, artikel 1ter, is vervallen met ingang van 01.01.2023 - Het artikel was van toepassing t.e.m. 31.12.2022 (Art. 1, KB 27.06.2022, B.S. 30.06.2022, pg. 53763, Numac: 2022032650))
[historiek]
(Vervallen)
[Top]
Artikel 1ter/1
(De tekst van KB nr. 20, artikel 1ter/1, is vervallen met ingang van 01.10.2021 - Het artikel was van toepassing t.e.m. 30.09.2021 (Art. 1, KB 27.04.2021, B.S. 30.04.2021, pg. 41172))
[historiek]
(Vervallen)
[Top]
Artikel 1ter/2
(De tekst van KB nr. 20, artikel 1ter/2, is vervallen met ingang van 01.01.2023 – Het artikel was van toepassing t.e.m. 31.12.2022 (Art. 3, W 20.12.2020, B.S. 30.12.2020 – Ed. 1, pg. 96102))
[historiek]
(Vervallen)
[Top]
```

### vat-rates-royal-decree-20-coordinated p-5adf841453ef5ebc44177ebd (context by lk-40a87494-ab3b-4944-a54e-fce900c88cbc)

```text
§ 3. Het verlaagd tarief is van toepassing op digitale publicaties die:
1° beantwoorden aan de voorwaarden bedoeld in paragraaf 1, 1° tot 3°;
2° beantwoorden aan de voorwaarde bedoeld in paragraaf 1, 4°, of die geregeld en voldoende worden bijgewerkt en geactualiseerd, inzonderheid door het toevoegen van nieuwe persartikels.
```

### vat-rates-royal-decree-20-coordinated p-554072a0f5ac50a8a293c5f8 (cited by lk-40a87494-ab3b-4944-a54e-fce900c88cbc)

```text
§ 4. Het verlaagd tarief is niet van toepassing op digitale publicaties bedoeld in paragraaf 2, 1° tot 10°.
[Top]
Recente wijzigingen
*14 FEBRUARI 2026. - Koninklijk besluit tot wijziging van het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven wat de hervorming van bepaalde btw-tarieven in het kader van het meerjarig begrotingsakkoord betreft (1), Numac : 2026001322
Wijzigt met ingang van 01.03.2026
- Bijlage, tabel A, rubriek XII
- Bijlage, tabel A, rubriek XXX
- Bijlage, tabel B, rubriek III
- Bijlage, tabel B, rubriek IV
* 10 FEBRUARI 2026. - Wet houdende diverse bepalingen inzake belasting over de toegevoegde waarde (1)
Wijzigt met ingang van 02.03.2026
- Bijlage, tabel A, rubriek XXXVII (taalfout in § 7, enkel in de Nederlandse tekst)
* 19 DECEMBER 2025. - Wet tot wijziging van het Wetboek van de belasting over de toegevoegde waarde betreffende de plaats van sommige diensten en betreffende de winstmargeregeling op de levering van kunstvoorwerpen, voorwerpen voor verzamelingen en antiquiteiten (1), Numac: 2025009849
Wijzigt met ingang van 31.12.2025
- Bijlage, tabel A, rubriek XXI
* KB van 18.12.2025 - Koninklijk besluit tot wijziging van het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven wat de warmtepompen betreft, bl. 99235, Numac: 202509889
Wijzigt met ingang van 01.01.2026
- KB nr. 20 art. 1quater
* Wet van 18.07.2025 – Programmawet (W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac : 2025005578)
Wijzigt met ingang van 29.07.2025:
```

### vat-rates-royal-decree-20-coordinated p-3b406ed7601b3fe836becedf (context by lk-40a87494-ab3b-4944-a54e-fce900c88cbc)

```text
- Bijlage, tabel A, rubriek XXXI (§ 4, 3°, ingevoegd)
- Bijlage, tabel A, rubriek XXXVII (rubriek vervangen)
- Bijlage, tabel B, rubriek VIII (rubriek opgeheven)
* Wet van 10.12.2024 - Wet tot verlenging van de overgangsregeling voor de toepassing van het verlaagd btw-tarief van 6 % bij afbraak en heropbouw van een woning (B.S. 24.12.2024, pg. 141323, Numac : 2024011074)
Wijzigt met ingang van 24.12.2024:
- Bijlage, tabel A, rubriek XXXVII (§ 3, eerste lid, 2° en § 8, 2°, gewijzigd)
* Wet van 12.05.2024 - Wet houdende diverse fiscale bepalingen (B.S. 29.05.2024, pg. 65677, Numac: 2024004641 - Err. B.S. 08.07.2024, pg. 81276, Numac: 2024006422)
Wijzigt met ingang van 01.06.2024:
- Bijlage, tabel A, rubriek XXXVII (rubriek vervangen)
* Wet van 22.12.2023 – Programmawet (B.S. 29.12.2023, pg. 123984, Numac: 2023048600)
Wijzigt met ingang van 01.01.2024:
- art. 1quater (artikel vervallen)
- art. 1quater/1 (artikel vervangen)
- Bijlage, tabel A, rubriek XXXVII (rubriek vervangen)
En wijzigt met ingang van 01.07.2023:
- art. 1quater (§ 7, opgeheven)
* Wet van 23.11.2023 - Wet houdende diverse bepalingen inzake belasting over de toegevoegde waarde en houdende bijzondere invorderingsregels van het Wetboek van de inkomstenbelastingen 1992 (B.S. 01.12.2023, pg. 111953, Numac : 2023047474)
Wijzigt met ingang van 01.01.2024:
- Bijlage, tabel A, rubriek XXXI (§ 2, gewijzigd)
- Bijlage, tabel A, rubriek XXXIII (§ 1, gewijzigd)
```

### vat-rates-table-a-xxxi p-31a046b4ece21292d35bed6e (context by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, rubriek XXXI, § 1, werd gewijzigd met ingang van 01.01.2013 (Art. 24, KB 30.04.2013, B.S. 08.05.2013))
```

### vat-rates-table-a-xxxi p-40d045d3de929b8c406d8b51 (cited by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in paragraaf 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld:
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen moeten worden verricht aan een woning waarvan de eerste ingebruikneming ten minste vijftien jaar voorafgaat aan het eerste tijdstip van opeisbaarheid van de btw dat zich voordoet overeenkomstig artikel 22, § 1 of artikel 22bis van het Wetboek;
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, moeten, op basis van een duidelijk en nauwkeurig attest van de afnemer, melding maken van het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet naleven van onderhavige bepaling, ontlast het attest van de afnemer de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
```

### vat-rates-table-a-xxxi p-790ae06ec771e5bf323ee20f (context by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-table-a-xxxi p-741684f4b6ac0f174d04a67f (context by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, rubriek XXXI, § 1, 4°, werd gewijzigd met ingang van 17.06.2010 (Art. 3, KB 02.06.2010, B.S. 07.06.2010))
```

### vat-rates-table-a-xxxi p-0bbfd53a625ca88e2b786387 (cited by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in § 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld:
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen moeten worden verricht aan een woning waarvan de eerste ingebruikneming ten minste vijftien jaar voorafgaat aan het eerste tijdstip van verschuldigdheid van de BTW dat zich voordoet overeenkomstig artikel 22 van het Wetboek (Vóór 1 november 1995 bedroeg de vereiste tijdspanne sedert de eerste ingebruikneming twintig jaar);
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker […];
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, moeten, op basis van een duidelijk en nauwkeurig attest van de afnemer, melding maken van het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet naleven van onderhavige bepaling, ontlast het attest van de afnemer de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
```

### vat-rates-table-a-xxxi p-cc022031cc1ec265321bcdf7 (context by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-table-a-xxxi p-82ce7fa7a2c474343f4a40b3 (context by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, XXXI, § 2, werd gewijzigd met ingang van 01.01.2009 (Art. 5, KB 10.02.2009, B.S. 13.02.2009, bekrachtigd bij art. 22, W 27.03.2009, B.S. 07.04.2009))
```

### vat-rates-table-a-xxxi p-3b8363ce32308907003556d1 (cited by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in § 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld:
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen moeten worden verricht aan een woning waarvan de eerste ingebruikneming ten minste vijftien jaar voorafgaat aan het eerste tijdstip van verschuldigdheid van de BTW dat zich voordoet overeenkomstig artikel 22 van het Wetboek (Vóór 1 november 1995 bedroeg de vereiste tijdspanne sedert de eerste ingebruikneming twintig jaar);
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker door een persoon die, op het tijdstip van het sluiten van het aannemingscontract, geregistreerd is als zelfstandig aannemer overeenkomstig de artikelen 400 en 401 van het Wetboek van de inkomstenbelastingen 1992;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, moeten, op basis van een duidelijk en nauwkeurig attest van de afnemer, melding maken van het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet naleven van onderhavige bepaling, ontlast het attest van de afnemer de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
```

### vat-rates-table-a-xxxi p-e391cce40c9bf3f6df40641e (context by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-table-a-xxxi p-c4a37fedc88148e3329036f9 (context by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, XXXI, § 1, 3°, werd gewijzigd met ingang van 01.11.1995 (Art. 2, A t/m C, KB 20.10.1995))
```

### vat-rates-table-a-xxxi p-27f7582253ac5e4d3ab13526 (cited by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in § 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld:
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen moeten worden verricht aan een woning waarvan de eerste ingebruikneming ten minste vijftien jaar voorafgaat aan het eerste tijdstip van verschuldigdheid van de BTW dat zich voordoet overeenkomstig artikel 22 van het Wetboek (Vóór 1 november 1995 bedroeg de vereiste tijdspanne sedert de eerste ingebruikneming twintig jaar);
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker door een persoon die, op het tijdstip van het sluiten van het aannemingscontract, geregistreerd is als zelfstandig aannemer overeenkomstig de artikelen 400 en 401 van het Wetboek van de inkomstenbelastingen 1992;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, moeten, op basis van een duidelijk en nauwkeurig attest van de afnemer, melding maken van het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet naleven van onderhavige bepaling, ontlast het attest van de afnemer de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
```

### vat-rates-table-a-xxxi p-79869f3f446665a7d4cbbaf2 (context by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen en personen in moeilijkheden, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
```

### vat-rates-table-a-xxxi p-03ad52474f1282ba2b56aaf9 (cited by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, XXXI, is van toepassing met ingang van 01.01.1993 (Art. 2, A t/m O, KB 29.12.1992))
```

### vat-rates-table-a-xxxi p-cdfb5e0ea71e38329ccca51f (cited by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in § 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld :
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen moeten worden verricht aan een woning waarvan de eerste ingebruikneming ten minste twintig jaar voorafgaat aan het eerste tijdstip van verschuldigdheid van de BTW dat zich voordoet overeenkomstig artikel 22 van het Wetboek;
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker door een persoon die, op het tijdstip van het sluiten van het aannemingscontract, geregistreerd is als zelfstandig aannemer overeenkomstig de artikelen 400 en 401 van het Wetboek van de inkomstenbelastingen 1992;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, moeten, op basis van een duidelijk en nauwkeurig attest van de afnemer, melding maken van het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet naleven van onderhavige bepaling, ontlast het attest van de afnemer de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
```

### vat-rates-table-a-xxxi p-d575a45a7a115e7629e94baa (context by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen en personen in moeilijkheden, de publiekrechtelijke of privaatrechtelijke personen die beheren :
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
```

### vat-rates-table-a-xxxi p-9a1c91b3b72437c2a4ccce67 (cited by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, rubriek XXXI, § 1, 3° en 5°, werd vervangen en de paragraaf werd aangevuld met een lid (Art. 23, W 27.12.2021, B.S. 31.12.2021 - Ed. 2, pg. 127779, Numac: 2021034489. Errata, B.S. 10.02.2022, pg. 9775) met ingang van 01.01.2022 (Art. 27, eerste lid, W 27.12.2021) – De belastingplichtigen mogen tot 30 juni 2022, in plaats van de vermelding op de factuur, gebruik maken van de attesten bedoeld in de rubrieken XXXI, XXXII, XXXIII en XXXVIII, in hun versie van toepassing vóór 1 januari 2022 (Art. 27, tweede lid, W 27.12.2021))
```

### vat-rates-table-a-xxxi p-cb5712d214fb0e842bf45301 (cited by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in paragraaf 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld:
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in de loop van een kalenderjaar dat ten minste vijftien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagde tarief rechtvaardigen en bevatten de volgende vermelding:
"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in een kalenderjaar dat ten minste vijftien jaar voorafgaat aan de datum van de eerste factuur met betrekking tot die werken, (2) de woning, na uitvoering van die werken, uitsluitend of hoofdzakelijk als privéwoning wordt gebruikt en (3) de werken worden verstrekt en gefactureerd aan een eindverbruiker. Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 5°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 5°.
```

### vat-rates-table-a-xxxi p-079960d7ab1d456e5e57db3a (context by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-table-a-xxxi p-36c5f8d76cd5dd2b67b700f1 (context by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 3. Worden beoogd:
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### vat-rates-table-a-xxxi p-02740017e0d7acb82b1d6a76 (context by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 3. Worden beoogd:
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### vat-rates-table-a-xxxi p-8f708916146447fc63d156cd (cited by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
3° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
[Top]
Historiek van de wijzigingen
Tabel A, Rubriek XXXI, met ingang van 29.07.2025 (actuele versie) [§ 4, 3°, werd ingevoegd (Art. 52, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025)]
Tabel A, Rubriek XXXI, met ingang van 01.01.2024 [§ 2, werd gewijzigd (Art. 30, W 23.11.2023, B.S. 01.12.2023, pg. 111953, Numac: 2023047474) met ingang van 01.01.2024 - (Dit hoofdstuk is van toepassing op de handelingen bedoeld in de rubrieken XXXI, § 2 en XXXIII, § 1, van tabel A en rubriek X, § 1, van tabel B van de bijlage bij hetzelfde besluit waarvoor de belasting overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek opeisbaar is vanaf 1 januari 2024 (Art. 33, W 23.11.2023)]
Tabel A, Rubriek XXXI, met ingang van 03.11.2022 [§ 1, eerste lid, werd gewijzigd (Art. 24, W 16.10.2022, B.S. 24.10.2022 - Ed. 2, pg. 77534, Numac: 2022033779)]
Tabel A, Rubriek XXXI, met ingang van 01.01.2022 [§ 1, 3° en 5°, werden vervangen en de paragraaf werd aangevuld met een lid (Art. 23, W 27.12.2021, B.S. 31.12.2021 - Ed. 2, pg. 127779, Numac: 2021034489. Errata, B.S. 10.02.2022, pg. 9775) met ingang van 01.01.2020 (Art. 27, eerste lid, W 27.12.2021) - De belastingplichtigen mogen tot 30 juni 2022, in plaats van de vermelding op de factuur, gebruik maken van de attesten bedoeld in de rubrieken XXXI, XXXII, XXXIII en XXXVIII, in hun versie van toepassing vóór 1 januari 2022 (Art. 27, tweede lid, W 27.12.2021)]
Tabel A, rubriek XXXI, met ingang van 01.01.2013 [§ 1, werd gewijzigd (Art. 24, KB 30.04.2013, B.S. 08.05.2013)]
Tabel A, rubriek XXXI, met ingang van 17.06.2010 [§ 1, 4°, werd gewijzigd (Art. 3, KB 02.06.2010, B.S. 07.06.2010)]
Tabel A, rubriek XXXI, met ingang van 01.01.2009 [§ 2, werd gewijzigd (Art. 5, KB 10.02.2009, B.S. 13.02.2009, bekrachtigd bij art. 22, W 27.03.2009, B.S. 07.04.2009)]
Tabel A, rubriek XXXI, met ingang van 01.11.1995 [§ 1, 3°, werd gewijzigd (Art. 2, A t/m C, KB 20.10.1995)]
Tabel A, rubriek XXXI, met ingang van 01.01.1993 [het artikel werd gewijzigd (Art. 2, A t/m O, KB 29.12.1992)]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen. (actuele versie)
(De tekst van KB nr. 20, Tabel A, rubriek XXXI, § 4, 3°, werd ingevoegd (Art. 52, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025))
```

### vat-rates-table-a-xxxi p-b8234317afcb46006e975329 (cited by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in paragraaf 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld:
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in de loop van een kalenderjaar dat ten minste tien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagde tarief rechtvaardigen en bevatten de volgende vermelding:
"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in een kalenderjaar dat ten minste tien jaar voorafgaat aan de datum van de eerste factuur met betrekking tot die werken, (2) de woning, na uitvoering van die werken, uitsluitend of hoofdzakelijk als privéwoning wordt gebruikt en (3) de werken worden verstrekt en gefactureerd aan een eindverbruiker. Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 5°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 5°.
```

### vat-rates-table-a-xxxi p-e489dd2241656b751e4bb07f (context by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(Actuele tekst, met ingang van 29.07.2025) [historiek]
```

### vat-rates-table-a-xxxi p-60c0bb65bf0e026c53a2f5c4 (cited by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in paragraaf 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld:
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in de loop van een kalenderjaar dat ten minste tien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagde tarief rechtvaardigen en bevatten de volgende vermelding:
"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in een kalenderjaar dat ten minste tien jaar voorafgaat aan de datum van de eerste factuur met betrekking tot die werken, (2) de woning, na uitvoering van die werken, uitsluitend of hoofdzakelijk als privéwoning wordt gebruikt en (3) de werken worden verstrekt en gefactureerd aan een eindverbruiker. Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 5°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 5°.
```

### vat-rates-table-a-xxxi p-1ecd43028101795a9c466bb7 (context by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dagverblijf, nachtverblijf of dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dagverblijf, nachtverblijf of dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dagverblijf, nachtverblijf of dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dagverblijf, nachtverblijf of dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-royal-decree-20-coordinated p-7753134f00ad89114a60e634 (context by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8)

```text
Wijzigt met ingang van 03.11.2022:
- art. 1quater/1 (§ 2, eerste lid, 1°, gewijzigd)
- Bijlage, tabel A, rubriek XXXI (§ 1, eerste lid, gewijzigd)
- Bijlage, tabel A, rubriek XXXVIII (rubriek opgeheven)
En wijzigt met ingang van 01.04.2022:
- art. 1quater/1 (§ 1, 2°, gewijzigd; § 1, aangevuld met een lid en in § 2 werd een lid ingevoegd tussen het eerste en het tweede lid)
* Wet van 05.07.2022 - Wet houdende diverse fiscale bepalingen (B.S. 15.07.2022, pg. 56392, Numac : 2022032714)
Wijzigt met ingang van 01.07.2022:
- Bijlage, tabel A, rubriek XXIII (cijfer 14, ingevoegd)
* KB van 27.06.2022 - Koninklijk besluit tot wijziging van het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven wat de levering van elektriciteit in het kader van residentiële contracten, van aardgas en van warmte via warmtenetten en sommige warmtepompen betreft (B.S. 30.06.2022, pg. 53754, Numac : 2022015061). Bekrachtigd bij art. 109, W 20.11.2022 (B.S. 30.11.2022, pg. 88145, Numac : 2022034191)
Wijzigt met ingang van 01.08.2022:
- art. 1bis (artikel gewijzigd)
- art. 1bis/1 (artikel vervangen)
En wijzigt met ingang van 01.07.2022:
- art. 1quater/1 (§ 1, eerste lid, 3°, vervangen)
* KB van 27.06.2022 - Koninklijk besluit tot wijziging van het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven wat mondmaskers en hydroalcoholische gels betreft (B.S. 30.06.2022, pg. 53763, Numac : 2022032650). Bekrachtigd bij art. 109, W 20.11.2022 (B.S. 30.11.2022, pg. 88145, Numac : 2022034191)
Wijzigt met ingang van 01.07.2022:
- art. 1ter (artikel gewijzigd)
* KB van 06.04.2022 - Koninklijk besluit tot wijziging van het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven wat fietsen en elektrische fietsen betreft (B.S. 06.04.2022 - Ed. 2, pg. 27792, Numac : 2022020681). Bekrachtigd bij art. 27, W 16.10.2022 (B.S. 24.10.2022 - Ed. 2, pg. 77534, Numac: 2022033779)
Wijzigt met ingang van 06.04.2022:
```

### vat-rates-royal-decree-20-coordinated p-66786c34b5d89af3c359d3d8 (cited by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8)

```text
- Bijlage, tabel A, rubriek XXIII (cijfer 12, opgeheven)
* KB van 27.03.2022 - Koninklijk besluit tot wijziging van het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven wat de fotovoltaïsche zonnepanelen, de thermische zonnepanelen en de zonneboilers, de warmtepompen, en de afbraak en heropbouw van gebouwen op het hele Belgische grondgebied betreft (B.S. 31.03.2022, pg. 26189, Numac : 2022031427. Errata, B.S. 11.05.2022, pg. 42170, Numac : 2022020825). Bekrachtigd bij art. 27, W 16.10.2022 (B.S. 24.10.2022 - Ed. 2, pg. 77534, Numac: 2022033779)
Wijzigt met ingang van 01.04.2022:
- art. 1quater (§§ 1, 2, 3 en 7, gewijzigd)
- art. 1quater/1 (nieuw artikel ingevoegd)
* KB van 23.03.2022 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 4 en 20 met betrekking tot de belasting over de toegevoegde waarde wat de verlaging van het tarief van de belasting over de toegevoegde waarde betreft voor de levering van elektriciteit, van aardgas en van warmte via warmtenetten in het kader van residentiële contracten (B.S. 30.03.2022, pg. 25774, Numac : 2022020620. Errata, B.S. 11.05.2022, pg. 42169, Numac: 2022020827). Bekrachtigd bij art. 27, W 16.10.2022 (B.S. 24.10.2022 - Ed. 2, pg. 77534, Numac: 2022033779)
Wijzigt met ingang van 01.04.2022:
- art. 1bis (artikel vervangen)
- art. 1bis/1 (nieuw artikel ingevoegd)
* KB van 23.03.2022 - Koninklijk besluit tot wijziging van het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven wat mondmaskers en hydroalcoholische gels betreft (B.S. 30.03.2022, pg. 25781, Numac : 2022031426. Errata, B.S. 11.05.2022, pg. 42169, Numac: 2022020826). Bekrachtigd bij art. 27, W 16.10.2022 (B.S. 24.10.2022 - Ed. 2, pg. 77534, Numac: 2022033779)
Wijzigt met ingang van 01.04.2022:
- art. 1ter (toepassingstermijn verlengd)
* KB van 21.02.2022 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 4 en 20 met betrekking tot de belasting over de toegevoegde waarde wat de verlaging van het tarief van de belasting over de toegevoegde waarde betreft voor de levering van elektriciteit in het kader van residentiële contracten (B.S. 28.02.2022, pg. 16847, Numac: 2022040344 en bekrachtigd bij art. 93, 7°, W 05.07.2022, B.S. 15.07.2022, pg. 56392, Numac : 2022032714)
Wijzigt met ingang van 01.03.2022:
- art. 1bis (artikel vervangen)
* Wet van 27.12.2021 - Wet houdende diverse bepalingen inzake belasting over de toegevoegde waarde (B.S. 31.12.2021 - Ed. 2, pg. 127779, Numac : 2021034489)
Wijzigt met ingang van 01.01.2022:
- Bijlage, tabel A, rubriek XXIII (cijfer 13, ingevoegd)
- Bijlage, tabel A, rubriek XXXI (§ 1, 3° en 5°, vervangen en § 1, aangevuld met een lid)
- Bijlage, tabel A, rubriek XXXII (§ 1, 1°, c, en 3°, gewijzigd; § 1, 4°, vervangen; § 1 aangevuld met een lid en §§ 3 en 4 gewijzigd)
```

### vat-rates-royal-decree-20-coordinated p-6730c88754a2c7b18c17d241 (context by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8)

```text
- Bijlage, tabel A, rubriek XXXIII (§ 1, 3°, vervangen; § 1, aangevuld met een lid en §§ 3 en 4 gewijzigd)
- Bijlage, tabel A, rubriek XXXVIII (§ 1, 3° en 5°, vervangen en § 1, aangevuld met een lid)
* KB van 21.12.2021 - Koninklijk besluit tot wijziging van het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven wat mondmaskers en hydroalcoholische gels betreft (B.S. 30.12.2021 – Ed. 2, pg. 126289, Numac: 2021043597). Bekrachtigd bij art. 27, W 16.10.2022 (B.S. 24.10.2022 - Ed. 2, pg. 77534, Numac: 2022033779)
Wijzigt met ingang van 01.01.2022:
- art. 1ter (toepassingstermijn verlengd tot en met 31.03.2022)
* KB van 29.09.2021 - Koninklijk besluit tot wijziging van het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven met betrekking tot mondmaskers en hydroalcoholische gels (B.S. 01.10.2021, pg. 104442, Numac: 2021033316) – Bekrachtigd bij art. 31, W 27.12.2021 (B.S. 31.12.2021 - Ed. 2, pg. 127779, Numac : 2021034489)
Wijzigt met ingang van 01.10.2021:
- art. 1ter (toepassingstermijn verlengd tot en met 31.12.2021)
* Wet van 18.07.2021 - Wet houdende tijdelijke ondersteuningsmaatregelen ten gevolge van de COVID-19-pandemie (B.S. 29.07.2021, pg. 76957, Numac : 2021021520)
Wijzigt met ingang van 01.07.2021:
- art. 1ter ( artikel vervangen)
* Wet van 27.06.2021 - Wet houdende diverse bepalingen inzake belasting over de toegevoegde waarde (B.S. 30.06.2021, Ed. 3, pg. 66732, Numac: 2021042511)
Wijzigt met ingang van 10.07.2021:
- Bijlage, tabel A, rubriek XXIII ( punt 5., vervangen)
- Bijlage, tabel A, rubriek XXXII ( § 1, inleidende zin, gewijzigd)
- Bijlage, tabel A, rubriek XXXIII ( § 1, inleidende zin, gewijzigd)
- Bijlage, tabel A, rubriek XXXV ( § 1, gewijzigd)
- Bijlage, tabel A, rubriek XXVI ( § 1, 2°, gewijzigd)
- Bijlage, tabel A, rubriek XL ( 3°, gewijzigd)
- Bijlage, tabel B, rubriek X ( § 1, B), gewijzigd)
```

### vat-rates-royal-decree-20-coordinated p-4245f0e983fd09cb389b3348 (context by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8)

```text
§ 3. Worden beoogd:
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### vat-rates-royal-decree-20-coordinated p-f28ccbca03deb6c33de4c2c9 (cited by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
3° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
[Top]
XXXII. Privé-woningen voor gehandicapten. (*)
(De tekst van KB nr. 20, Tabel A, Rubriek XXXII, § 1, 1°, c, en 3°, werden gewijzigd (Art. 18, W 27.12.2021, B.S. 31.12.2021 - Ed. 2, pg. 127779, Numac: 2021034489. Errata, B.S. 10.02.2022, pg. 9775) met ingang van 01.01.2022 (Art. 19, W 27.12.2021). En § 1, 4° werd vervangen; § 1 werd aangevuld met een lid en de §§ 3 en 4 werden gewijzigd (Art. 24, W 27.12.2021. Errata, B.S. 10.02.2022, pg. 9775) eveneens met ingang van 01.01.2022 (Art. 27, eerste lid, W 27.12.2021) - De belastingplichtigen mogen tot 30 juni 2022, in plaats van de vermelding op de factuur, gebruik maken van de attesten bedoeld in de rubrieken XXXI, XXXII, XXXIII en XXXVIII, in hun versie van toepassing vóór 1 januari 2022 (Art. 27, tweede lid, W 27.12.2021). En § 1, eerste lid, 1°, a), werd vervangen (Art. 67, W 21.12.2022, B.S. 29.12.2022, pg. 102555, Numac: 2022043130) eveneens met ingang van 01.01.2022 (Art. 70, W 21.12.2022))
[historiek]
```

### vat-rates-royal-decree-20-coordinated p-54bd1a2150684d7730f6fc65 (context by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8)

```text
§ 1. Mits voldaan is aan de hierna gestelde voorwaarden, is het verlaagd tarief van toepassing op de werken in onroerende staat in de zin van artikel 19, § 2, derde lid, van het Wetboek, met uitsluiting van het reinigen, en op de andere handelingen opgesomd in rubriek XXXI, § 3, 3° tot 6°:
1° de handelingen moeten worden verstrekt en gefactureerd aan hetzij :
a) een gewestelijke huisvestingsmaatschappij of een door haar of door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting;
b) een provincie, een intercommunale, een gemeente, een intercommunaal openbaar centrum voor maatschappelijk welzijn of een openbaar centrum voor maatschappelijk welzijn;
c) een vereniging zonder winstoogmerk, een stichting van openbaar nut of een coöperatieve vennootschap erkend als sociale onderneming overeenkomstig artikel 8:5 van het Wetboek van vennootschappen en verenigingen die in het kader van het huisvestingsbeleid van personen met een handicap worden erkend door de bevoegde overheid of door een door haar opgericht agentschap of fonds voor personen met een handicap;
2° de handelingen moeten worden verricht aan een woning die, in ieder geval na de uitvoering ervan, specifiek aangepast is om door een gehandicapte als privé-woning te worden gebruikt;
3° de handelingen moeten worden verricht aan een woning die bestemd is om te worden verhuurd, door een onder 1° bedoelde instelling, maatschappij, vereniging zonder winstoogmerk, een stichting van openbaar nut of coöperatieve vennootschap erkend als sociale onderneming overeenkomstig artikel 8:5 van het Wetboek van vennootschappen en verenigingen aan een persoon met een handicap die een tegemoetkoming geniet van een fonds of een agentschap voor personen met een handicap dat door de bevoegde overheid is erkend;
4° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagde tarief rechtvaardigen en bevatten de volgende vermelding:
"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning die, in ieder geval na de uitvoering ervan, specifiek aangepast is om door een gehandicapte als privéwoning te worden gebruikt, (2) die woning bestemd is om te worden verhuurd, door één van de personen bedoeld in rubriek XXXII, § 1, 1°, van tabel A van de bijlage bij het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven en (3) die werken worden verstrekt en gefactureerd aan één van de personen bedoeld in rubriek XXXII, § 1, 1°, van tabel A van de bijlage bij het voormelde koninklijk besluit nr. 20 van 20 juli 1970. Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 4°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 4°.
```

### vat-rates-table-a-xxxi p-99ba0d13c0d7014f955c9cd2 (context by lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8, lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 3. Worden beoogd:
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### vat-rates-table-a-xxxi p-2144de0e229a1102ce25ae51 (cited by lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
(1) Dit hoofdstuk is van toepassing op de handelingen bedoeld in de rubrieken XXXI, § 2 en XXXIII, § 1, van tabel A en rubriek X, § 1, van tabel B van de bijlage bij hetzelfde besluit waarvoor de belasting overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek opeisbaar is vanaf 1 januari 2024. (Art. 33, W 23.11.2023)
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, rubriek XXXI, § 1, eerste lid, werd gewijzigd met ingang van 03.11.2022 (Art. 24, W 16.10.2022, B.S. 24.10.2022 - Ed. 2, pg. 77534, Numac: 2022033779) – De belastingplichtigen mogen tot 30 juni 2022, in plaats van de vermelding op de factuur, gebruik maken van de attesten bedoeld in de rubrieken XXXI, XXXII, XXXIII en XXXVIII, in hun versie van toepassing vóór 1 januari 2022 (Art. 27, tweede lid, W 27.12.2021. Errata B.S. 10.02.2022, pg. 9775))
```

### vat-rates-table-a-xxxi p-882ed9a3959f88c9194da305 (cited by lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in paragraaf 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld:
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in de loop van een kalenderjaar dat ten minste tien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagde tarief rechtvaardigen en bevatten de volgende vermelding:
"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in een kalenderjaar dat ten minste tien jaar voorafgaat aan de datum van de eerste factuur met betrekking tot die werken, (2) de woning, na uitvoering van die werken, uitsluitend of hoofdzakelijk als privéwoning wordt gebruikt en (3) de werken worden verstrekt en gefactureerd aan een eindverbruiker. Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 5°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 5°.
```

### vat-rates-table-a-xxxi p-3f1991b1e1796833d4657412 (context by lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-table-a-xxxi p-46af62060bca1e5b483d6dfb (context by lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 3. Worden beoogd:
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### vat-rates-table-a-xxxi p-e7fa609e487581416b13d179 (context by lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dagverblijf, nachtverblijf of dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dagverblijf, nachtverblijf of dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dagverblijf, nachtverblijf of dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dagverblijf, nachtverblijf of dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-table-a-xxxi p-8b482425cd3402278d457b06 (context by lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
3° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
[Top]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, rubriek XXXI, § 2, werd gewijzigd (Art. 30, W 23.11.2023, B.S. 01.12.2023, pg. 111953, Numac: 2023047474) met ingang van 01.01.2024 - (Dit hoofdstuk is van toepassing op de handelingen bedoeld in de rubrieken XXXI, § 2 en XXXIII, § 1, van tabel A en rubriek X, § 1, van tabel B van de bijlage bij hetzelfde besluit waarvoor de belasting overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek opeisbaar is vanaf 1 januari 2024 (Art. 33, W 23.11.2023)) (1)
```

### vat-rates-table-a-xxxi p-beb79c68739291b2cf236152 (cited by lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in paragraaf 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld:
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in de loop van een kalenderjaar dat ten minste tien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagde tarief rechtvaardigen en bevatten de volgende vermelding:
"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in een kalenderjaar dat ten minste tien jaar voorafgaat aan de datum van de eerste factuur met betrekking tot die werken, (2) de woning, na uitvoering van die werken, uitsluitend of hoofdzakelijk als privéwoning wordt gebruikt en (3) de werken worden verstrekt en gefactureerd aan een eindverbruiker. Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 5°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 5°.
```

### vat-rates-table-a-xxxi p-38f357b67c0bef804433425a (context by lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dagverblijf, nachtverblijf of dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dagverblijf, nachtverblijf of dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dagverblijf, nachtverblijf of dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dagverblijf, nachtverblijf of dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-royal-decree-20-coordinated p-d916d78f32747bf92642d3da (context by lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 7. Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een eengezinswoning bepaald door de oppervlakten van alle woonvertrekken samen te tellen, gemeten vanaf en tot de binnenkant van de opgaande muren.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een appartement bepaald door de oppervlakten van alle privatieve woonvertrekken van het appartement samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van gemeenschappelijke delen of ruimten, met inbegrip van plat dak, centrale hal, trappen en de buitenzijde wordt niet in aanmerking genomen.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een wooneenheid die deel uitmaakt van een geïntegreerd vastgoedproject van gemeenschappelijk wonen bepaald door de oppervlakten van alle woonvertrekken van die wooneenheid samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van de woonvertrekken voor gemeenschappelijk gebruik door de bewoners van de verschillende wooneenheden van het project, wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met het aantal wooneenheden van het project.
Voor de toepassing van deze paragraaf worden als woonvertrekken beschouwd, de keukens, de woonkamers, de eetkamers, de slaapkamers, de bewoonbare zolder- en kelderruimten, de bureaus en alle andere voor huisvesting bedoelde ruimtes. Worden gelijkgesteld met woonvertrekken, alle voor de uitoefening van een economische activiteit gebruikte ruimtes.
Voor de toepassing van deze paragraaf wordt de oppervlakte van de woonvertrekken bedoeld in het vierde lid maar in aanmerking genomen op voorwaarde dat die vertrekken een minimumoppervlakte hebben van 4 m2 en een minimumhoogte boven de vloer van 2 meter.
De Koning kan deze paragraaf wijzigen, aanvullen, vervangen of opheffen.
```

### vat-rates-royal-decree-20-coordinated p-a7b3c0f4cca1db3790779f83 (cited by lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
§ 8. De in de paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde voorwaarde met betrekking tot de enige woning, wordt, voor elke door die bepalingen bedoelde handeling, afzonderlijk geëvalueerd in hoofde van elke bouwheer of elke koper, ongeacht de bestaande juridische verhoudingen tussen de verschillende kopers of bouwheren die bij de handeling betrokken zijn.
Als de in het eerste lid bedoelde afzonderlijke evaluatie tot gevolg heeft dat de maatstaf van heffing van de in paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde handelingen voor de toepassing van het tarief moet worden uitgesplitst, gebeurt die uitsplitsing naar verhouding van de eigendomsrechten van de bouwheren of de kopers in de heropgebouwde woning.
Voor de in paragraaf 1, tweede lid, 1°, bedoelde handelingen gebeurt de in het tweede lid bedoelde uitsplitsing op grond van een gezamenlijke schriftelijke verklaring van de bouwheren over hun eigendomsaandeel in de heropgebouwde woning die aan de aannemer wordt overhandigd. Die verklaring ontlast de aannemer van zijn aansprakelijkheid met betrekking tot de uitsplitsing van de maatstaf van heffing, behoudens samenspanning tussen de partijen.
[Top]
XXXVIII. Renovatie en herstel van privéwoningen.
(De tekst van KB nr. 20, Tabel A, Rubriek XXXVIII, werd opgeheven met ingang van 03.11.2022 (Art. 25, W 16.10.2022, B.S. 24.10.2022 - Ed. 2, pg. 77534, Numac: 2022033779))
[historiek]
[Top]
XXXIX. Kleine hersteldiensten.
(KB nr. 20, Tabel A, rubriek XXXIX, werd ingevoegd met ingang van 01.07.2011 (Art. 28, W 04.07.2011, B.S. 19.07.2011))
1. De herstelling van ﬁetsen.
2. De herstelling van schoeisel en lederwaren.
3. De herstelling en het vermaken van kleding en huishoudlinnen.
[Top]
XL. Gebouwen bestemd voor onderwijs en leerlingenbegeleiding.
(De tekst van KB nr. 20, Tabel A, rubriek XL, 3°, werd gewijzigd met ingang van 10.07.2021 (Art. 25, W 27.06.2021, B.S. 30.06.2021, Ed. 3, pg. 66732))
[historiek]
Het verlaagd tarief van zes pct. is van toepassing op :
1° de leveringen van gebouwen, bestemd voor het school- of universitair onderwijs dat op grond van artikel 44, § 2, 4°, a), van het Wetboek is vrijgesteld, alsook de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld;
2° de levering van gebouwen bestemd voor de psycho-medisch-sociale centra en de centra voor leerlingenbegeleiding, die op grond van artikel 44, § 2, 2°, tweede lid, zesde streepje, van het Wetboek zijn vrijgesteld alsook de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld;
```

### vat-rates-royal-decree-20-coordinated p-317e21ca38b329df651fe1da (context by lk-a3ace574-425d-4d8e-abd1-c74b1e369985)

```text
3° het werk in onroerende staat in de zin van artikel 19, § 2, derde lid, van het Wetboek, met uitsluiting van de reiniging, en de andere handelingen bedoeld in rubriek XXXI, § 3, 3° tot 6°, met betrekking tot de onder 1° en 2° genoemde gebouwen;
4° de onroerende financieringshuur of onroerende leasing bedoeld in artikel 44, § 3, 2°, b), van het Wetboek en de onroerende verhuur bedoeld in artikel 44, § 3, 2°, d), van het Wetboek, die betrekking hebben op de onder 1° en 2° bedoelde gebouwen.
[Top]
TABEL B
Goederen en diensten onderworpen aan het tarief van 12 pct.
I. Restaurant- en cateringdiensten.
(De tekst van KB nr. 20, Tabel B, I, werd hersteld met ingang van 01.01.2010 (Art. 4, KB 09.12.2009, B.S. 14.12.2009, bekrachtigd bij art. 14, W 19.05.2010, B.S. 28.05.2010);
Een tijdelijke afwijking (6% pct.) was voorzien bij artikel 1ter/1 van dit KB voor de periode van 08.06.2020 t.e.m. 31.12.2020 (art. 1, KB 08.06.2020, B.S. 12.06.2020) en de periode van 08.05.2021 t.e.m. 30.09.2021 (Art. 1, KB 27.04.2021, B.S. 30.04.2021))
[historiek]
Restaurant- en cateringdiensten, met uitsluiting van het verschaffen van dranken.
[Top]
II. (opgeheven bij KB 29.12.1992)
[Top]
III. Fytofarmacie.
Opgeheven met ingang van 01.03.2026 (historiek)
[Top]
IV. Hotels, camping
Hersteld met ingang van 01.03.2026 (historiek)
1. Het verschaffen van gemeubeld logies met of zonder ontbijt.
2. De terbeschikkingstelling van plaats om te kamperen.
```

### vat-rates-table-a-xxxvii p-3d5ec7e845a78e77ef4af0f5 (context by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
§ 8. Deze rubriek, in de versie die van toepassing is op 31 december 2023, blijft van toepassing op de in die rubriek bedoelde handelingen die niet bedoeld zijn in deze rubriek in de versie van toepassing na 31 december 2023, wanneer:
1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van de woning werd ingediend bij de bevoegde overheid vóór 1 januari 2024;
2° de op die handelingen verschuldigde belasting uiterlijk op 31 december 2024 opeisbaar is overeenkomstig artikelen 22 en 22bis, § 1, van het Wetboek.
```

### vat-rates-table-a-xxxvii p-6b3b8fadb75c50a8892461a4 (cited by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
§ 9. De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 december 2023, maken het voorwerp uit van de in paragraaf 1, tweede lid, 2°, of in paragraaf 2, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 januari 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 1 of paragraaf 2 van deze rubriek in de versie van toepassing na 31 december 2023.
In het in het eerste lid bedoelde geval wordt de in paragraaf 1, tweede lid, 2°, a), of in paragraaf 2, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 31 maart 2025 verzonden overeenkomstig de in die bepalingen bedoelde nadere regels.
De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 mei 2024, maken het voorwerp uit van de in paragraaf 4, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 juni 2024 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 4 van deze rubriek in de versie van toepassing na 31 mei 2024.
In het in het derde lid bedoelde geval wordt de in paragraaf 4, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 31 maart 2025 verzonden overeenkomstig de in die bepaling bedoelde nadere regels.
(1) Deze rubriek, in de versie die van toepassing is op 31 december 2023, blijft van toepassing op de in die rubriek bedoelde handelingen die niet bedoeld zijn in deze rubriek in de versie van toepassing na 31 december 2023, wanneer:
1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van de woning werd ingediend bij de bevoegde overheid vóór 1 januari 2024;
2° de op die handelingen verschuldigde belasting uiterlijk op 31 december 2024 opeisbaar is overeenkomstig artikelen 22 en 22bis, § 1, van het Wetboek.
(Zie § 8, van deze rubriek)
[Top]
Tabel A, Rubriek XXXVII. Afbraak en heropbouw van woningen
(De tekst van KB nr. 20, Bijlage, Tabel A, rubriek XXXVII, werd vervangen (Art. 58, W 22.12.2023, B.S. 29.12.2023, pg. 123984, Numac: 2023048600) met ingang van 01.01.2024 (Art. 60, eerste lid, W 22.12.2023)) (1)
```

### vat-rates-table-a-xxxvii p-659b3f3e422d094f306443db (context by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
§ 1. Het verlaagd tarief van zes pct. is van toepassing op het werk in onroerende staat en de andere handelingen opgesomd in rubriek XXXI, § 3, 3° tot 6°, van tabel A van de bijlage bij dit besluit, die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken:
a) op het ogenblik van de eerste ingebruikneming of eerste inbezitneming, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer-natuurlijke persoon:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de bouwheer-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning.
```

### vat-rates-table-a-xxxvii p-b3bd2d8d368c707aac5e4c8f (context by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
§ 8. Deze rubriek, in de versie die van toepassing is op 31 december 2023, blijft van toepassing op de in die rubriek bedoelde handelingen die niet bedoeld zijn in deze rubriek in de versie van toepassing na 31 december 2023, wanneer:
1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van de woning werd ingediend bij de bevoegde overheid vóór 1 januari 2024;
2° de op die handelingen verschuldigde belasting uiterlijk op 30 juni 2025 opeisbaar is overeenkomstig artikelen 22 en 22bis, § 1, van het Wetboek.
```

### vat-rates-table-a-xxxvii p-08b051d2252324dd76323251 (cited by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
§ 9. De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 december 2023, maken het voorwerp uit van de in paragraaf 1, tweede lid, 2°, of in paragraaf 2, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 januari 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 1 of paragraaf 2 van deze rubriek in de versie van toepassing na 31 december 2023.
In het in het eerste lid bedoelde geval wordt de in paragraaf 1, tweede lid, 2°, a), of in paragraaf 2, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 31 maart 2025 verzonden overeenkomstig de in die bepalingen bedoelde nadere regels.
De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 mei 2024, maken het voorwerp uit van de in paragraaf 4, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 juni 2024 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 4 van deze rubriek in de versie van toepassing na 31 mei 2024.
In het in het derde lid bedoelde geval wordt de in paragraaf 4, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 31 maart 2025 verzonden overeenkomstig de in die bepaling bedoelde nadere regels. (*)
(*) De wet van 10.12.2024 (B.S. 24.12.2024) tot verlenging van de overgangsregeling tot uiterlijk 30.06.2025 liet bij vergetelheid na sommige data voorzien in § 9 van de vernieuwde rubriek XXXVII van tabel A van de bijlage bij het KB nr. 20 van 20.07.1970 aan te passen aan de verlengde toepassing van bedoelde overgangsmaatregelen.
Ten einde betrokkenen voldoende tijd te geven om de nodige formaliteiten te vervullen werd beslist dat § 9, van rubriek XXXVII, als volgt moet gelezen worden:
'§ 9. De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 december 2023, maken het voorwerp uit van de in paragraaf 1, tweede lid, 2°, of in paragraaf 2, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 juli 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 1 of paragraaf 2 van deze rubriek in de versie van toepassing na 31 december 2023.'
In het in het eerste lid bedoelde geval wordt de in paragraaf 1, tweede lid, 2°, a), of in paragraaf 2, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 30 september 2025 verzonden overeenkomstig de in die bepalingen bedoelde nadere regels.
De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 mei 2024, maken het voorwerp uit van de in paragraaf 4, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 juli 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 4 van deze rubriek in de versie van toepassing na 31 mei 2024.
In het in het derde lid bedoelde geval wordt de in paragraaf 4, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 30 september 2025 verzonden overeenkomstig de in die bepaling bedoelde nadere regels.’
Zie Circulaire 2025/C/2 van 08.01.2025 betreffende het verlaagd btw-tarief voor afbraak en heropbouw van woningen in het hele Belgische grondgebied, verlenging overgangsmaatregelen
[Top]
Tabel A, Rubriek XXXVII. Afbraak en heropbouw van woningen.
(De tekst van KB nr. 20, Bijlage, Tabel A, rubriek XXXVII, werd vervangen (Art. 114, W 12.05.2024, B.S. 29.05.2024, pg. 65677, Numac: 2024004641 - Err. B.S. 08.07.2024, pg. 81276, Numac: 2024006422) met ingang van 01.06.2024 (Art. 115, W 12.05.2024)) (1)
```

### vat-rates-table-a-xxxvii p-47578d261dea07277fbd690a (context by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
§ 1. Het verlaagd tarief van zes pct. is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken:
a) op het ogenblik van de eerste ingebruikneming of eerste inbezitneming, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer-natuurlijke persoon:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de bouwheer-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning.
```

### vat-rates-table-a-xxxvii p-4870c86291ae185e41773f55 (context by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
§ 7. Deze rubriek, in de versie die van toepassing is op 31 december 2023, blijft van toepassing op de in die rubriek bedoelde handelingen die niet bedoeld zijn in deze rubriek in de versie van toepassing na 31 december 2023, wanneer:
1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van de woning werd ingediend bij de bevoegde overheid vóór 1 januari 2024;
2° de op die handelingen verschuldigde belasting uiterlijk op 31 december 2024 opeisbaar is overeenkomstig artikelen 22 en 22bis, § 1, van het Wetboek.
```

### vat-rates-table-a-xxxvii p-0a1abb34c8f801879f70a195 (cited by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
§ 8. De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 december 2023, maken het voorwerp uit van de in paragraaf 1, tweede lid, 2°, of in paragraaf 2, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 januari 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 1 of paragraaf 2 van deze rubriek in de versie van toepassing na 31 december 2023.
In het in het eerste lid bedoelde geval wordt de in paragraaf 1, tweede lid, 2°, a), of in paragraaf 2, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 31 maart 2025 verzonden overeenkomstig de in die bepalingen bedoelde nadere regels.".
(1) Deze rubriek, in de versie die van toepassing is op 31 december 2023, blijft van toepassing op de in die rubriek bedoelde handelingen die niet bedoeld zijn in deze rubriek in de versie van toepassing na 31 december 2023, wanneer:
1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van de woning werd ingediend bij de bevoegde overheid vóór 1 januari 2024;
2° de op die handelingen verschuldigde belasting uiterlijk op 31 december 2024 opeisbaar is overeenkomstig artikelen 22 en 22bis, § 1, van het Wetboek.
(Zie § 7, van deze rubriek)
[Top]
Tabel A, Rubriek XXXVII. Afbraak en heropbouw van gebouwen in stadsgebieden.
(De tekst van KB nr. 20, Tabel A, rubriek XXXVII, tweede lid, 4°, a), en 5°, werd gewijzigd met ingang van 01.01.2013 (Art. 27, KB 30.04.2013, B.S. 08.05.2013))
Het verlaagd tarief van 6 pct., is van toepassing op het werk in onroerende staat en de andere handelingen opgesomd in rubriek XXXI, § 3, 3° tot 6°, die tot voorwerp hebben de afbraak en de daarmee gepaard gaande heropbouw van een woning.
Het voordeel van het verlaagd tarief is onderworpen aan het vervullen van de navolgende voorwaarden :
1° de handelingen moeten betrekking hebben op een woning die, na de uitvoering van de werken, hetzij uitsluitend, hetzij hoofdzakelijk als privé-woning wordt gebruikt;
2° de handelingen moeten betrekking hebben op een woning die gelegen is in één van de grote steden opgesomd in de koninklijke besluiten van 12 augustus 2000, 26 september 2001 en 28 april 2005 ter uitvoering van artikel 3 van de wet van 17 juli 2000 tot bepaling van de voorwaarden waaronder de plaatselijke overheden een financiële bijstand kunnen genieten van de Staat in het kader van het stedelijk beleid;
3° […]
4° de bouwheer moet :
a) vooraleer de belasting opeisbaar wordt overeenkomstig de artikelen 22, § 1 en 22bis van het Wetboek, bij het controlekantoor van de belasting over de toegevoegde waarde van het ambtsgebied waarin het gebouw is gelegen een verklaring indienen. Deze verklaring dient te vermelden dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning te worden gebruikt en dient vergezeld te zijn van een afschrift van :
- de bouwvergunning;
- het (de) aannemingscontract(en).
b) aan de dienstverrichter een afschrift van de verklaring bedoeld onder a) overhandigen.
5° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22, § 1 en 22bis van het Wetboek, moet zich voordoen uiterlijk op 31 december van het jaar van de eerste ingebruikneming van het gebouw;
```

### vat-rates-table-a-xxxvii p-638d19de853b016c7aff07db (context by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
6° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, moeten, op basis van het afschrift bedoeld onder punt 4°, b), hiervoor, melding maken van het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet naleven van onderhavige bepaling, ontlast de verklaring van de afnemer de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is in geen geval van toepassing op :
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning.
[Top]
Tabel A, Rubriek XXXVII. Afbraak en heropbouw van gebouwen in stadsgebieden.
(De tekst van KB nr. 20, Tabel A, rubriek XXXVII, tweede lid, 3°, werd opgeheven met ingang van 17.06.2010 (Art. 7, KB 02.06.2010, B.S. 07.06.2010))
Het verlaagd tarief van 6 pct., is van toepassing op het werk in onroerende staat en de andere handelingen opgesomd in rubriek XXXI, § 3, 3° tot 6°, die tot voorwerp hebben de afbraak en de daarmee gepaard gaande heropbouw van een woning.
Het voordeel van het verlaagd tarief is onderworpen aan het vervullen van de navolgende voorwaarden :
1° de handelingen moeten betrekking hebben op een woning die, na de uitvoering van de werken, hetzij uitsluitend, hetzij hoofdzakelijk als privé-woning wordt gebruikt;
2° de handelingen moeten betrekking hebben op een woning die gelegen is in één van de grote steden opgesomd in de koninklijke besluiten van 12 augustus 2000, 26 september 2001 en 28 april 2005 ter uitvoering van artikel 3 van de wet van 17 juli 2000 tot bepaling van de voorwaarden waaronder de plaatselijke overheden een financiële bijstand kunnen genieten van de Staat in het kader van het stedelijk beleid;
3° [opgeheven]
4° de bouwheer moet :
a) vooraleer de belasting opeisbaar wordt overeenkomstig artikel 22 van het Wetboek, bij het controlekantoor van de belasting over de toegevoegde waarde van het ambtsgebied waarin het gebouw is gelegen een verklaring indienen. Deze verklaring dient te vermelden dat het gebouw dat hij laat afbreken en heroprichten bedoeld is om hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning te worden gebruikt en dient vergezeld te zijn van een afschrift van :
- de bouwvergunning;
- het (de) aannemingscontract(en).
b) aan de dienstverrichter een afschrift van de verklaring bedoeld onder a) overhandigen.
5° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig artikel 22 van het Wetboek, moet zich voordoen uiterlijk op 31 december van het jaar van de eerste ingebruikneming van het gebouw;
6° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, moeten, op basis van het afschrift bedoeld onder punt 4°, b), hiervoor, melding maken van het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijk niet naleven van onderhavige bepaling, ontlast de verklaring van de afnemer de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
```

### vat-circular-2025-c-2 p-54adcc0dc17840640a0982b6 (context by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
Deze commentaar handelt over de verlenging van de overgangsmaatregelen voor de afbraak en heropbouw van woningen in het hele Belgische grondgebied.
verlaagd btw-tarief ; afbraak en heropbouw van woningen in het hele Belgische grondgebied ; verlenging overgangsmaatregelen
FOD Financiën, 08.01.2025
Algemene Administratie van de Fiscaliteit – Belasting over de toegevoegde waarde
Zie ook:
Circulaire 2025/C/44 van 10.07.2025 betreffende een tolerantie voor de btw geheven over leveringen in het kader van de regeling afbraak en heropbouw van woningen vanaf 01.07.2025
De overgangsmaatregelen beoogd in § 3 en § 8 van rubriek XXXVII van tabel A van de bijlage bij het KB nr. 20 van 20.07.1970 inzake btw-tarieven werden oorspronkelijk voorzien tot en met 31.12.2024.
Door de uitzonderlijke regenval sinds oktober 2023, zowel qua hoeveelheid als aantal dagen, hebben heel wat bouwwerven vertraging opgelopen.
Voor de bouwprojecten met betrekking tot de afbraak en de heropbouw van een woning die onder de overgangsregelingen voor de toepassing van het verlaagd btw-tarief van 6 % vallen, verlengt om die reden de wet van 10.12.2024, bijgevolg de toepassing ervan van 31.12.2024 tot uiterlijk 30.06.2025 (BS van 24.12.2024).
Deze verlenging brengt geen wijziging aan in de voorwaarden van de overgangsmaatregelen. Er dient geen bijkomende verklaring nr. 111/3 of nr. 111/4 ingediend te worden (in het geval een van deze verklaringen reeds eerder zou zijn ingediend).
Het gaat evenwel niet om nieuwe projecten onder het toepassingsgebied van deze maatregel te brengen, deze verlenging geldt énkel voor projecten die reeds binnen het toepassingsgebied van de overgangsmaatregel in 2024 vielen.
Voorbeeld 1
Op 05.01.2025 dient een gehuwd koppel de omgevingsvergunning in voor de afbraak van een oude woning en de heropbouw van hun gezinswoning in Gent (een van de 32 stadsgebieden). De afbraak- en heropbouwwerken zullen niet in aanmerking komen voor de toepassing van de verlengde overgangsmaatregel, gelet op de datum van de ingediende omgevingsvergunning (zijnde ná 01.01.2024). Deze werken dienen aldus te gebeuren aan 21 %.
Voorbeeld 2
Een bouwpromotor diende in de eerste helft van 2023 een omgevingsvergunning in voor de afbraak en de heropbouw van een appartementsgebouw. De bouwpromotor vindt moeilijk kopers voor deze nieuwbouwappartementen die eind 2024 volledig zijn afgewerkt. Zolang er geen kopers zijn (en er bijgevolg geen uitgaande btw opeisbaar wordt) dient hij uiteraard geen verklaring nr. 111/3 in.
In januari 2025 sluit hij een overeenkomst met een eerste koper. Voor zover alle voorwaarden terzake vervuld zijn, kan de bouwpromotor in 2025 vanaf de indiening van de verklaring nr. 111/3-1 januari 2025 (1) het verlaagd btw-tarief van 6 % toepassen voor de levering van het opgericht appartement en dit tot uiterlijk 30.06.2025.
(1) Zodra het technisch mogelijk is moet men deze verklaring via MyMinfin indienen. Tot dan vraagt de bouwpromotor een papieren verklaring nr. 111/3-1 januari 2025 bij het bevoegde btw-kantoor. Hij stuurt deze ingevuld en voorzien van de nodige bijlagen tijdig naar het bevoegd scanningscentrum.
Voorbeeld 3
In december 2023 werd de omgevingsvergunning voor de afbraak en de heropbouw van een woning in een van de beoogde 32 stadsgebieden aan een bouwheer verleend. Door persoonlijke redenen kon hij echter in 2024 niet starten met de werken. Hij dient in de eerste week van januari 2025 voor het eerst een verklaring nr. 111/4-1 januari 2025 in (op papier, zie vorige opmerking) want hij zal de werken vanaf dan effectief laten aanvatten. Vanaf de indiening van die verklaring tot uiterlijk 30.06.2025 kan de bouwheer het verlaagd btw-tarief genieten.
De circulaire 2024/C/73 van 27.11.2024 betreffende het verlaagd btw-tarief voor afbraak en heropbouw van woningen in het hele Belgische grondgebied vanaf 01.06.2024 dient in het licht van wat voorafgaat te worden gelezen.
```

### vat-circular-2025-c-2 p-06a4128360d2b22fa20d814c (cited by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
Opmerking
Voornoemde wet van 10.12.2024 liet bij vergetelheid na sommige data voorzien in § 9 van de vernieuwde rubriek XXXVII van tabel A van de bijlage bij het KB nr. 20 van 20.07.1970 aan te passen aan de verlengde toepassing van bedoelde overgangsmaatregelen.
Ten einde betrokkenen voldoende tijd te geven om de nodige formaliteiten te vervullen werd beslist dat § 9, van rubriek XXXVII, voormeld, als volgt moeten gelezen worden:
'§ 9. De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 december 2023, maken het voorwerp uit van de in paragraaf 1, tweede lid, 2°, of in paragraaf 2, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 juli 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 1 of paragraaf 2 van deze rubriek in de versie van toepassing na 31 december 2023.'
In het in het eerste lid bedoelde geval wordt de in paragraaf 1, tweede lid, 2°, a), of in paragraaf 2, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 30 september 2025 verzonden overeenkomstig de in die bepalingen bedoelde nadere regels.
De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 mei 2024, maken het voorwerp uit van de in paragraaf 4, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 juli 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 4 van deze rubriek in de versie van toepassing na 31 mei 2024.
In het in het derde lid bedoelde geval wordt de in paragraaf 4, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 30 september 2025 verzonden overeenkomstig de in die bepaling bedoelde nadere regels.’
Voor een toelichting bij draagwijdte deze bepalingen verwijzen we naar punt 5.1. van de circulaire 2024/C/73 van 27.11.2024 betreffende het verlaagd btw-tarief voor afbraak en heropbouw van woningen in het hele Belgische grondgebied vanaf 01.06.2024.
Interne ref.: 141.728
```

### various-fiscal-provisions-act-2024-05-12 p-7002e7077c3644ddf68c8ea2 (context by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
1° maakt de bouwheer of de verkrijger daar melding van in een verklaring die hij toestuurt aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde, binnen de termijn van drie maanden vanaf de datum waarop de wijzigingen aanvangen;
2° stort de bouwheer of de verkrijger, binnen de termijn bedoeld in 1°, het belastingvoordeel dat hij heeft genoten terug aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren, tot beloop van een vijftiende per jaar.
De in het tweede lid, 2°, bedoelde storting wordt niet uitgevoerd bij elk behoorlijk verantwoord geval van overmacht dat de bouwheer of de verkrijger definitief verhindert nog te voldoen aan de voorwaarden bedoeld in respectievelijk paragraaf 2, tweede lid, 1°, paragraaf 3, tweede lid, 1°, b), en paragraaf 4, tweede lid, 1°.
§ 7. Voor de toepassing van deze rubriek wordt de totale bewoonbare oppervlakte van een eengezinswoning bepaald door de oppervlakten van alle woonvertrekken samen te tellen, gemeten vanaf en tot de binnenkanten van de opgaande muren.
Voor de toepassing van deze rubriek wordt de totale bewoonbare oppervlakte van een appartement bepaald door de oppervlakten van alle vlakke delen van woonvertrekken van het appartement samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van gemeenschappelijke delen of ruimten, met inbegrip van plat dak, centrale hal, trappen en de buitenzijde wordt niet in aanmerking genomen.
Voor de toepassing van deze rubriek wordt de totale bewoonbare oppervlakte van een wooneenheid die deel uitmaakt van een geïntegreerd vastgoedproject van gemeenschappelijk wonen bepaald door de oppervlakten van alle woonvertrekken van die wooneenheid samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van de woonvertrekken voor gemeenschappelijk gebruik door de bewoners van de verschillende wooneenheden van het project, wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met aan het aantal wooneenheden van het project.
Voor de toepassing van deze paragraaf worden als woonvertrekken beschouwd, de keukens, de woonkamers, de eetkamers, de slaapkamers, de bewoonbare zolder- en kelderruimten, de bureaus en alle andere voor huisvesting bedoelde ruimtes. Worden gelijkgesteld met woonvertrekken, alle voor de uitoefening van een economische activiteit gebruikte ruimtes.
Voor de toepassing van deze paragraaf wordt de oppervlakte van de woonvertrekken bedoeld in het vierde lid maar in aanmerking genomen op voorwaarde dat die vertrekken een minimumoppervlakte hebben van 4 m2 en een minimumhoogte boven de vloer van 2 meter.
De Koning kan deze paragraaf wijzigen, aanvullen, vervangen of opheffen.
§ 8. Deze rubriek, in de versie die van toepassing is op 31 december 2023, blijft van toepassing op de in die rubriek bedoelde handelingen die niet bedoeld zijn in deze rubriek in de versie van toepassing na 31 december 2023, wanneer:
1° de aanvraag voor de omgevingsvergunning met betrekking tot de handelingen inzake de heropbouw van de woning werd ingediend bij de bevoegde overheid vóór 1 januari 2024;
2° de op die handelingen verschuldigde belasting uiterlijk op 31 december 2024 opeisbaar is overeenkomstig artikelen 22 en 22bis, § 1, van het Wetboek.
§ 9. De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 december 2023, maken het voorwerp uit van de in paragraaf 1, tweede lid, 2°, of in paragraaf 2, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 januari 2025 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 1 of paragraaf 2 van deze rubriek in de versie van toepassing na 31 december 2023.
In het in het eerste lid bedoelde geval wordt de in paragraaf 1, tweede lid, 2°, a), of in paragraaf 2, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 31 maart 2025 verzonden overeenkomstig de in die bepalingen bedoelde nadere regels.
De handelingen bedoeld in deze rubriek, in de versie van toepassing op 31 mei 2024, maken het voorwerp uit van de in paragraaf 4, tweede lid, 2°, bedoelde formaliteiten, wanneer die handelingen vanaf 1 juni 2024 aan het verlaagd btw-tarief van zes pct. worden onderworpen krachtens paragraaf 4 van deze rubriek in de versie van toepassing na 31 mei 2024.
In het in het derde lid bedoelde geval wordt de in paragraaf 4, tweede lid, 2°, a), bedoelde verklaring uiterlijk op 31 maart 2025 verzonden overeenkomstig de in die bepaling bedoelde nadere regels.".
```

### various-fiscal-provisions-act-2024-05-12 p-7107ed97ed79b2cf52546de2 (cited by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
Art. 115. Artikel 114 treedt in werking op de eerste dag van de maand na die waarin deze wet bekendgemaakt is in het Belgisch Staatsblad.
```

### various-fiscal-provisions-act-2024-05-12 p-b12107b3bb72318a71a42fcb (context by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken: K55-3865 Integraal verslag: 25 april en 2 mei 2024.
```

### programme-act-2025-07-18 p-10c4cbbb5dddf19c2154d80e (context by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
Art. 52. Rubriek XXXI, § 4, van tabel A van de bijlage bij het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven, ingevoegd bij het koninklijk besluit van 18 juli 1986 en vernummerd bij het koninklijk besluit van 17 maart 1992, wordt aangevuld met een bepaling onder 3°, luidende:
"3° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.".
```

### programme-act-2025-07-18 p-b5b8e06bad644db1dd7f71dd (cited by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
Art. 53. Rubriek XXXVII van tabel A van de bijlage bij hetzelfde besluit, ingevoegd bij de wet van 27 december 2006, vervangen bij de wet van 12 mei 2024 en gewijzigd bij de wet van 10 december 2024, wordt vervangen als volgt:
"XXXVII. Afbraak en heropbouw van woningen
§ 1. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken:
a) op het ogenblik van de eerste ingebruikneming of eerste inbezitneming, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer-natuurlijke persoon:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot en met het achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de bouwheer-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
```

### programme-act-2025-07-18 p-72304fae201085ab103f1699 (context by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
§ 2. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur aan of door tussenkomst van een in het tweede lid, 1°, bedoeld organisme en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken, door de bouwheer als woning wordt verhuurd:
a) aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
b) in het kader van een door de bouwheer toegekend beheersmandaat aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
2° de bouwheer:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw evenals, het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om gedurende een periode van ten minste vijftien jaar aan of door bemiddeling van een sociaal verhuurkantoor dan wel aan of door bemiddeling van een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk te verhuren als woning en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
§ 3. Het verlaagd tarief is van toepassing op de levering van woningen en het bijhorend terrein, alsook op de vestiging, overdracht of wederoverdracht van de zakelijke rechten in de zin van artikel 9, tweede lid, 2°, van het Wetboek, op een woning en het bijhorend terrein, die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld, door de belastingplichtige die de afbraak van een gebouw en de daarmee gepaard gaande heropbouw heeft uitgevoerd van een woning gelegen op hetzelfde kadastraal perceel als dat gebouw, wanneer de op die handelingen verschuldigde belasting opeisbaar is geworden overeenkomstig artikel 17, § 1, van het Wetboek vanaf 1 juli 2025.
```

### programme-act-2025-07-18 p-616d332f59edda6873008295 (context by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
Art. 54. Rubriek VIII van tabel B van de bijlage bij hetzelfde besluit, ingevoegd bij het koninklijk besluit van 28 maart 1992 bekrachtigd bij de wet van 28 juli 1992, wordt opgeheven.
Afdeling 2. - Inwerkingtreding
```

### programme-act-2025-07-18 p-d52fa8469d04d41c6a755c85 (cited by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
Art. 55. Dit hoofdstuk treedt in werking op de dag van bekendmaking van deze wet in het Belgisch Staatsblad.
HOOFDSTUK 7. - HERINVOERING VAN EEN PERMANENT SYSTEEM SOCIALE REGULARISATIE
```

### programme-act-2025-07-18 p-d5d9fd25260ed5518fef12e2 (context by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
Art. 56. § 1. De aangever in de zin van artikel 40, 8°, kan middels een definitieve betaling zonder enig voorbehoud van een aanvullende sociale heffing, zijn regularisatieaangifte bedoeld in artikel 40, 2°, uitbreiden met het oog op het bekomen van een sociaal regularisatieattest dat de beroepsinkomsten dekt die onderworpen hadden moeten worden aan de betaling van verschuldigde niet verjaarde sociale bijdragen met toepassing van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen.
§ 2. De niet verjaarde sociale bijdragen in de zin van het voormelde koninklijk besluit nr. 38 verschuldigd op deze beroepsinkomsten worden echter enkel als geregulariseerd beschouwd na de definitieve betaling zonder enig voorbehoud van een aanvullende sociale heffing die overeenkomt met 20 pct. van deze beroepsinkomsten.
§ 3. Als de regularisatieaangifte werd gedaan conform de voorwaarden voorzien in dit hoofdstuk, heeft de betaling van de heffing vermeld in dit artikel tot gevolg dat de geregulariseerde beroepsinkomsten niet meer onderworpen kunnen worden aan de betaling:
- van de bijdragen bepaald bij het voormelde koninklijk besluit nr. 38;
- van de verhogingen bedoeld in artikel 11bis van het voormelde koninklijk besluit nr. 38;
- van de verhogingen bedoeld in de artikelen 44, § 1, en 44bis van het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het voormelde koninklijk besluit nr. 38; en
- van de administratieve boetes bedoeld in artikel 17bis van het voormelde koninklijk besluit nr. 38.
De betaling van de heffing bedoeld in dit artikel opent geen rechten op de uitkeringen bedoeld in artikel 18 van het voormelde koninklijk besluit nr. 38.
```

### programme-act-2025-07-18 p-ac2e5e63234db8287739051c (context by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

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
Dossiernummer : 2025071806
Naar boven
Naar boven
```

### programme-act-2025-07-18 p-0d003ee94f4f6f0ed99a152e (cited by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
Titel
2025005578
18 JULI 2025. - Programmawet(NOTA : Raadpleging van vroegere versies vanaf 29-07-2025 en tekstbijwerking tot 04-08-2026)
Bron: Kanselarij van de Eerste Minister
Publicatie: 29 juli 2025
Nummer: 2025005578
bladzijde: 63555
Dossiernummer: 2025-07-18/06
Inwerkingtreding : 8 augustus 2025
Opheffing : 31 december 2029 (ART. 220
Erratum :Publicatie van 29 augustus 2025, nummer 2025202568, bladzijde 68663, Rechtzetting. beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1945020701 1971080201 1977030101 1996022170 2023042642 2023042860 2018011529 2016022135 1970072012 2023044881 1939113002 2022043127 1981001048 1927030201 2006022888 1944122850 2011022356 1978080501 2017012146 2002021488 1967072702 1992013272
3 gearchiveerde versies
3 uitvoeringbesluiten
```

### programme-act-2025-07-18 p-56981f4faa6bf8bea1de7147 (context by lk-44537055-77cf-4c23-a3ef-b7da245de5d9)

```text
Inhoudstafel
TITEL 1. - ALGEMENE BEPALING
```

### wellbeing-at-work-code-2017 p-61ba61891c816dffa450336c (context by lk-3fe6fa9d-41d1-4871-98b5-92dc52d14673)

```text
6� indien meetresultaten van een stationaire monsterneming worden gebruikt voor het bepalen van de persoonlijke blootstelling, een verantwoording voor het niet gebruiken van een persoonlijke monsterneming;
7� een beschrijving van de omstandigheden waarin de monsterneming is verricht;
8� een bondige beschrijving van de monsternemingsapparatuur;
9� het beproevingsverslag van de monsteranalyse met vermelding van de gebruikte methode;
10� het meetresultaat en de vergelijking van de blootstelling met de grenswaarde, met een uitspraak over de meetonzekerheid, uitgedrukt onder de vorm van een betrouwbaarheidsinterval. De werkgever die wil aantonen dat hij zijn werknemers niet blootstelt aan concentraties boven de grenswaarde, moet de bovenste grens van het betrouwbaarheidsinterval (meetonzekerheid opgeteld bij het meetresultaat) gebruiken. Om een overschrijding van de grenswaarde vast te stellen, dient de met toezicht belaste ambtenaar de onderste grens van het betrouwbaarheidsinterval te gebruiken (meetonzekerheid afgetrokken van het meetresultaat).
11� eventueel alle bijkomende gegevens die nodig zijn voor een correcte interpretatie van de resultaten.]1
----------
(1)<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>
```

### wellbeing-at-work-code-2017 p-aad7eb694cd48c5cfc8c5ce4 (cited by lk-3fe6fa9d-41d1-4871-98b5-92dc52d14673)

```text
Art. NVI.1-2.[1 BIJLAGE II BIJ HET KONINKLIJK BESLUIT VAN 25 MEI 2026 TOT WIJZIGING VAN TITEL 1 BETREFFENDE CHEMISCHE AGENTIA EN TITEL 2 BETREFFENDE KANKERVERWEKKENDE, MUTAGENE EN REPROTOXISCHE AGENTIA EN AGENTIA MET HORMOONONTREGELENDE EIGENSCHAPPEN VAN BOEK VI VAN DE CODEX OVER HET WELZIJN OP HET WERK
"BIJLAGE VI.1-2
Bindende biologische grenswaarden en maatregelen voor gezondheidstoezicht
1� Lood en de anorganische verbindingen daarvan
a) Biomonitoring omvat meting van het bloedloodgehalte (PbB) aan de hand van absorptiespectrometrie of een methode die gelijkwaardige resultaten oplevert.
Tot en met 31 december 2028 is de bindende biologische grenswaarde 30 �g Pb/100 ml bloed. (*)
Op regelmatige basis wordt gezondheidstoezicht uitgeoefend bij werknemers van wie het bloedloodgehalte de biologische grenswaarde van 30 �g Pb/100 ml bloed overschrijdt als gevolg van blootstelling v��r 9 april 2026, maar lager ligt dan 70 �g Pb/100 ml bloed. Indien bij die werknemers een dalende trend in de richting van de grenswaarde van 30 �g Pb/100 ml bloed wordt vastgesteld, kan hun toestemming worden verleend om hun werk dat gepaard gaat met blootstelling aan lood, voort te zetten.
Vanaf 1 januari 2029 is de bindende biologische grenswaarde 15 �g Pb/100 ml bloed. (*)
Op regelmatige basis wordt gezondheidstoezicht uitgeoefend bij werknemers van wie het bloedloodgehalte de biologische grenswaarde van 15 �g Pb/100 ml bloed overschrijdt als gevolg van blootstelling v��r 9 april 2026, maar lager ligt dan 30 �g Pb/100 ml bloed. Indien bij die werknemers een dalende trend in de richting van de grenswaarde van 15 �g Pb/100 ml bloed wordt vastgesteld, kan hun toestemming worden verleend om hun werk dat gepaard gaat met blootstelling aan lood, voort te zetten.
b) Gezondheidstoezicht wordt uitgeoefend in de volgende gevallen:
- wanneer de blootstelling aan loodconcentratie in de lucht groter is dan 0,015 mg/m3, berekend als een tijdgewogen gemiddelde over 40 uur per week;
- wanneer een bloedloodgehalte van meer dan 9 �g Pb/100 ml bloed wordt gemeten bij individuele werknemers;
- bij werkneemsters in de vruchtbare leeftijd.
(*) Er wordt aanbevolen dat het loodgehalte in het bloed bij werkneemsters in de vruchtbare leeftijd niet hoger is dan de biologische richtwaarde van 4,5 �g Pb/100ml bloed. Als het loodgehalte in het bloed bij deze werkneemsters hoger is dan deze biologische richtwaarde:
1� neemt de werkgever passende technische, organisatorische en hygi�nische maatregelen om ervoor te zorgen dat het loodgehalte in het bloed bij deze werkneemsters daalt en
2� kan de arbeidsarts voorstellen om de frequentie van het gezondheidstoezicht voor deze werkneemsters te verhogen, en
3� informeert de arbeidsarts de werkneemster hierover, en vraagt hij haar toestemming om deze informatie, met inbegrip van een toelichting over de mogelijke gevolgen, aan haar behandelend arts te bezorgen.]1
----------
(1)<KB 2026-05-25/09, art. 3, 034; Inwerkingtreding : 13-06-2026>
```

### wellbeing-at-work-code-2017 p-7163b0b86fb5754f16358435 (context by lk-3fe6fa9d-41d1-4871-98b5-92dc52d14673)

```text
Art. NVI.1-3. Bijlage
(Beeld niet opgenomen om technische redenen, zie B.St. van 02-06-2017, p. 61546)
```

### wellbeing-at-work-code-2017 p-50ea2a874770e9a07610d44a (cited by lk-943f9b75-a7fa-4831-a465-2c9797f136e6)

```text
Art. VI.3-24. De bepalingen van de artikelen VI.3-25 en VI.3-26 zijn uitsluitend van toepassing in de volgende gevallen :
1� wanneer de werknemers belast worden met de toegelaten werkzaamheden bedoeld in artikel VI.3-13, tweede lid, waarbij asbest behandeld wordt;
2� wanneer de werken tot sloop of verwijdering van asbest worden uitgevoerd in de omgeving van een plaats waar er werknemers werken van de werkgever in wiens inrichting de verwijderingswerken worden uitgevoerd.
```

### wellbeing-at-work-code-2017 p-dbd7061ed63736628af1fedc (cited by lk-943f9b75-a7fa-4831-a465-2c9797f136e6)

```text
Art. VI.3-25.[2 De preventieadviseur-arbeidsarts wijst na overleg met de preventieadviseur arbeidsveiligheid, en na akkoord van het Comit�, de werkposten aan waar de monsternemingen zullen plaatshebben en bepaalt er de duur van, rekening houdend met de door het laboratorium opgestelde monsternemingsstrategie.]2
De duur van de afzonderlijke monsternemingen wordt eveneens bepaald door rekening te houden met de optimale filterbelasting, vermeld onder punt [3 7.2 van de norm NBN ISO 14966:2021]3.
In geval er geen akkoord wordt bereikt binnen het Comit�, wordt dit voorgelegd aan de met het toezicht belaste ambtenaar die ambtshalve deze werkposten en de duur van deze monsternemingen bepaalt. Deze laatste kan te allen tijde bijkomende metingen opleggen.
[3 In afwijking van het tweede lid, mag de meting tot en met 20 december 2027 worden verricht volgens de norm NBN T96-102. In dat geval wordt de duur van de afzonderlijke monsternemingen eveneens bepaald door rekening te houden met de optimale filterbelasting, vermeld onder punt 4.4 van deze norm.]3
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2023-02-12/02, art. 8, 021; Inwerkingtreding : 09-03-2023>
(3)<KB 2025-12-19/29, art. 16, 033; Inwerkingtreding : 22-12-2025>
Art. VI_3-25.TOEKOMSTIG_RECHT.
[2 De preventieadviseur-arbeidsarts wijst na overleg met de preventieadviseur arbeidsveiligheid, en na akkoord van het Comit�, de werkposten aan waar de monsternemingen zullen plaatshebben en bepaalt er de duur van, rekening houdend met de door het laboratorium opgestelde monsternemingsstrategie.]2
De duur van de afzonderlijke monsternemingen wordt eveneens bepaald door rekening te houden met de optimale filterbelasting, vermeld onder punt [3 7.2 van de norm NBN ISO 14966:2021]3.
In geval er geen akkoord wordt bereikt binnen het Comit�, wordt dit voorgelegd aan de met het toezicht belaste ambtenaar die ambtshalve deze werkposten en de duur van deze monsternemingen bepaalt. Deze laatste kan te allen tijde bijkomende metingen opleggen.
[3 [4 ...]4]3
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2023-02-12/02, art. 8, 021; Inwerkingtreding : 09-03-2023>
(3)<KB 2025-12-19/29, art. 16, 033; Inwerkingtreding : 22-12-2025>
(4)<KB 2025-12-19/29, art. 62, 033; Inwerkingtreding : 21-12-2027>
```

### wellbeing-at-work-code-2017 p-bd4825aaf65539e0a5f36c5b (context by lk-943f9b75-a7fa-4831-a465-2c9797f136e6)

```text
Art. VI.3-26. � 1. Het asbestgehalte in de lucht wordt ten minste maandelijks gemeten en telkens wanneer zich een technische wijziging voordoet.
Deze meetfrequentie kan verminderd worden tot ��nmaal om de drie maanden wanneer beide volgende voorwaarden vervuld zijn :
1� de situatie op de arbeidsplaats zich niet wezenlijk wijzigt;
2� de resultaten van de twee vorige metingen niet hoger liggen dan de helft van de grenswaarde voor asbestvezels.
� 2. Wanneer groepen werknemers op dezelfde plaats identieke of gelijkaardige taken uitvoeren en hun gezondheid derhalve aan hetzelfde risico wordt blootgesteld, mag de monsterneming groepsgewijze worden verricht en mogen de resultaten van individuele monsternemingen derhalve worden ge�xtrapoleerd naar de individuen van die groep.
HOOFDSTUK VII. - Algemene maatregelen bij blootstelling aan asbest
Afdeling 1. - Melding
```

### wellbeing-at-work-code-2017 p-b009bea09946cc889b51204b (context by lk-943f9b75-a7fa-4831-a465-2c9797f136e6)

```text
Art. VI.3-23. De werkgever treft eveneens passende maatregelen opdat, indien de resultaten de grenswaarde overschrijden, de betrokken werknemers en het Comit� hiervan onmiddellijk op de hoogte worden gesteld alsook van de oorzaak van de overschrijding en de getroffen maatregelen.
```

### wellbeing-at-work-code-2017 p-c900bfec86466fd81b3f7f47 (context by lk-943f9b75-a7fa-4831-a465-2c9797f136e6)

```text
Art. VI.3-11.� 1. De werkgever die uit de inventaris opmaakt dat er asbest aanwezig is in zijn onderneming, stelt een beheersprogramma op.
Dit programma heeft tot doel de blootstelling aan asbest van de werknemers, die al dan niet behoren tot het personeel van de onderneming, zo laag mogelijk te houden.
Dit programma wordt regelmatig bijgewerkt.
� 2. Het beheersprogramma omvat :
1� een regelmatige beoordeling, minstens eenmaal per jaar, door middel van visuele inspectie van de toestand van het asbest en het asbesthoudend materiaal;
2� de toe te passen preventiemaatregelen;
3� de maatregelen die genomen worden met een overeenkomstige werkplanning wanneer blijkt dat het asbest en het asbesthoudend materiaal in slechte staat verkeert of zich bevindt op plaatsen waar het beroerd of beschadigd kan worden.
[1 Prioriteit wordt toegekend aan de verwijdering van asbesthoudend materiaal. Andere maatregelen, die kunnen inhouden dat het asbesthoudend materiaal wordt gefixeerd, ingekapseld, onderhouden of hersteld, zijn tijdelijk toegelaten indien de risicoanalyse bedoeld in artikel VI.3-15 aantoont dat deze een betere bescherming bieden in afwachting van verwijdering, en indien de verwijdering achteraf niet wordt bemoeilijkt door de toepassing van deze maatregelen.]1
----------
(1)<KB 2025-12-19/29, art. 10, 033; Inwerkingtreding : 22-12-2025>
Art.VI.3-12 .Na advies van de preventieadviseur arbeidsveiligheid en de [1 preventieadviseur-arbeidsarts]1 wordt het beheersprogramma aangepast aan de evolutie van de toestand en wordt het voor advies voorgelegd aan het Comit�.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK IV. - Verbodsbepalingen
```

### wellbeing-at-work-code-2017 p-f7374c7f111037c04ec86788 (cited by lk-943f9b75-a7fa-4831-a465-2c9797f136e6)

```text
Art. VI.3-13. Onder voorbehoud van de toepassing van de bepalingen van bijlage XVII van Verordening (EG) nr. 1907/2006 en van het koninklijk besluit van 23 oktober 2001 zijn de activiteiten die de werknemers aan asbestvezels blootstellen bij de winning van asbest, de vervaardiging en de verwerking van asbestproducten, dan wel de vervaardiging en de verwerking van producten die doelbewust toegevoegde asbest bevatten, verboden.
In afwijking van het eerste lid zijn het behandelen en storten van materialen die afkomstig zijn van sloop- en asbestverwijderingswerken toegelaten.
```

### wellbeing-at-work-code-2017 p-a951546ba7c47a5e220f9a98 (context by lk-943f9b75-a7fa-4831-a465-2c9797f136e6)

```text
Art. VI.3-14.Het gebruik van mechanische werktuigen met grote snelheid, hogewaterdrukreinigers, luchtcompressoren, schuurschijven, en slijpmachines voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal of bekleed met asbesthoudend materiaal, of voor het verwijderen van asbest, is verboden.
Het gebruik van droge straalmiddelen voor dezelfde werkzaamheden is eveneens verboden.
[1 In afwijking van het eerste en tweede lid mogen werktuigen die bij gebruik fijne deeltjes vormen uitsluitend gebruikt worden voor de verwijdering van asbesthoudende toepassingen zoals bedoeld in hoofdstuk X, afdeling 5 van deze titel indien de volgende voorwaarden vervuld zijn:
1� het werktuig is uitgerust met ge�ntegreerde afzuiging met absoluutfilter, aangebracht door de fabrikant, die de verspreiding van vezels maximaal beperkt;
2� de gebruiksaanwijzing van de fabrikant wordt gevolgd;
3� uit de risicoanalyse blijkt dat het gebruik van dit gereedschap een betere bescherming van de werknemers garandeert dan elk ander werktuig;
4� de afwijking en de omstandige motivering ervan zijn opgenomen in de melding bedoeld in art. VI.3-27.]1
----------
(1)<KB 2025-12-19/29, art. 11, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK V. - Risicoanalyse
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-0cc1987e56eea22086438cbd (context by lk-943f9b75-a7fa-4831-a465-2c9797f136e6)

```text
Art. 63. In de bijlage VI.3-4 van dezelfde codex, vervangen bij dit besluit, wordt de zin "Voor metingen uitgevoerd volgens de norm NBN T96-102 bedraagt de minimum monsternemingsduur vier uur en het minimaal aangezogen volume 0,48 kubieke meter." telkens opgeheven met ingang van 21 december 2027.
HOOFDSTUK VI. - Inwerkingtreding
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-045c78685d1a0fd3205db4b9 (cited by lk-943f9b75-a7fa-4831-a465-2c9797f136e6)

```text
Art. 64. Dit besluit treedt in werking op 22 december 2025.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-1c0597f8381199cfb901d061 (context by lk-943f9b75-a7fa-4831-a465-2c9797f136e6)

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

### asbestos-codex-amendment-royal-decree-2025-12-19 p-521d555cba5c97866f08f22b (context by lk-943f9b75-a7fa-4831-a465-2c9797f136e6)

```text
Art. 61. In artikel VI.3-19 van dezelfde codex, vervangen door dit besluit, wordt het vierde lid opgeheven met ingang van 21 december 2027.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-76091c9e4c311b278c5bd5b0 (cited by lk-943f9b75-a7fa-4831-a465-2c9797f136e6)

```text
Art. 62. In artikel VI.3-25 van dezelfde codex, wordt het vierde lid, ingevoegd bij dit besluit, opgeheven met ingang van 21 december 2027.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-e88be04237c25be99914dc4b (context by lk-943f9b75-a7fa-4831-a465-2c9797f136e6)

```text
Art. 15. In artikel VI.3-20, tweede lid, van dezelfde codex wordt het woord "ploeg" vervangen door het woord "ploegdienst".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-c033d484843fbeb0de0a350c (cited by lk-943f9b75-a7fa-4831-a465-2c9797f136e6)

```text
Art. 16. In artikel VI.3-25 van dezelfde codex worden de volgende wijzigingen aangebracht:
1° in het tweede lid worden de woorden "4.4 van de norm NBN T96-102" vervangen door de woorden "7.2 van de norm NBN ISO 14966:2021";
2° het artikel wordt aangevuld met een lid, luidende:
"In afwijking van het tweede lid, mag de meting tot en met 20 december 2027 worden verricht volgens de norm NBN T96-102. In dat geval wordt de duur van de afzonderlijke monsternemingen eveneens bepaald door rekening te houden met de optimale filterbelasting, vermeld onder punt 4.4 van deze norm.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-9a723a8595af7de13e4cb034 (context by lk-943f9b75-a7fa-4831-a465-2c9797f136e6)

```text
Art. 17. Artikel VI.3-27 van dezelfde codex wordt vervangen als volgt:
"Art. VI.3-27.- § 1. De werkgever die werkzaamheden uitvoert waarbij werknemers worden blootgesteld aan asbest, doet voor de aanvang van deze werkzaamheden een melding aan de plaatselijke directie TWW en aan zijn preventieadviseur-arbeidsarts.
Telkens wanneer een verandering in de arbeidsomstandigheden kan leiden tot een aanzienlijke toename van de blootstelling aan asbest, wordt een nieuwe melding gedaan.
§ 2. Voor werken omschreven in hoofdstuk X, wordt, onder voorbehoud van de bepalingen van artikel 45 van het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, deze melding uiterlijk vijftien kalenderdagen voor de geplande aanvang van de werkzaamheden gedaan.
Wanneer de aanvangsdatum en/of de duur van de werkzaamheden wegens onvoorziene omstandigheden veranderen na de initiële melding, wordt deze wijziging zo snel mogelijk aan de plaatselijke directie TWW gemeld en gemotiveerd.
In geval van hoogdringende werken kan in afwijking van het eerste lid een spoedmelding aan de plaatselijke directie TWW gedaan worden. Er is een schriftelijk akkoord van deze directie nodig om de werken met spoed uit te voeren.
§ 3. Voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten volstaat een jaarlijkse melding. In deze gevallen houdt de werkgever een detailoverzicht bij dat ter beschikking wordt gehouden van de met het toezicht belaste ambtenaar.
§ 4. Voor de meldingen bedoeld in § 1, § 2, eerste lid en § 3 wordt het formulier gebruikt dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.".
```

### withholding-scales-annex-iii-income-2026 p-1efa27f5553709151be543d1 (cited by lk-be3ba36f-dcb8-43ab-b2a8-a08c344dcea6)

```text
bedrijfsvoorheffing onderworpen:
79.1. Wettelijke en extra-wettelijke uitkeringen van alle aard, inschakelingsvergoedingen
inbegrepen, verkregen als volledig of gedeeltelijk herstel van een tijdelijke derving van
beroepsinkomsten ten gevolge van volledige of gedeeltelijke werkloosheid en niet vermeld in de
afdelingen 2 en 3, zijn aan de bedrijfsvoorheffing onderworpen tegen het tarief van 10,09 pct.
(zonder vermindering).
79.2. Afwijkingen
79.2.1. In afwijking van nr. 79.1 moet geen bedrijfsvoorheffing worden ingehouden op de
wettelijke werkloosheids- of inschakelingsuitkeringen van volledig werkloze werknemers die
generlei inkomen uit beroepswerkzaamheid verkrijgen en die in de zin van de reglementering
inzake werkloosheid de hoedanigheid hebben:
- ofwel van samenwonende met recht op een toeslag voor het verlies van een enig inkomen;
- ofwel van samenwonende die noch recht heeft op een toeslag voor het verlies van een enig
inkomen noch op een aanpassingstoeslag, en, indien de werknemer samenwoont met een
echtgenoot, op voorwaarde dat de beroepsinkomsten van die echtgenoot uitsluitend uit
vervangingsinkomsten bestaan;
- ofwel van samenwonende die slechts over werkloosheidsuitkeringen beschikt, bestaande uit
het al of niet verhoogde wettelijk forfait ;
- ofwel van alleenwonende;
- ofwel van werknemer die recht heeft op een inschakelingsuitkering;
```

### withholding-scales-annex-iii-income-2026 p-52df1ab2bf9c1103f723d2b2 (cited by lk-be3ba36f-dcb8-43ab-b2a8-a08c344dcea6)

```text
- ofwel van werknemer die een vrijstelling geniet wegens sociale en familiale redenen.
79.2.2. In afwijking van nr. 79.1 zijn de wettelijke en extra-wettelijke uitkeringen die worden
betaald of toegekend aan tijdelijk werklozen zoals bedoeld in artikel 27, 2°, van het koninklijk
besluit van 25 november 1991 houdende de werkloosheidsreglementering, aan de
bedrijfsvoorheffing onderworpen tegen het tarief van 26,75 pct. (zonder vermindering).
Afdeling 2. Werkloosheidsuitkeringen met bedrijfstoeslag
80. De bedrijfsvoorheffing op de wettelijke werkloosheidsuitkeringen met bedrijfstoeslag wordt
vastgesteld als volgt:
80.1. de bedrijfsvoorheffing wordt volgens de regels van deel 5, hoofdstukken 1 tot 5 berekend
op het totaalbedrag van de vergoedingen;
80.2. van de aldus berekende bedrijfsvoorheffing mag vervolgens de vermindering voor
groepsverzekering en voor extra-wettelijke verzekering tegen ouderdom of vroegtijdige dood
vermeld in nr. 44 worden afgetrokken.
81. In afwijking van nr. 80 worden de aanvullende vergoedingen bovenop
werkloosheidsuitkeringen met bedrijfstoeslag buiten het stelsel van werkloosheidsuitkeringen
met bedrijfstoeslag aan de bedrijfsvoorheffing onderworpen naar het volgende onderscheid.
81.1. De gewezen werknemer heeft de leeftijd van 50 jaar bereikt:
81.1.1. De aanvullende vergoedingen bovenop werkloosheidsuitkeringen met bedrijfstoeslag die
de voormelde werknemer heeft verkregen tijdens een periode van inactiviteit, van
werkhervatting bij een andere werkgever of van werkhervatting als zelfstandige zijn aan de
```

### withholding-scales-annex-iii-income-2026 p-b68efd8af8138d362ec94bfa (context by lk-be3ba36f-dcb8-43ab-b2a8-a08c344dcea6)

```text
bedrijfsvoorheffing onderworpen naar het volgende onderscheid:
a) de verplichting van de gewezen werkgever tot doorbetaling van die vergoedingen na
werkhervatting is opgenomen in een collectieve arbeidsovereenkomst of in een individuele
overeenkomst die voorziet in de uitbetaling van de aanvullende vergoeding: bedrijfsvoorheffing
van 10,09 pct. (zonder vermindering);
b) de verplichting van de gewezen werkgever tot doorbetaling van die vergoedingen na
werkhervatting is niet opgenomen in een collectieve arbeidsovereenkomst of in een individuele
overeenkomst die voorziet in de uitbetaling van de aanvullende vergoeding: bedrijfsvoorheffing
van 26,75 pct. (zonder vermindering).
81.2. De gewezen werknemer heeft de leeftijd van 50 jaar niet bereikt:
81.2.1. De aanvullende vergoedingen bovenop werkloosheidsuitkeringen met bedrijfstoeslag die
de voormelde werknemer heeft verkregen tijdens een periode van inactiviteit, van
werkhervatting bij een andere werkgever of van werkhervatting als zelfstandige zijn aan de
bedrijfsvoorheffing onderworpen volgens nr. 78.1.2.
Afdeling 3. Pseudo-werkloosheidsuitkeringen met bedrijfstoeslag
82. In afwijking van afdeling 2 worden de pseudo-werkloosheidsuitkeringen met bedrijfstoeslag
bovenop werkloosheidsuitkeringen aan de bedrijfsvoorheffing onderworpen naar het volgende
onderscheid.
82.1. Wanneer de gewezen werknemer de leeftijd van 50 jaar heeft bereikt en de desbetreffende
overeenkomst geen sectorale collectieve arbeidsovereenkomst is die is afgesloten vóór 30
```

### withholding-scales-annex-iii-income-2026 p-acd7295a00bfe19b00094817 (context by lk-be3ba36f-dcb8-43ab-b2a8-a08c344dcea6)

```text
b) halftijds tijdskrediet of halftijdse loopbaanonderbreking dat ingaat vanaf 1 januari 2009 voor
de belastingplichtigen die 50 jaar of ouder dan 50 jaar zijn. Deze verhoging geldt niet voor de
werknemers die alleen wonen of die uitsluitend samenwonen met één of meer kinderen die zij
ten laste hebben en voor de belastingplichtigen die genieten van een thematisch verlof
(ouderschapsverlof, medische bijstand, palliatief verlof).
2° tot 30 pct. in geval van halftijds tijdskrediet of halftijdse loopbaanonderbreking dat ingaat
vanaf 1 januari 2009 voor de belastingplichtigen van minder dan 50 jaar. Deze verhoging geldt
niet voor de werknemers die alleen wonen of die uitsluitend samenwonen met één of meer
kinderen die zij ten laste hebben en voor de belastingplichtigen die genieten van een thematisch
verlof (ouderschapsverlof, medische bijstand, palliatief verlof).
78.4.3. Wettelijke premies toegekend aan de personeelsleden van overheidsdiensten ter
gelegenheid van het halftijds werken vanaf 50 of 55 jaar of de vierdagenweek, zijn aan de
bedrijfsvoorheffing onderworpen tegen het tarief van 17,15 pct. (zonder vermindering).
78.5. Afwijking inzake het overbruggingskrediet
In afwijking van nr. 78.2 is geen bedrijfsvoorheffing verschuldigd op de ﬁnanciële uitkering
bedoeld in artikel 3, 1°, van de wet van 22 december 2016 houdende invoering van een
overbruggingsrecht ten gunste van zelfstandigen.
HOOFDSTUK 2. WERKLOOSHEIDSUITKERINGEN
Afdeling 1. Werkloosheidsuitkeringen zonder bedrijfstoeslag
79. De wettelijke werkloosheidsuitkeringen zonder bedrijfstoeslag worden als volgt aan de
```

### withholding-scales-annex-iii-income-2026 p-020b15d50a6e5b8424336348 (cited by lk-be3ba36f-dcb8-43ab-b2a8-a08c344dcea6)

```text
Schalen en regels die van toepassing zijn om de bedrijfsvoorheffing vast te stellen bij de
bron verschuldigd op inkomsten betaald of toegekend vanaf 01.01.2026 (KB 11.12.2025 -
B.S. 29.12.2025; Numac: 2025009487; bekrachtigd door art. 28, 2°, W 23.09.2026 - B.S.
07.10.2026; Numac : 2026007237)
(art. 88, KB/WIB 92)
Bijlage III, nummer 45.2, 78.3.2, 139 en 144.1, heeft uitwerking met ingang van 01.01.2026 (art.
2, 5 en 6, 2° en 7, tweede lid, KB 24.07.2026 - B.S. 30.07.2026; Numac: 2026005690)
Bijlage III, nummer 45.3, heeft uitwerking met ingang van 01.04.2026 (art. 3 en 7, derde lid, KB
24.07.2026 - B.S. 30.07.2026; Numac: 2026005690)
Bijlage III, nummer 46.2.2, 139 en 144.1, treedt in werking op 01.08.2026 (art. 4, 6, 1°, en 7,
vierde lid, KB 24.07.2026 - B.S. 30.07.2026; Numac: 2026005690)
Bijlage III, nummer 4.2, 5de streepje, en 4.2, 6de streepje en 4.2, 7de streepje (toevoeging), en
32, en 34.1.1, en 34.2, en 38 (tabel), en 39 (tabel), en 40 (tabel), en 41 (tabel) en 54, is van
toepassing op de vanaf 1.11.2026 betaalde of toegekende inkomsten (art. 1, 2, 3, 4, 5, 6, 7, 8, 9
en 10, eerste lid, KB 27.09.2026 - B.S. 02.10.2026; Numac: 2026007167)
[In afwijking van art. 10, eerste lid, KB. 27.09.2026 - B.S. 02.10.2026; numac: 2026007167; zijn de
wijzigingen vervat in dit besluit niet van toepassing wanneer de bedrijfsvoorheffing wordt
berekend overeenkomstig de regels vastgelegd in nummer 80 of Deel 5 van de toepassingsregels
van de bijlage III van het KW/WIB 92.(art. 10, tweede lid, KB 27.09.2026 - B.S. 02.10.2026;
numac: 2026007167)]
```

### withholding-scales-annex-iii-income-2026 p-6e6beacfc559ea998f002bc2 (context by lk-be3ba36f-dcb8-43ab-b2a8-a08c344dcea6)

```text
Originele versie PDF
Gecoördineerde versie PDF
BIJLAGE III VAN HET KONINKLIJK BESLUIT TOT UITVOERING VAN HET WETBOEK VAN DE
INKOMSTENBELASTINGEN 1992
Toepassingsregels en berekeningswijze voor de vaststelling van het bedrag van de
bedrijfsvoorheffing verschuldigd bij de bron op inkomsten betaald of toegekend vanaf 1
januari 2026
(Koninklijk besluit tot uitvoering WIB 92, artikel 88)
DEEL 1. ALGEMENE BEPALINGEN
HOOFDSTUK 1. VOORAFGAANDE BEGRIPPEN
1. Voor de toepassing van de bedrijfsvoorheffing hebben de volgende termen de betekenis die is
bepaald in dit hoofdstuk.
Afdeling 1. Gehuwden en echtgenoten – wettelijk samenwonenden
2. De wettelijk samenwonenden worden gelijkgesteld met gehuwden, en een wettelijk
samenwonende wordt gelijkgesteld met een echtgenoot.
Afdeling 2. Personen met een handicap
3. Volgende personen worden als personen met een handicap aangemerkt:
3.1. Kind met een handicap
Onder " kind met een handicap" wordt verstaan :
a) het kind dat tot ten minste 66 pct. is getroffen door ontoereikende of verminderde lichamelijke
```

### rva-temporary-unemployment-wage-ceiling-t66 p-d60f385d22f36b6336f777f6 (context by lk-be3ba36f-dcb8-43ab-b2a8-a08c344dcea6)

```text
S = nombre d'heures de travail par semaine effectuées par un travailleur occupé à temps plein dans la même fonction et dans la même entreprise.
```

### rva-temporary-unemployment-wage-ceiling-t66 p-0ecf16a498c0cdbb2d4e503f (cited by lk-be3ba36f-dcb8-43ab-b2a8-a08c344dcea6)

```text
Un précompte professionnel est-il retenu sur les allocations de chômage ?
Un précompte professionnel de 26,75 % est retenu sur toutes les allocations de chômage temporaire.
L'ONEM
À propos de l'ONEM
L'ONEM et la société
Partenaires
Marchés publics
Espace presse
International
Glossaire
Lanceurs d'alerte
Accès Rapides
Réforme de la réglementation du chômage
BreakAtWork
ONEMTech
Services en ligne
Statistiques interactives
Rapport annuel ONEM
Attention au phishing!
FFE
```

### rva-temporary-unemployment-wage-ceiling-t66 p-e0cfbfd67ce416776a982434 (context by lk-be3ba36f-dcb8-43ab-b2a8-a08c344dcea6)

```text
Le Fonds a été institué auprès de l'ONEM qui met à sa disposition les services, le personnel, l'équipement et les installations.
Accéder au site web du FFE
Conditions de réutilisation
Déclaration d'accessibilité
Politique d’utilisation des cookies
Déclaration de confidentialité
© 2026 ONEM
```

