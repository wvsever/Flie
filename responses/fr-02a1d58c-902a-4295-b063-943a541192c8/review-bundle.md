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
  "seconds": 12.4,
  "detail": "run by the remote factory executor at 54ec4f76bd2dd6265e261789ab017a162fe5c0b9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 54ec4f76bd2dd6265e261789ab017a162fe5c0b9"
 }
]
```

## lk-5e0cc674-6598-444e-849a-e37d8093a8d4

- inputSha256: `6a9a2690dabf094b3c2da56a1e8486b85de403aeb2d7178c15aedb635672b093`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-692737ce463eba701069fc8a (cited), welfare-act-1996/p-12e548b4d097c35210f843b0 (cited), welfare-act-1996/p-0dc46fa3b4f003fef2802e07 (context), welfare-act-1996/p-6df9a80ffa65e9559281e9fc (context), welfare-act-1996/p-d0c2fe3c6d800b124d3f9be8 (cited), welfare-act-1996/p-779f193527c02b276dc2b602 (cited), welfare-act-1996/p-fd27312152f83e440c7424aa (context), welfare-act-1996/p-09168745a720e46dc0295782 (cited), welfare-act-1996/p-8c1d31203c99b5f9b2d28e56 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e0cc674-6598-444e-849a-e37d8093a8d4","kind":"exception","title":"A contractor or subcontractor may agree with the host employer that the host ensures, in the contractor's name and for its account, compliance with the well-being measures specific to the establishment (Welfare Act art. 11, derogating from arts. 9 § 2, 2°, b) and 10 § 2)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-12e548b4d097c35210f843b0","quote":"kan een aannemer of, in voorkomend geval, een onderaannemer met de werkgever in wiens inrichting hij werkzaamheden komt uitvoeren overeenkomen"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-d0c2fe3c6d800b124d3f9be8","quote":"een werkgever of zelfstandige van buitenaf die in de inrichting van een werkgever, voor diens rekening of met diens toestemming, werkzaamheden verricht conform een met deze laatste werkgever gesloten overeenkomst;"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-12e548b4d097c35210f843b0","quote":"dat deze laatste in naam en voor rekening van de aannemer of onderaannemer zorgt voor de naleving van de maatregelen inzake het welzijn van de werknemers bij de uitvoering van hun werk eigen aan de inrichting."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-12e548b4d097c35210f843b0","quote":"In afwijking van de artikelen 9"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-779f193527c02b276dc2b602","quote":"kan de werkgever in wiens inrichting de werkzaamheden worden uitgevoerd, zelf de nodige maatregelen treffen, in de bij de overeenkomst bepaalde gevallen, op kosten van de aannemer;"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-692737ce463eba701069fc8a","quote":"hebben ten aanzien van hun onderaannemers dezelfde verplichtingen als de werkgever in toepassing van artikel 9"},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-09168745a720e46dc0295782","quote":"De bepalingen van hoofdstuk IV, Afdeling 1, zijn niet van toepassing op de tijdelijke of mobiele bouwplaatsen als bedoeld in hoofdstuk V."},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-12e548b4d097c35210f843b0","quote":"<W 2007-06-03/81, art. 88, 017; Inwerkingtreding : 02-08-2007>"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-12e548b4d097c35210f843b0","quote":"<W 2007-06-03/81, art. 88, 017; Inwerkingtreding : 02-08-2007>"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-09168745a720e46dc0295782","quote":"<W 2003-02-25/35, art. 3, 008; Inwerkingtreding : 24-03-2003>"}],"actor":{"text":"A contractor or subcontractor (an outside employer or self-employed person working in an employer's establishment under a contract) and the employer in whose establishment it works.","evidenceIds":["e1","e2"]},"action":{"text":"May agree that the host employer, in the contractor's or subcontractor's name and for its account, ensures compliance with the well-being measures specific to the establishment.","evidenceIds":["e3"]},"conditions":[{"text":"It derogates from the default contract clause by which the host may itself take the necessary measures at the contractor's cost when the contractor fails, and from the equivalent duty of contractors towards their subcontractors.","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"Not applicable on temporary or mobile construction sites, where chapter IV section 1 does not apply (art. 13).","evidenceIds":["e7"]}],"timing":[{"text":"Wording of the Act of 3 June 2007, in force 2 August 2007.","evidenceIds":["e8"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Arts. 8 to 10 were read only as context for this derogation; their own duties (host information, reception, exclusion of non-compliant contractors, contract clauses) are not proposed here.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-08-02","evidenceIds":["e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 11, Art. 8, Art. 9, Art. 10, Art. 13. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-99800aae-214b-49a0-a41b-dca22df40ab8

- inputSha256: `ad167b8c9845e76706273c749274142c62886d7d789d1d46821398544bfe3b94`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-fd27312152f83e440c7424aa (context), welfare-act-1996/p-09168745a720e46dc0295782 (cited), welfare-act-1996/p-8c1d31203c99b5f9b2d28e56 (context), welfare-act-1996/p-d3b004e1ab151490adc1c667 (context), welfare-act-1996/p-6df9a80ffa65e9559281e9fc (cited), welfare-act-1996/p-d0c2fe3c6d800b124d3f9be8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-99800aae-214b-49a0-a41b-dca22df40ab8","kind":"exception","title":"On temporary or mobile construction sites the outside-firm rules of Welfare Act chapter IV section 1 (arts. 8-12) and the general co-activity rule of chapter III (art. 7) give way to chapter V on temporary or mobile sites (Welfare Act arts. 13 and 7 § 4)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-09168745a720e46dc0295782","quote":"De bepalingen van hoofdstuk IV, Afdeling 1, zijn niet van toepassing op de tijdelijke of mobiele bouwplaatsen als bedoeld in hoofdstuk V."},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-6df9a80ffa65e9559281e9fc","quote":"De bepalingen van dit hoofdstuk zijn niet van toepassing wanneer de bepalingen van hoofdstuk IV of V van toepassing zijn."},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-09168745a720e46dc0295782","quote":"<W 2003-02-25/35, art. 3, 008; Inwerkingtreding : 24-03-2003>"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-6df9a80ffa65e9559281e9fc","quote":"<W 2007-06-03/81, art. 87, 017; Inwerkingtreding : 02-08-2007>"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-09168745a720e46dc0295782","quote":"<W 2003-02-25/35, art. 3, 008; Inwerkingtreding : 24-03-2003>"}],"actor":{"text":"Employers, contractors and subcontractors working on a temporary or mobile construction site within the meaning of chapter V.","evidenceIds":["e1"]},"action":{"text":"Apply the chapter V regime (principal, project management, safety coordinators, safety and health plan, contractor cooperation) rather than the host-employer and contractor duties of arts. 8 to 12 or the co-activity duties of art. 7.","evidenceIds":["e1","e2"]},"timing":[{"text":"Art. 13 was replaced by the Act of 25 February 2003, in force 24 March 2003.","evidenceIds":["e3"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Chapter IV section 2 (agency workers at users) is not excluded by art. 13. Work by a construction company inside a client's establishment that is not a temporary or mobile site (for example maintenance in a factory) falls under arts. 8 to 12; where the boundary lies depends on the definition of temporary or mobile site in art. 3 and the royal decree of 25 January 2001, not read here.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-08-02","evidenceIds":["e4","e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 13. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-37e7596d-6d0d-4fb4-aac2-5022abbda39f

- inputSha256: `6a8eef6bda0892d2454282cf5cf9686a95875bb40da52c301793b0f2bc3dcee6`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-9092dcd55457169855a664aa (context), welfare-act-1996/p-5c984489b05c2b8df2b5ed20 (cited), welfare-act-1996/p-3ab1e924d89b64a881e5081a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37e7596d-6d0d-4fb4-aac2-5022abbda39f","kind":"obligation","title":"Every worker must take care, according to training and the employer's instructions, of his own and others' safety and health: use machines and PPE correctly, not disable safety devices, immediately report serious and immediate danger and defects in protection, assist the employer and prevention service, and refrain from violence and harassment (Welfare Act art. 6)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-5c984489b05c2b8df2b5ed20","quote":"naar zijn beste vermogen zorg dragen voor zijn eigen veiligheid en gezondheid en deze van de andere betrokken personen."},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-5c984489b05c2b8df2b5ed20","quote":"op de juiste wijze gebruik maken van de persoonlijke beschermingsmiddelen die hun ter beschikking zijn gesteld en die na gebruik weer opbergen;"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-5c984489b05c2b8df2b5ed20","quote":"de specifieke veiligheidsvoorzieningen van met name machines, toestellen, gereedschappen, installaties en gebouwen niet willekeurig uitschakelen, veranderen of verplaatsen"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-5c984489b05c2b8df2b5ed20","quote":"de werkgever en de interne dienst voor preventie en bescherming op het werk onmiddellijk op de hoogte brengen van iedere werksituatie waarvan zij redelijkerwijs kunnen vermoeden dat deze een ernstig en onmiddellijk gevaar voor de veiligheid en de gezondheid met zich brengt, alsmede van elk vastgesteld gebrek in de beschermingssystemen;"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-5c984489b05c2b8df2b5ed20","quote":"zich onthouden van iedere daad van geweld, pesterijen of ongewenst seksueel gedrag op het werk"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-5c984489b05c2b8df2b5ed20","quote":"overeenkomstig zijn opleiding en de door de werkgever gegeven instructies"},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-5c984489b05c2b8df2b5ed20","quote":"De Koning kan de verplichtingen van de werknemers nader bepalen en verder uitwerken"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-5c984489b05c2b8df2b5ed20","quote":"<W 2002-06-11/31, art. 4, 006; Inwerkingtreding : 01-07-2002>"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-5c984489b05c2b8df2b5ed20","quote":"<W 2014-02-28/21, art. 3, 029; Inwerkingtreding : 01-09-2014>"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-5c984489b05c2b8df2b5ed20","quote":"op de juiste wijze gebruik maken van machines, toestellen, gereedschappen, gevaarlijke stoffen, vervoermiddelen en andere middelen;"},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-5c984489b05c2b8df2b5ed20","quote":"bijstand verlenen aan de werkgever en de interne dienst voor preventie en bescherming op het werk, zolang dat nodig is om hen in staat te stellen alle taken uit te voeren of aan alle verplichtingen te voldoen"},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-5c984489b05c2b8df2b5ed20","quote":"op positieve wijze bijdragen tot het preventiebeleid dat wordt tot stand gebracht in het kader van de bescherming van de werknemers tegen geweld, pesterijen en ongewenst seksueel gedrag op het werk"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-5c984489b05c2b8df2b5ed20","quote":"zich onthouden van elk wederrechtelijk gebruik"},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-5c984489b05c2b8df2b5ed20","quote":"<W 2014-02-28/21, art. 3, 029; Inwerkingtreding : 01-09-2014>"}],"actor":{"text":"Every worker (werknemer) at the workplace.","evidenceIds":["e1"]},"action":{"text":"Use machines, tools, dangerous substances and means of transport correctly; use the personal protective equipment provided and store it after use; not arbitrarily disable, change or move safety devices; immediately inform the employer and the internal prevention service of any work situation reasonably believed to present a serious and immediate danger and of any defect found in protection systems; assist the employer and the internal service as long as needed; contribute positively to the prevention policy on violence, harassment and unwanted sexual behaviour and refrain from such acts and from misuse of the procedures.","evidenceIds":["e2","e3","e4","e5","e10","e11","e12","e13"]},"conditions":[{"text":"The duties apply in line with the worker's training and the instructions given by the employer; the King may specify them further for specific risk situations.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Point 7° (violence and harassment) was inserted by the Act of 11 June 2002 from 1 July 2002 and amended by the Act of 28 February 2014 from 1 September 2014.","evidenceIds":["e8","e9"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Relevance to Flie: a hazard or defect report from a worker's phone could support the 4° duty, but under AGENTS.md such a feature stays off by default on worker screens and a report through Flie would not by itself show that the employer and the internal service were informed.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-09-01","evidenceIds":["e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 6. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-73313a0c-13d8-46cb-ac3e-7db3486c5590

- inputSha256: `823f77718b74166a54ec65d2143f175f3e4e1ffb41fc0e06cf51ae8876daa038`
- dependencyDigests: `{}`
- passages: fps-asbestos-faq/p-b8eb4932f08e16edabcc571c (context), fps-asbestos-faq/p-ce2aa2877a995d2315826527 (cited), fps-asbestos-faq/p-b14af07954ba181225daf47c (context), welfare-act-1996/p-5c984489b05c2b8df2b5ed20 (context), welfare-act-1996/p-3ab1e924d89b64a881e5081a (cited), welfare-act-1996/p-d3b004e1ab151490adc1c667 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-b12e968de7823b910b833661 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-e64752d0d4feb172021e1518 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-a43792f916423326cfcca3d4 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-c06938d32ff8b3cbfe6790e3 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-f16021452b9061c6423efdf5 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-8bd8a4a0eb6c2ae3d6b1a350 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-73313a0c-13d8-46cb-ac3e-7db3486c5590","kind":"reference","title":"Asbestos FAQ (guidance, not law) on cooperation and subcontracting between asbestos removers, read with the binding rules it explains: the FAQ says removers may form a temporary partnership (tijdelijke maatschap) if each is approved or listed for simple handlings, that zones and tasks of each firm on one site must be delimited and each approved firm must deploy its own site manager, and that a demolition firm listed only for simple handlings cannot subcontract hermetic-zone removal it has contracted to an approved remover; the binding texts are Welfare Act art. 6bis (an employer must call on an approved undertaking for demolition or removal work in its undertaking where significant quantities of asbestos may be released) and the approval and listing conditions of Codex arts. VI.4-4, 9° and 11°, and VI.4-21, 7° and 9°, as amended by the royal decree of 19 December 2025 (in force 22 December 2025); VI.4-21, 9° lets a listed or approved undertaking use listed or approved subcontractors, which may diverge from the FAQ's answer","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"fps-asbestos-faq","passageId":"p-ce2aa2877a995d2315826527","quote":"Ja: Maar alle ondernemingen die asbestverwijdering doen moeten wel erkend zijn of op de lijst eenvoudige handelingen staan."},{"id":"e2","sourceId":"fps-asbestos-faq","passageId":"p-ce2aa2877a995d2315826527","quote":"moeten de zones en taken van elke onderneming duidelijk afgebakend zijn. Wanneer meerdere erkende ondernemingen op dezelfde werf actief zijn, moet bovendien elke erkende onderneming een eigen werfleider inzetten."},{"id":"e3","sourceId":"fps-asbestos-faq","passageId":"p-ce2aa2877a995d2315826527","quote":"Neen, een werkgever-opdrachtgever moet voor de verwijdering van asbest in hermetische zone een beroep doen op een erkende onderneming (art. 6bis van de welzijnswet)."},{"id":"e4","sourceId":"fps-asbestos-faq","passageId":"p-ce2aa2877a995d2315826527","quote":"Als een erkende onderneming een beroep doet op onderaanneming moet de onderaannemer eveneens een erkende onderneming zijn."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-3ab1e924d89b64a881e5081a","quote":"Elke werkgever is verplicht om voor in zijn bedrijf verrichte sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen, een beroep te doen op een daartoe erkende onderneming."},{"id":"e6","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"Om erkend te worden, voldoet de aanvrager aan de volgende voorwaarden"},{"id":"e7","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"indien meerdere erkende ondernemingen op eenzelfde werf werkzaam zijn, moeten de zones en taken van elke erkende onderneming duidelijk afgebakend zijn en moet elke erkende onderneming een eigen werfleider inzetten;"},{"id":"e8","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"indien de erkende onderneming een beroep doet op onderaanneming, moeten alle onderaannemers eveneens erkende ondernemingen zijn;"},{"id":"e9","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f16021452b9061c6423efdf5","quote":"Om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen, voldoet de onderneming aan de volgende voorwaarden:"},{"id":"e10","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f16021452b9061c6423efdf5","quote":"indien meerdere ondernemingen bedoeld in artikel VI.4-20 op eenzelfde werf werkzaam zijn, moeten de zones en taken van elke onderneming duidelijk afgebakend zijn;"},{"id":"e11","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f16021452b9061c6423efdf5","quote":"indien de op de lijst opgenomen of erkende onderneming een beroep doet op onderaanneming, moeten de onderaannemers eveneens op de lijst opgenomen zijn of erkend zijn;"},{"id":"e12","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e13","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-3ab1e924d89b64a881e5081a","quote":"<Ingevoegd bij W 2004-12-27/30, art. 157, Inwerkingtreding : 01-01-2005>"}],"actor":{"text":"Asbestos removal undertakings that are approved (erkend) or listed for simple handlings and work on the same site or subcontract; employers for which asbestos demolition or removal work is carried out.","evidenceIds":["e5","e6","e9","e1"]},"action":{"text":"Per the binding texts: an approved undertaking meets, as approval conditions, delimited zones and tasks and its own site manager where several approved undertakings work on one site, and uses only approved subcontractors; a listed undertaking meets, as listing conditions, delimited zones and tasks where several such undertakings work on one site, and uses listed or approved subcontractors. Per the FAQ (guidance), a temporary partnership of removers is possible on these terms.","evidenceIds":["e6","e7","e8","e9","e10","e11","e1","e2"]},"conditions":[{"text":"Welfare Act art. 6bis, first paragraph: every employer must call on an approved undertaking for demolition or removal work carried out in its undertaking where significant quantities of asbestos may be released. The FAQ applies this to removal in a hermetic zone; the statute speaks of significant quantities of asbestos, not of the technique.","evidenceIds":["e5","e3"]},{"text":"Codex art. VI.4-4 (approval conditions): where several approved undertakings work on the same site, the zones and tasks of each are clearly delimited and each deploys its own site manager (9°); where an approved undertaking subcontracts, all subcontractors are approved undertakings (11°).","evidenceIds":["e6","e7","e8","e4"]},{"text":"Codex art. VI.4-21 (conditions for simple handlings): where several undertakings referred to in art. VI.4-20 work on the same site, the zones and tasks of each are clearly delimited (7°); where the listed or approved undertaking subcontracts, the subcontractors are also listed or approved (9°).","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"The conditions of arts. VI.4-4 and VI.4-21 quoted here were inserted or replaced by the royal decree of 19 December 2025, in force 22 December 2025.","evidenceIds":["e12"]}],"limitations":["Research package rq-5fbcce1e5f56a3da140655f9e22e6763 (fps-asbestos-faq). Passage p-ce2aa2877a995d2315826527.","Source of the FAQ statements: FOD WASO web page 'Vragen en antwoorden over asbest' (archived snapshot; the page says it was last updated on 30/06/2026). This is guidance by the federal public service, not law and not a legal duty in itself. The binding rules are quoted from welfare-act-1996 art. 6bis (passage p-3ab1e924d89b64a881e5081a) and from the royal decree of 19 December 2025 (asbestos-codex-amendment-royal-decree-2025-12-19): art. 43 amending art. VI.4-4 (passage p-e64752d0d4feb172021e1518), the text of art. VI.4-21 (passage p-f16021452b9061c6423efdf5) and art. 64, entry into force (p-045c78685d1a0fd3205db4b9). The consolidated Codex book VI, titles 3 and 4, was not read in full; the decree's arts. 60 to 63 set later repeal dates for other provisions but none for these conditions. Current force on 16 December 2026 not certified.","Possible divergence (not settled here): the FAQ answers 'no' to a demolition firm listed only for simple handlings that has contracted works including a hermetic zone and wants to subcontract them to an approved remover, relying on art. 6bis; art. VI.4-21, 9° lets a listed undertaking use listed or approved subcontractors, and art. 6bis requires the employer to call on an approved undertaking without saying who may contract the work. Under D-047877e9 the binding text is the default and the company decides with its own advisor; the FAQ's answer is the administration's position, not law. The 'temporary partnership' framing is the FAQ's.","Binding records on the same rules: Welfare Act art. 6bis, first paragraph (lk-cae3745b-3bc2-4571-87b1-69eaf73a44b0); art. VI.4-4, 9° (lk-13f83b20-7a98-4a63-a650-fdba87fe650d); art. VI.4-4, 11° (lk-0fe7b2c4-a28c-41d9-9184-c88e037142fa); art. VI.4-21, 7° (lk-7b6e2a41-9cf8-46b7-bc51-c144bf3d02d3); art. VI.4-21, 9° (lk-a03b657e-f5d2-48c1-8c1d-d0e2ab2b22cf). This record is the guidance reading; cite those records for the law.","For Flie: subcontractor records could hold an asbestos approval or list entry as the company's own data, and planning could show which firm holds which zone. Flie does not verify approval with the FPS.","'Approved' translates the FAQ's 'erkend' (approval by the authority under title 4 of book VI of the Codex); it is not accreditation ('geaccrediteerd').","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w10-3952-a and -b, package lp-39527d3e18ec24aaaafe1b52) found the record an obligation resting only on the FAQ (GUIDANCE_AS_LAW). The kind is now 'reference'; the archived binding texts (Welfare Act art. 6bis; Codex arts. VI.4-4, 9° and 11°, and VI.4-21, 7° and 9°, as amended by the royal decree of 19 December 2025) are quoted and lead, framed as approval and listing conditions; the FAQ's hermetic-zone reading of art. 6bis and its answer on subcontracting by a listed firm are kept as guidance with the possible divergence recorded. Quotations re-checked against the archived texts.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e13","e14"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 43, Art. VI.4-21, Art. 64, Art. 6bis."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cae3745b-3bc2-4571-87b1-69eaf73a44b0

- inputSha256: `f6d913ca86664a7d4c2785f84b0140b122fc3fd3cd5bcdd820d54505abf9f426`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-5c984489b05c2b8df2b5ed20 (context), welfare-act-1996/p-3ab1e924d89b64a881e5081a (cited), welfare-act-1996/p-d3b004e1ab151490adc1c667 (context), wellbeing-at-work-code-2017/p-19e1f3f34c95ff810de28a55 (context), wellbeing-at-work-code-2017/p-16f8037e5e50330c83281713 (cited), wellbeing-at-work-code-2017/p-411569aeacdc4f6bc15666f7 (context), wellbeing-at-work-code-2017/p-ac97b1ac5ba49c1cc99468f5 (context), wellbeing-at-work-code-2017/p-775d59d5ebdc98a4f22612b5 (cited), wellbeing-at-work-code-2017/p-575b3a7fbd7b03203d831793 (context), wellbeing-at-work-code-2017/p-815fa7730379833a757b4fd9 (context), wellbeing-at-work-code-2017/p-72e97cdb7fbaa679f6b0c058 (cited), wellbeing-at-work-code-2017/p-26b62002128c9ed1198f9185 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cae3745b-3bc2-4571-87b1-69eaf73a44b0","kind":"obligation","title":"Welfare Act art. 6bis, first paragraph: an employer for which demolition or removal work that can release significant amounts of asbestos is carried out in its undertaking must call on an undertaking recognised for that purpose","actor":{"text":"Every employer for which demolition or removal work that can release significant amounts of asbestos is carried out in its undertaking.","evidenceIds":["e1"]},"action":{"text":"Calls on an undertaking recognised for that purpose.","evidenceIds":["e1"]},"conditions":[{"text":"The work is demolition or removal work in which significant amounts of asbestos can be released.","evidenceIds":["e1"]}],"exceptions":[{"text":"Code art. VI.3-50, second paragraph (royal decree of 19 December 2025, in force 22 December 2025), by derogation from the recognition requirement of its first paragraph: removal by the simple handling technique of art. VI.3-54, allowed only in the cases of annex VI.3-2, A, may also be carried out by undertakings on the list of art. VI.4-23, and by employers that work only in their own undertaking, meet the conditions of section 2 and notify the HUA directorate (art. VI.4-20, second paragraph); such employers may not do this work for third parties. For simple-handling work the employer may therefore call on a listed, not recognised, undertaking, or do the work itself under art. VI.4-20, second paragraph. Whether simple-handling work falls within the art. 6bis scope of work that 'can release significant amounts of asbestos' is not settled by either text, so the relation of this route to art. 6bis is a reading, recorded as unknown and left to the company's adviser.","evidenceIds":["e3","e4","e5","e6"]}],"timing":[{"text":"Inserted by the Act of 27 December 2004, art. 157, in force 1 January 2005.","evidenceIds":["e2"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","'Significant amounts' (belangrijke hoeveelheden) is not quantified in art. 6bis. Code art. VI.4-1, 2° (archived wellbeing-at-work-code-2017, as amended by the royal decree of 19 December 2025, in force 22 December 2025) repeats the phrase without a quantity, and art. VI.4-2 requires the undertakings performing the work of art. 6bis, first and second paragraphs, to hold a recognition (see lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38, successor of lk-a77c5244-0880-4e46-9f1f-5a1721a8707d, and lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09). No quantitative threshold was found in those articles; regional asbestos rules are separate.","The King's powers in the third and fourth paragraphs (recognition conditions and procedure on technical competence, protective equipment, training and information; extension by decree deliberated in the Council of Ministers to other highly specialised work whose incorrect execution can cause a serious problem for workers) are powers, not conditions of the duty. They apply to both paragraphs (same passage p-3ab1e924d89b64a881e5081a).","LR5 improvement 2026-12-12: split from the compound record lk-1e26acac-3b30-4ca8-a73c-cb650dca10af, which two independent blind reviews found joined two duties on different actors with different triggers: the commissioning employer's duty to use a recognised undertaking (first paragraph) and the performing employer's duty to be recognised (second paragraph), and recorded the King's powers as a condition. This successor holds the first paragraph only. The original keeps its text, evidence and history.","LR5 improvement 2026-12-12: added the exception for the simple handling technique (Code arts. VI.3-50, second paragraph, VI.3-54 and VI.4-20, second paragraph, in force 22 December 2025), verified in the archived wellbeing-at-work-code-2017, after a final review found it missing; its link to the art. 6bis scope is recorded as an unsettled reading, not as a conclusion. The conditions of section 2 (art. VI.4-21) and the cases of annex VI.3-2, A were not read for this record.","LR5 improvement 2026-12-12: added after a final review (run-lr5-opus-w3-fin2G3-b, f1): the duty can be met by the employer itself when it is a recognised undertaking for the work. Code art. VI.4-2, second paragraph (wellbeing-at-work-code-2017, passage p-4f0a5af4af88f5c5d4aff43c, royal decree of 19 December 2025, in force 22 December 2025), provides for employers recognised only for demolition or removal work in their own undertaking, who may not do such work for third parties (lk-deb1178f-c50d-4c9d-a04a-fae77829c236); such an employer holds the recognition this paragraph requires and needs no third party for work in its own undertaking. Art. 6bis itself does not say so in terms; the reference to lk-a77c5244-0880-4e46-9f1f-5a1721a8707d was updated to its successor.","Research proposition only, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of further conditions, exceptions or deadlines."],"jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-3ab1e924d89b64a881e5081a","quote":"Elke werkgever is verplicht om voor in zijn bedrijf verrichte sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen, een beroep te doen op een daartoe erkende onderneming."},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-3ab1e924d89b64a881e5081a","quote":"<Ingevoegd bij W 2004-12-27/30, art. 157, Inwerkingtreding : 01-01-2005>"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"kunnen de eenvoudige handelingen, bedoeld in artikel VI.3-54, eveneens worden uitgevoerd door ondernemingen die opgenomen zijn in de lijst bedoeld in artikel VI.4-23, evenals door de werkgevers bedoeld in artikel VI.4-20 tweede lid, onder de aldaar vermelde voorwaarden."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-775d59d5ebdc98a4f22612b5","quote":"De techniek van de eenvoudige handelingen zijn methodes van verwijdering van asbest of asbesthoudend materiaal die uitsluitend mogen worden toegepast voor de gevallen bedoeld in bijlage VI.3-2, A."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"mogen werkgevers die uitsluitend in hun eigen onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen willen uitvoeren, deze werkzaamheden uitvoeren als zij voldoen aan de voorwaarden bedoeld in afdeling 2 en dit melden aan de algemene directie HUA."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"Deze werkgevers mogen deze werkzaamheden niet bij derden uitvoeren en worden niet opgenomen op de lijst bedoeld in artikel VI.4-23."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"<KB 2025-12-19/29, art. 26, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-775d59d5ebdc98a4f22612b5","quote":"<KB 2025-12-19/29, art. 27, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-3ab1e924d89b64a881e5081a","quote":"<Ingevoegd bij W 2004-12-27/30, art. 157, Inwerkingtreding : 01-01-2005>"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e26acac-3b30-4ca8-a73c-cb650dca10af","evidenceIds":["e1"],"note":"Atomic successor: the duty of the employer in whose undertaking the work is done, art. 6bis, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e7","e8","e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-50, Art. VI.3-54, Art. VI.4-20, Art. 6bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-deb1178f-c50d-4c9d-a04a-fae77829c236

- inputSha256: `aaeabd5e685ac4a577602686baa443cfb9adaee9755fbd69550b8dc0eb12a3bb`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-5c984489b05c2b8df2b5ed20 (context), welfare-act-1996/p-3ab1e924d89b64a881e5081a (cited), welfare-act-1996/p-d3b004e1ab151490adc1c667 (context), wellbeing-at-work-code-2017/p-19e1f3f34c95ff810de28a55 (context), wellbeing-at-work-code-2017/p-16f8037e5e50330c83281713 (cited), wellbeing-at-work-code-2017/p-411569aeacdc4f6bc15666f7 (context), wellbeing-at-work-code-2017/p-ac97b1ac5ba49c1cc99468f5 (context), wellbeing-at-work-code-2017/p-775d59d5ebdc98a4f22612b5 (cited), wellbeing-at-work-code-2017/p-575b3a7fbd7b03203d831793 (context), wellbeing-at-work-code-2017/p-815fa7730379833a757b4fd9 (context), wellbeing-at-work-code-2017/p-72e97cdb7fbaa679f6b0c058 (cited), wellbeing-at-work-code-2017/p-26b62002128c9ed1198f9185 (context), wellbeing-at-work-code-2017/p-8662a5687d6e965715d351ce (context), wellbeing-at-work-code-2017/p-4f0a5af4af88f5c5d4aff43c (cited), wellbeing-at-work-code-2017/p-978a7f39c401646ab7c828c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-deb1178f-c50d-4c9d-a04a-fae77829c236","kind":"obligation","title":"Welfare Act art. 6bis, second paragraph: an employer that carries out demolition or removal work that can release significant amounts of asbestos must be recognised, with a view to protecting the workers it uses for that work","actor":{"text":"Every employer that carries out demolition or removal work that can release significant amounts of asbestos.","evidenceIds":["e1"]},"action":{"text":"Must be recognised, with a view to protecting the workers it uses to carry out that work.","evidenceIds":["e1"]},"conditions":[{"text":"The work is demolition or removal work in which significant amounts of asbestos can be released.","evidenceIds":["e1"]},{"text":"Scope of the recognition (Code art. VI.4-2, second sentence, royal decree of 19 December 2025, in force 22 December 2025): an employer recognised only for demolition or removal work in its own undertaking may not carry out such work for third parties; a company working at clients' premises needs a recognition that is not limited to its own undertaking.","evidenceIds":["e7"]}],"exceptions":[{"text":"Code art. VI.3-50, second paragraph (royal decree of 19 December 2025, in force 22 December 2025), by derogation from the recognition requirement of its first paragraph: removal by the simple handling technique of art. VI.3-54, allowed only in the cases of annex VI.3-2, A, may also be carried out without recognition by undertakings on the list of art. VI.4-23, and by employers that work only in their own undertaking, meet the conditions of section 2 and notify the HUA directorate (art. VI.4-20, second paragraph); those employers may not do this work for third parties and are not put on the list. Whether simple-handling work falls within the art. 6bis scope of work that 'can release significant amounts of asbestos' is not settled by either text, so the relation of this route to art. 6bis is a reading, recorded as unknown and left to the company's adviser.","evidenceIds":["e3","e4","e5","e6"]}],"timing":[{"text":"Inserted by the Act of 27 December 2004, art. 157, in force 1 January 2005.","evidenceIds":["e2"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","'Significant amounts' (belangrijke hoeveelheden) is not quantified in art. 6bis. Code art. VI.4-1, 2° (archived wellbeing-at-work-code-2017, as amended by the royal decree of 19 December 2025, in force 22 December 2025) repeats the phrase without a quantity, and art. VI.4-2 requires the undertakings performing the work of art. 6bis, first and second paragraphs, to hold a recognition (see lk-a77c5244-0880-4e46-9f1f-5a1721a8707d and lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09). No quantitative threshold was found in those articles; regional asbestos rules are separate.","The King's powers in the third and fourth paragraphs (recognition conditions and procedure on technical competence, protective equipment, training and information; extension by decree deliberated in the Council of Ministers to other highly specialised work whose incorrect execution can cause a serious problem for workers) are powers, not conditions of the duty. They apply to both paragraphs (same passage p-3ab1e924d89b64a881e5081a).","LR5 improvement 2026-12-12: split from the compound record lk-1e26acac-3b30-4ca8-a73c-cb650dca10af, which two independent blind reviews found joined two duties on different actors with different triggers: the commissioning employer's duty to use a recognised undertaking (first paragraph) and the performing employer's duty to be recognised (second paragraph), and recorded the King's powers as a condition. This successor holds the second paragraph only. The original keeps its text, evidence and history.","LR5 improvement 2026-12-12: added the exception for the simple handling technique (Code arts. VI.3-50, second paragraph, VI.3-54 and VI.4-20, second paragraph, in force 22 December 2025) and the restriction of Code art. VI.4-2, second sentence, verified in the archived wellbeing-at-work-code-2017, after two final reviews found them missing; the link of the simple-handling route to the art. 6bis scope is recorded as an unsettled reading. The conditions of section 2 (art. VI.4-21) and the cases of annex VI.3-2, A were not read for this record.","Research proposition only, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of further conditions, exceptions or deadlines."],"jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-3ab1e924d89b64a881e5081a","quote":"Elke werkgever, die sloop- of verwijderingswerkzaamheden uitvoert waarbij belangrijke hoeveelheden asbest kunnen vrijkomen, moet, met het oog op de bescherming van de werknemers waarop hij een beroep doet voor het uitvoeren van die werken, erkend worden."},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-3ab1e924d89b64a881e5081a","quote":"<Ingevoegd bij W 2004-12-27/30, art. 157, Inwerkingtreding : 01-01-2005>"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"kunnen de eenvoudige handelingen, bedoeld in artikel VI.3-54, eveneens worden uitgevoerd door ondernemingen die opgenomen zijn in de lijst bedoeld in artikel VI.4-23, evenals door de werkgevers bedoeld in artikel VI.4-20 tweede lid, onder de aldaar vermelde voorwaarden."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-775d59d5ebdc98a4f22612b5","quote":"De techniek van de eenvoudige handelingen zijn methodes van verwijdering van asbest of asbesthoudend materiaal die uitsluitend mogen worden toegepast voor de gevallen bedoeld in bijlage VI.3-2, A."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"mogen werkgevers die uitsluitend in hun eigen onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen willen uitvoeren, deze werkzaamheden uitvoeren als zij voldoen aan de voorwaarden bedoeld in afdeling 2 en dit melden aan de algemene directie HUA."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"Deze werkgevers mogen deze werkzaamheden niet bij derden uitvoeren en worden niet opgenomen op de lijst bedoeld in artikel VI.4-23."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4f0a5af4af88f5c5d4aff43c","quote":"Werkgevers die uitsluitend erkend worden voor het uitvoeren van sloop- of verwijderingswerkzaamheden in hun eigen onderneming, mogen geen sloop- of verwijderingswerkzaamheden bij derden verrichten."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"<KB 2025-12-19/29, art. 26, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-775d59d5ebdc98a4f22612b5","quote":"<KB 2025-12-19/29, art. 27, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4f0a5af4af88f5c5d4aff43c","quote":"<KB 2025-12-19/29, art. 41, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-3ab1e924d89b64a881e5081a","quote":"<Ingevoegd bij W 2004-12-27/30, art. 157, Inwerkingtreding : 01-01-2005>"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e26acac-3b30-4ca8-a73c-cb650dca10af","evidenceIds":["e1"],"note":"Atomic successor: the performing employer's duty to be recognised, art. 6bis, second paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e8","e9","e10","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-50, Art. VI.3-54, Art. VI.4-20, Art. VI.4-2, Art. 6bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-744a41ec-86d2-4a8c-9fd1-f9e313f4fdef

- inputSha256: `fd317a0dab18c7acd42059ebdf20fe0d8ebc746a1df12c6acba7250afb734170`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-d3b004e1ab151490adc1c667 (context), welfare-act-1996/p-6df9a80ffa65e9559281e9fc (cited), welfare-act-1996/p-d0c2fe3c6d800b124d3f9be8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-744a41ec-86d2-4a8c-9fd1-f9e313f4fdef","kind":"obligation","title":"Welfare Act art. 7, § 1: undertakings or institutions active at the same workplace where workers work, whether or not they employ workers there themselves, must cooperate on well-being measures, coordinate their action and inform each other of risks and prevention measures and of first-aid, fire-fighting and evacuation arrangements (not where chapter IV or V applies)","actor":{"text":"Several undertakings or institutions active at the same workplace where workers work, whether or not they themselves employ workers there.","evidenceIds":["e1"]},"action":{"text":"(1) Cooperate in carrying out the measures on the well-being of workers in the performance of their work; (2) taking account of the nature of their activities, coordinate their action to protect against and prevent risks to workers' well-being; (3) give each other the necessary information, in particular, as the case may be, on (a) the risks to well-being and the prevention measures and activities for each type of workstation, function or activity, insofar as relevant to the cooperation or coordination, and (b) the measures taken for first aid, fire-fighting and evacuation of workers and the persons designated to apply them.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"Chapter III, including art. 7, does not apply where chapter IV (work by outside undertakings or agency workers) or chapter V (temporary or mobile construction sites) applies (§ 4).","evidenceIds":["e7"]}],"timing":[{"text":"Art. 7 as replaced by the Act of 3 June 2007, art. 87, in force 2 August 2007.","evidenceIds":["e8"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","§ 3 (same passage): the King may set how the § 1, 3° information is given and the detailed rules for the cooperation and coordination of §§ 1 and 2; no implementing decree was read here.","Because of § 4, on a temporary or mobile construction site the coordination rules of chapter V apply instead (see lk-99800aae-214b-49a0-a41b-dca22df40ab8).","LR5 improvement 2026-12-12: split from the compound record lk-58bace81-94ed-48d3-acdc-9f162115f53b, which two independent blind reviews found joined the § 1 duties with the § 2 undertakings on adjacent or neighbouring workplaces in one building, giving the latter the full § 1 duties although § 2 sets only a narrower duty. This successor holds § 1 only. The original keeps its text, evidence and history.","Research proposition only, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of further conditions, exceptions or deadlines."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-6df9a80ffa65e9559281e9fc","quote":"Verschillende ondernemingen of instellingen die bedrijvig zijn op eenzelfde arbeidsplaats waar werknemers werken, ongeacht of ze daar al dan niet zelf werknemers tewerkstellen, zijn ertoe gehouden :"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-6df9a80ffa65e9559281e9fc","quote":"samen te werken bij de uitvoering van de maatregelen met betrekking tot het welzijn van de werknemers bij de uitvoering van hun werk;"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-6df9a80ffa65e9559281e9fc","quote":"rekening houdend met de aard van hun werkzaamheden, hun optreden te co"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-6df9a80ffa65e9559281e9fc","quote":"elkaar wederzijds de nodige informatie te geven inzonderheid betreffende, naargelang het geval :"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-6df9a80ffa65e9559281e9fc","quote":"de risico's voor het welzijn alsmede de preventiemaatregelen en -activiteiten, voor elk type werkpost en/of elke soort functie en/of elke activiteit voor zover deze informatie relevant is voor de samenwerking of co"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-6df9a80ffa65e9559281e9fc","quote":"de maatregelen welke zijn genomen voor de eerste hulp, de brandbestrijding en de evacuatie van de werknemers en de aangeduide personen die belast zijn met het in praktijk brengen van deze maatregelen."},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-6df9a80ffa65e9559281e9fc","quote":"De bepalingen van dit hoofdstuk zijn niet van toepassing wanneer de bepalingen van hoofdstuk IV of V van toepassing zijn."},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-6df9a80ffa65e9559281e9fc","quote":"<W 2007-06-03/81, art. 87, 017; Inwerkingtreding : 02-08-2007>"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-6df9a80ffa65e9559281e9fc","quote":"<W 2007-06-03/81, art. 87, 017; Inwerkingtreding : 02-08-2007>"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-58bace81-94ed-48d3-acdc-9f162115f53b","evidenceIds":["e1"],"note":"Atomic successor: the § 1 duties of undertakings active at the same workplace."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-08-02","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d74305e6-b6df-4265-b0f9-9b6873030461

- inputSha256: `795b1d3736d009cf9f14bd1f625d3631ba7fe5c74b4972c0e7689f08f8914392`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-d3b004e1ab151490adc1c667 (context), welfare-act-1996/p-6df9a80ffa65e9559281e9fc (cited), welfare-act-1996/p-d0c2fe3c6d800b124d3f9be8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d74305e6-b6df-4265-b0f9-9b6873030461","kind":"obligation","title":"Welfare Act art. 7, § 2: undertakings or institutions active at adjacent or neighbouring workplaces in the same building with shared equipment or access, evacuation or rescue facilities cooperate and coordinate their action on the use and, where relevant, the management of that equipment and those facilities that can affect workers' safety and health (no mutual-information duty in § 2; not where chapter IV or V applies)","actor":{"text":"Several undertakings or institutions active at adjacent or neighbouring workplaces located in the same building with shared equipment or access, evacuation or rescue facilities.","evidenceIds":["e1"]},"action":{"text":"Cooperate and coordinate their action on the use and, where relevant, the management of that equipment and those facilities that can affect the safety and health of the workers at those workplaces.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Chapter III, including art. 7, does not apply where chapter IV (work by outside undertakings or agency workers) or chapter V (temporary or mobile construction sites) applies (§ 4).","evidenceIds":["e3"]}],"timing":[{"text":"Art. 7 as replaced by the Act of 3 June 2007, art. 87, in force 2 August 2007.","evidenceIds":["e4"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","§ 2 does not repeat the § 1, 3° duty to exchange information; the § 1 duties belong to undertakings at the same workplace (see the sibling successor). § 3 (same passage): the King may set detailed rules for the cooperation and coordination of §§ 1 and 2; no implementing decree was read here.","LR5 improvement 2026-12-12: split from the compound record lk-58bace81-94ed-48d3-acdc-9f162115f53b, which two independent blind reviews found joined the § 1 duties with the § 2 undertakings on adjacent or neighbouring workplaces, overstating the § 2 duty. This successor holds § 2 with its narrower duty. The original keeps its text, evidence and history.","Research proposition only, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of further conditions, exceptions or deadlines."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-6df9a80ffa65e9559281e9fc","quote":"Verschillende ondernemingen of instellingen die bedrijvig zijn op aanpalende of naburige arbeidsplaatsen, gelegen in eenzelfde onroerend goed met gemeenschappelijke uitrustingen, toegangs-, evacuatie- of reddingsvoorzieningen, werken samen en co"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-6df9a80ffa65e9559281e9fc","quote":"rdineren hun optreden met betrekking tot het gebruik en desgevallend het beheer van deze uitrustingen en voorzieningen die een invloed kunnen hebben op de veiligheid en de gezondheid van de werknemers die op deze arbeidsplaatsen werken."},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-6df9a80ffa65e9559281e9fc","quote":"De bepalingen van dit hoofdstuk zijn niet van toepassing wanneer de bepalingen van hoofdstuk IV of V van toepassing zijn."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-6df9a80ffa65e9559281e9fc","quote":"<W 2007-06-03/81, art. 87, 017; Inwerkingtreding : 02-08-2007>"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-6df9a80ffa65e9559281e9fc","quote":"<W 2007-06-03/81, art. 87, 017; Inwerkingtreding : 02-08-2007>"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-58bace81-94ed-48d3-acdc-9f162115f53b","evidenceIds":["e1"],"note":"Atomic successor: the narrower § 2 duty for adjacent or neighbouring workplaces in one building."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-08-02","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ae00e934-09d6-4380-9376-fcafc3df0624

- inputSha256: `26c4cc3b2955243530ab30801ce34da7c75bf8ec4d533e14d36e28629f2c0d42`
- dependencyDigests: `{"lk-f9a7bb47-5767-4911-9086-b86a998a8fc4": "d5bcdacd9da1effd07fceb5b6fb3a4b90cbd501cdae76fc899127f65f4a0543a"}`
- passages: welfare-act-1996/p-bf01e4f270abdd14d1ea32d1 (context), welfare-act-1996/p-b3e53353226c6835eeca06fd (cited), welfare-act-1996/p-388743e58a22f1bc8bcdb98f (context), wellbeing-at-work-code-2017/p-9cf3691478be5d4e346367b6 (cited), wellbeing-at-work-code-2017/p-3f877ed8226495ca3167a7f1 (cited), wellbeing-at-work-code-2017/p-9142c973ab519ae51f0a8330 (context), wellbeing-at-work-code-2017/p-df56bb43394b3598c3ac2b2b (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ae00e934-09d6-4380-9376-fcafc3df0624","kind":"obligation","title":"Welfare Act art. 94nonies with Code arts. I.6-2 and I.6-3: the victim's employer must immediately notify the well-being inspectorate of a serious work accident meeting the King's criteria, i.e. a fatal accident or an accident with permanent injury linked to a listed deviation or object (not one with only a listed temporary injury), by a technologically suitable means with the data the Code lists","actor":{"text":"The employer of the victim.","evidenceIds":["e2","e4"]},"action":{"text":"Notifies the accident immediately to the supervising officials (well-being at work inspectorate) referred to in art. 94bis, 2°; the notification is made by a technologically suitable means and states the employer's name and enterprise number, the victim's name, the date and place of the accident, its presumed consequences and a short description of the circumstances.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Only serious work accidents meeting the King's criteria (art. 94nonies). Code art. I.6-3 limits the immediate notification to the accidents of art. I.6-2, 1° and 2°, a): an accident that led to death, or an accident directly linked to a deviation listed in annex I.6-1 or an object listed in annex I.6-2 that led to permanent injury.","evidenceIds":["e1","e4","e8","e9","e10"]},{"text":"A serious accident under art. I.6-2, 2°, b) (a listed temporary injury) is not within art. I.6-3 and so needs no immediate notification under it; it remains a serious accident for the investigation and report (see the sibling successor).","evidenceIds":["e9","e11"]}],"timing":[{"text":"Immediately ('onmiddellijk').","evidenceIds":["e1","e4"]},{"text":"Art. 94nonies was inserted by the Act of 27 December 2004, art. 166, Justel marker in force 1 January 2005; the enterprise-number wording of art. I.6-3 was inserted by the royal decree of 12 May 2024, in force 20 June 2024.","evidenceIds":["e6","e7"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Annexes I.6-1 to I.6-3 (lists of deviations, objects and temporary injuries) were not read here. Flie can record an incident and its timestamps, but any notification or report to the inspectorate is made by the company through the official channel; Flie must not claim it was filed. The ordinary work-accident declaration to the insurer is a separate duty.","Code art. I.6-3 is also recorded on its own in lk-f9a7bb47-5767-4911-9086-b86a998a8fc4.","LR5 improvement 2026-12-12: split from the compound record lk-6d62c761-8987-439a-b6eb-4a9cfdd507a2, which two independent blind reviews found joined three obligations with different actors and triggers (immediate notification, investigation and ten-day report, joint duty on chapter IV or V workplaces) and stated that every serious accident must be notified immediately, without reading the King's criteria in Code arts. I.6-2 and I.6-3. This successor holds the notification duty with those criteria. The original keeps its text, evidence and history.","Research proposition only, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of further conditions, exceptions or deadlines."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-b3e53353226c6835eeca06fd","quote":"Elk ernstig arbeidsongeval dat aan de door de Koning vastgestelde criteria voldoet, moet onmiddellijk bij de in artikel 94bis"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-b3e53353226c6835eeca06fd","quote":"bedoelde ambtenaren worden aangegeven door de werkgever van het slachtoffer."},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-b3e53353226c6835eeca06fd","quote":"De Koning stelt eveneens de wijze vast waarop de in vorig lid bedoelde aangifte moet gebeuren."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3f877ed8226495ca3167a7f1","quote":"worden door de werkgever van het slachtoffer onmiddellijk aangegeven bij de met het toezicht belaste ambtenaren overeenkomstig artikel 94nonies van de wet."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3f877ed8226495ca3167a7f1","quote":"De kennisgeving gebeurt aan de hand van een technologisch geschikt middel met vermelding van de naam [1 en het ondernemingsnummer bij de Kruispuntbank van Ondernemingen]1 van de werkgever van het slachtoffer, de naam van het slachtoffer, de datum en de plaats van het ongeval en zijn vermoedelijke gevolgen en met een korte beschrijving van de omstandigheden."},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-b3e53353226c6835eeca06fd","quote":"<Ingevoegd bij W 2004-12-27/30, art. 166, Inwerkingtreding : 01-01-2005>"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3f877ed8226495ca3167a7f1","quote":"(1)<KB 2024-05-12/20, art. 43, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cf3691478be5d4e346367b6","quote":"een arbeidsongeval dat aanleiding heeft gegeven tot de dood;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cf3691478be5d4e346367b6","quote":"een arbeidsongeval waarvan het gebeuren in direct verband staat met een gebeurtenis die afwijkt van de normale uitvoering van het werk en die voorkomt op de lijst opgenomen als bijlage I.6-1, of met het voorwerp dat bij het ongeval betrokken is en dat voorkomt op de lijst opgenomen als bijlage I.6-2, en dat aanleiding heeft gegeven tot :"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cf3691478be5d4e346367b6","quote":"hetzij een blijvend letsel;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cf3691478be5d4e346367b6","quote":"hetzij een tijdelijk letsel dat voorkomt op de lijst opgenomen als bijlage I.6-3."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3f877ed8226495ca3167a7f1","quote":"<KB 2024-05-12/20, art. 43, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-b3e53353226c6835eeca06fd","quote":"<Ingevoegd bij W 2004-12-27/30, art. 166, Inwerkingtreding : 01-01-2005>"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-6d62c761-8987-439a-b6eb-4a9cfdd507a2","evidenceIds":["e1"],"note":"Atomic successor: the immediate notification duty of art. 94nonies, now limited by Code arts. I.6-2 and I.6-3."},{"type":"DEPENDS_ON","target":"lk-f9a7bb47-5767-4911-9086-b86a998a8fc4","evidenceIds":["e1","e4"],"note":"Art. 94nonies applies to accidents 'dat aan de door de Koning vastgestelde criteria voldoet'; Code art. I.6-3, recorded in the target, sets which accidents are notified and how."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e12","e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. I.6-3, Art. 94nonies, Art. I.6-2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-08a92606-5648-4f8a-9d6f-f45694b72200

- inputSha256: `97ded09aa8ebef338ad9d09ccab9a19af7011654775aa9075247c66ef6f10a07`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-dad03413d7ef4f0ccb5e0e52 (context), welfare-act-1996/p-b6c49241c4edcebdf3bb9d82 (cited), welfare-act-1996/p-65f701d9b9cb30a504674285 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-08a92606-5648-4f8a-9d6f-f45694b72200","kind":"obligation","title":"Welfare Act art. 94ter, § 2: after every serious work accident with a worker on a workplace where chapter IV or V applies (including temporary or mobile construction sites), the employers, users, agencies, execution project managements, contractors, subcontractors and self-employed persons involved cooperate so that the accident is investigated immediately and a detailed report is sent within ten days to all of them and to the inspectorate; the practical arrangements are put in specific clauses of the agreements of arts. 9, § 2, 2° and 29, 2° or the user-agency agreement","actor":{"text":"As the case may be, the employers, users, temporary work agencies, project managements in charge of execution, contractors, subcontractors and self-employed persons involved in the accident.","evidenceIds":["e1"]},"action":{"text":"Cooperate so that the accident is investigated immediately by one or more competent prevention services and a detailed report is sent within ten days of the accident to all those parties and to the supervising officials.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies after a serious work accident with a worker on a workplace where chapter IV (outside undertakings, agency work) or chapter V (temporary or mobile sites) applies.","evidenceIds":["e1"]},{"text":"The practical arrangements for the cooperation, the prevention services that will investigate and the costs are laid down in specific clauses of: the art. 9, § 2, 2° agreement at the initiative of the host employer; the user-agency agreement at the initiative of the agency; and the art. 29, 2° agreement at the initiative of the execution project management, the contractor or the subcontractor, as the case may be.","evidenceIds":["e3","e4","e5","e6"]}],"timing":[{"text":"Investigation immediately; detailed report within ten days following the accident.","evidenceIds":["e2"]},{"text":"Art. 94ter as replaced by the Act of 27 December 2004, art. 166 (Justel marker 1 January 2005); the reference to art. 9, § 2, 2° by the Act of 3 June 2007, art. 93, in force 2 August 2007.","evidenceIds":["e7","e8"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Annexes I.6-1 to I.6-3 (lists of deviations, objects and temporary injuries) were not read here. Flie can record an incident and its timestamps, but any notification or report to the inspectorate is made by the company through the official channel; Flie must not claim it was filed. The ordinary work-accident declaration to the insurer is a separate duty.","Related duty not recorded here: art. 94septies (read as context) obliges the § 2 parties to cooperate with the investigating prevention advisers or the expert, and § 2 of that article puts conservatory measures to prevent an immediate repetition on, for temporary or mobile sites, the project management in charge of execution (or under its supervision).","LR5 improvement 2026-12-12: split from the compound record lk-6d62c761-8987-439a-b6eb-4a9cfdd507a2, which two independent blind reviews found joined three obligations with different actors and triggers (immediate notification, investigation and ten-day report, joint duty on chapter IV or V workplaces). This successor holds the joint § 2 duty on shared and construction workplaces. The original keeps its text, evidence and history.","Research proposition only, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of further conditions, exceptions or deadlines."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-b6c49241c4edcebdf3bb9d82","quote":"Na elk ernstig arbeidsongeval met een werknemer op een arbeidsplaats waar de bepalingen van de hoofdstukken IV of V van toepassing zijn, werken, naargelang het geval, de bij het ongeval betrokken werkgevers, gebruikers, uitzendbureau's, bouwdirecties belast met de uitvoering, aannemers, onderaannemers en zelfstandigen samen, om er voor te zorgen dat het ongeval onmiddellijk door"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-b6c49241c4edcebdf3bb9d82","quote":"n of meer bevoegde preventiediensten onderzocht wordt en dat, binnen de tien dagen volgend op het ongeval, een omstandig verslag aan alle hierboven bedoelde betrokken personen en aan de in vorig artikel bedoelde ambtenaren bezorgd wordt."},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-b6c49241c4edcebdf3bb9d82","quote":"De praktische afspraken betreffende deze samenwerking, de bevoegde preventiediensten die de mogelijke ernstige ongevallen zullen onderzoeken en de regeling van de eventuele kosten die uit deze onderzoeken kunnen voortvloeien, worden daartoe in specifieke bedingen opgenomen in :"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-b6c49241c4edcebdf3bb9d82","quote":"op initiatief van de werkgever in wiens inrichting werknemers van ondernemingen van buitenaf of zelfstandigen werkzaamheden komen uitvoeren;"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-b6c49241c4edcebdf3bb9d82","quote":"de overeenkomst gesloten tussen gebruiker en uitzendbureau, op initiatief van dit laatste, overeenkomstig de nadere regels te bepalen door de Koning;"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-b6c49241c4edcebdf3bb9d82","quote":"op initiatief van, naargelang het geval, de bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer."},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-b6c49241c4edcebdf3bb9d82","quote":"<W 2004-12-27/30, art. 166, 010; Inwerkingtreding : 01-01-2005>"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-b6c49241c4edcebdf3bb9d82","quote":"<W 2007-06-03/81, art. 93, 017; Inwerkingtreding : 02-08-2007>"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-b6c49241c4edcebdf3bb9d82","quote":"<W 2007-06-03/81, art. 93, 017; Inwerkingtreding : 02-08-2007>"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-6d62c761-8987-439a-b6eb-4a9cfdd507a2","evidenceIds":["e1"],"note":"Atomic successor: the joint investigation and report duty of art. 94ter, § 2, on chapter IV or V workplaces."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-08-02","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 94ter. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-108078b3-fac7-4d31-a02e-d41ebea25fdf

- inputSha256: `cb7e424503129b72fbb60316b75d2630869d210f7d22bc4d82f76c0a4be3c029`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-dad03413d7ef4f0ccb5e0e52 (cited), welfare-act-1996/p-b6c49241c4edcebdf3bb9d82 (cited), welfare-act-1996/p-65f701d9b9cb30a504674285 (context), wellbeing-at-work-code-2017/p-3f877ed8226495ca3167a7f1 (context), wellbeing-at-work-code-2017/p-9142c973ab519ae51f0a8330 (cited), wellbeing-at-work-code-2017/p-3cdc090040ed14f3b996c1c9 (context), wellbeing-at-work-code-2017/p-6a5754650798b90d9916b142 (cited), wellbeing-at-work-code-2017/p-f375e4679b69ade79c4434f7 (context), welfare-act-1996/p-60267084e562c3e2a29c67f8 (context), wellbeing-at-work-code-2017/p-df56bb43394b3598c3ac2b2b (context), wellbeing-at-work-code-2017/p-9cf3691478be5d4e346367b6 (cited), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-108078b3-fac7-4d31-a02e-d41ebea25fdf","kind":"deadline","title":"Welfare Act art. 94ter, §§ 1, 3 and 4 with Code arts. I.6-2, I.6-4 and I.6-6: after every serious work accident the victim's employer ensures that its competent prevention service investigates it immediately and sends a detailed report to the inspectorate within ten days; the official may accept a provisional report within the same period, and without either may appoint an expert","actor":{"text":"The employer of the victim.","evidenceIds":["e1"]},"action":{"text":"Ensures that the accident is investigated immediately by its competent prevention service (under Code art. I.6-4, the service it uses for investigating workplace accidents with four or more days of incapacity, which establishes the causes, proposes prevention measures and reports), and sends a detailed report to the supervising officials within ten days of the accident.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Applies to every serious work accident: an accident at the workplace itself that, because of its seriousness, needs a thorough specific investigation to prevent recurrence (art. 94bis, 1°), being under Code art. I.6-2 a fatal accident or an accident linked to a listed deviation or object that led to a permanent injury or a temporary injury listed in annex I.6-3.","evidenceIds":["e9","e10","e11","e12","e13"]}],"exceptions":[{"text":"Provisional report: the officials may accept a provisional report within the same period (art. 94ter, § 3); under Code art. I.6-6, where material facts make a detailed report within ten days impossible, the official may accept one sent within the same time and in the same way with at least the listed elements, including a detailed overview of investigations still to be done, and then sets the deadline for the complementary elements.","evidenceIds":["e2","e5","e6","e7"]}],"timing":[{"text":"Investigation immediately; detailed (or accepted provisional) report within ten days following the accident; without either within ten days the officials may appoint an expert (§ 4).","evidenceIds":["e1","e3"]},{"text":"Art. 94ter as replaced by the Act of 27 December 2004, art. 166, Justel marker in force 1 January 2005.","evidenceIds":["e8"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Annexes I.6-1 to I.6-3 (lists of deviations, objects and temporary injuries) were not read here. Flie can record an incident and its timestamps, but any notification or report to the inspectorate is made by the company through the official channel; Flie must not claim it was filed. The ordinary work-accident declaration to the insurer is a separate duty.","Code art. I.6-5 (read as context) lists the minimum content of the detailed report. Art. 94octies, 5° lets the King set the entry into force of the chapter's provisions; no date set under it was verified, so only the Justel article markers are recorded. The text does not say whether § 1 still applies separately where § 2 applies; not resolved here.","LR5 improvement 2026-12-12: split from the compound record lk-6d62c761-8987-439a-b6eb-4a9cfdd507a2, which two independent blind reviews found joined three obligations with different actors and triggers (immediate notification, investigation and ten-day report, joint duty on chapter IV or V workplaces). This successor holds the victim's employer's investigation and report duty, which applies to all serious accidents of Code art. I.6-2, including those with only a listed temporary injury. The original keeps its text, evidence and history.","Research proposition only, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of further conditions, exceptions or deadlines."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-b6c49241c4edcebdf3bb9d82","quote":"draagt de werkgever van het slachtoffer er zorg voor dat het ongeval onmiddellijk door zijn bevoegde preventiedienst onderzocht wordt en bezorgt hij binnen de tien dagen volgend op het ongeval een omstandig verslag aan de in vorig artikel bedoelde ambtenaren."},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-b6c49241c4edcebdf3bb9d82","quote":"De in vorig artikel bedoelde ambtenaren kunnen ook een voorlopig verslag binnen dezelfde termijn aanvaarden."},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-b6c49241c4edcebdf3bb9d82","quote":"kunnen deze ambtenaren, in geval van afwezigheid van een omstandig of voorlopig verslag binnen de tien dagen, een deskundige aanstellen."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9142c973ab519ae51f0a8330","quote":"de dienst voor preventie en bescherming op het werk van wie zij zich de medewerking hebben verzekerd voor het onderzoek van arbeidsongevallen op de arbeidsplaats met vier of meer dagen arbeidsongeschiktheid, op de hoogte van het ernstig arbeidsongeval en dragen er zorg voor dat deze dienst het ongeval onmiddellijk onderzoekt, de oorzaken ervan vaststelt, preventiemaatregelen voorstelt om herhaling ervan te voorkomen en hen hierover een verslag bezorgt."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6a5754650798b90d9916b142","quote":"kan deze laatste een binnen dezelfde termijn en op dezelfde wijze bezorgd voorlopig verslag aanvaarden"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6a5754650798b90d9916b142","quote":"een gedetailleerd overzicht van de nog uit te voeren onderzoekingen"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6a5754650798b90d9916b142","quote":"In dit geval stelt deze ambtenaar de termijn vast binnen welke hem de complementaire elementen moeten worden bezorgd."},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-b6c49241c4edcebdf3bb9d82","quote":"<W 2004-12-27/30, art. 166, 010; Inwerkingtreding : 01-01-2005>"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-dad03413d7ef4f0ccb5e0e52","quote":"een ongeval dat zich op de arbeidsplaats zelf voordoet en dat wegens zijn ernst een grondig specifiek onderzoek vereist met het oog op het treffen van preventiemaatregelen die herhaling ervan moeten vermijden."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cf3691478be5d4e346367b6","quote":"een arbeidsongeval dat aanleiding heeft gegeven tot de dood;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cf3691478be5d4e346367b6","quote":"een arbeidsongeval waarvan het gebeuren in direct verband staat met een gebeurtenis die afwijkt van de normale uitvoering van het werk en die voorkomt op de lijst opgenomen als bijlage I.6-1, of met het voorwerp dat bij het ongeval betrokken is en dat voorkomt op de lijst opgenomen als bijlage I.6-2, en dat aanleiding heeft gegeven tot :"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cf3691478be5d4e346367b6","quote":"hetzij een blijvend letsel;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9cf3691478be5d4e346367b6","quote":"hetzij een tijdelijk letsel dat voorkomt op de lijst opgenomen als bijlage I.6-3."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-b6c49241c4edcebdf3bb9d82","quote":"<W 2004-12-27/30, art. 166, 010; Inwerkingtreding : 01-01-2005>"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-6d62c761-8987-439a-b6eb-4a9cfdd507a2","evidenceIds":["e1"],"note":"Atomic successor: the investigation and ten-day report duty of art. 94ter, § 1, with the provisional report and expert rules."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e14","e15"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. I.6-4, Art. I.6-6, Art. I.6-2, Art. 94ter, Art. 94bis."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8d04a16f-8a5f-4763-b827-a74e3d375c0c

- inputSha256: `c0afab4c265b188d79b9511b8207e8971cabc248d7035be7bd883cba3496fd39`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-e4b5055f3f0634ee18bf697f (context), wellbeing-at-work-code-2017/p-549acd2f2d4f6d79062a2d6a (cited), wellbeing-at-work-code-2017/p-509ec2a1f20e1d2a62e70b45 (cited), wellbeing-at-work-code-2017/p-3ddfff350e9c6c316da8cd1b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8d04a16f-8a5f-4763-b827-a74e3d375c0c","kind":"definition","title":"Code on well-being at work definitions: personal protective equipment (PPE), collective protective equipment, work clothing (not PPE), workstation and work equipment (Code art. I.1-4, 20° to 29°)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549acd2f2d4f6d79062a2d6a","quote":"te worden ten einde hem te beschermen tegen"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549acd2f2d4f6d79062a2d6a","quote":"iedere uitrusting die, behoudens de reglementair bepaalde uitzonderingen, bestemd is om door de werknemer gedragen of vastgehouden te worden"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549acd2f2d4f6d79062a2d6a","quote":"ze is van die aard dat de werknemer niet actief moet tussenkomen om zijn"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549acd2f2d4f6d79062a2d6a","quote":"werkkledij: elke kledij die bedoeld is om te vermijden dat de werknemer zich vuil maakt door de aard van zijn activiteiten, maar die niet beschouwd wordt als een PBM"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549acd2f2d4f6d79062a2d6a","quote":"Het betreft inzonderheid een overall, een pak bestaande uit een broek, een T-shirt en jas, een stofjas, een voorschoot;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549acd2f2d4f6d79062a2d6a","quote":"werkpost : de plek waar men werkt, het toestel of het geheel van uitrustingen waarmee men werkt, evenals de onmiddellijke werkomgeving;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549acd2f2d4f6d79062a2d6a","quote":"arbeidsmiddelen : alle op de arbeidsplaats gebruikte machines, apparaten, gereedschappen en installaties;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549acd2f2d4f6d79062a2d6a","quote":"dat ze zo rechtstreeks mogelijk inwerkt op de oorzaak van het risico zodat dit risico maximaal wordt beperkt;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-549acd2f2d4f6d79062a2d6a","quote":"b) ze is bestemd om, voorafgaand aan de uitvoering van het werk te worden ge"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-509ec2a1f20e1d2a62e70b45","quote":"<KB 2024-05-12/20, art. 3, 029; Inwerkingtreding : 20-06-2024>"}],"actor":{"text":"Employers and workers applying the Code.","evidenceIds":["e1"]},"action":{"text":"PPE is any equipment, save regulatory exceptions, intended to be worn or held by the worker to protect him against risks to his well-being, with accessories; collective protective equipment acts as directly as possible on the source of the risk, is installed before the work and needs no active intervention of the worker; work clothing keeps the worker clean and is not PPE (for example overalls, trousers, T-shirt and jacket, dust coat, apron).","evidenceIds":["e2","e3","e4","e5","e8","e9"]},"conditions":[{"text":"A workstation is the place where one works, the device or equipment used and the immediate work environment; work equipment is all machines, apparatus, tools and installations used at the workplace.","evidenceIds":["e6","e7"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The definition of work clothing (26°) and points 29° to 33° were inserted later; the amending footnotes (4) to (6) fall outside this passage, so their dates were not verified. PPE obligations themselves (Code Book IX) are not in this batch; the related headings p-b09f769bc8d3c6b99d3603a3 and others contain only article ranges.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. I.1-4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-64c686ca-3ed1-4067-ba0e-c794d5f7b280

- inputSha256: `8c5899e58cbdce1538f8fcdb3f821a3c1785ae95033badf87024e152eaf16c92`
- dependencyDigests: `{}`
- passages: fps-asbestos-faq/p-b14af07954ba181225daf47c (context), fps-asbestos-faq/p-f7c58fa66ea5eba14fffd84c (cited), fps-asbestos-faq/p-8136b1120603cd08b80ac256 (context), wellbeing-at-work-code-2017/p-509ec2a1f20e1d2a62e70b45 (context), wellbeing-at-work-code-2017/p-3ddfff350e9c6c316da8cd1b (cited), wellbeing-at-work-code-2017/p-8d7656a5091728f5737aab37 (context), wellbeing-at-work-code-2017/p-bd4825aaf65539e0a5f36c5b (context), wellbeing-at-work-code-2017/p-41b2119d0d8d65b66f98d5fd (cited), wellbeing-at-work-code-2017/p-a6dccb877eb938803f29b85c (context), wellbeing-at-work-code-2017/p-a46095c2e8cf0a7d7c82e7fc (context), wellbeing-at-work-code-2017/p-6597dcf2955fd98eab96b849 (cited), wellbeing-at-work-code-2017/p-f94ee421cd150bcb92fdf019 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64c686ca-3ed1-4067-ba0e-c794d5f7b280","kind":"exception","title":"Codex on well-being at work art. I.1-5 §§ 1-2 (in force 20 June 2024): a user who does not use the models and forms that the FPS Employment publishes for the Codex bears the responsibility for full conformity of its own documents with their content; for asbestos, art. VI.3-5 (inventory model) and art. VI.3-27 § 4 (notification form) say that the FPS model or form is used, and the FPS asbestos FAQ (guidance, not law) reads art. I.1-5 § 2 as letting an undertaking use its own template with at least the same information","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"fps-asbestos-faq","passageId":"p-f7c58fa66ea5eba14fffd84c","quote":"We vragen dat de templates op onze website zo veel mogelijk gebruikt worden, maar in principe kan een onderneming ook een eigen template opstellen."},{"id":"e2","sourceId":"fps-asbestos-faq","passageId":"p-f7c58fa66ea5eba14fffd84c","quote":"Als zij daarvoor kiest, draagt zij wel de verantwoordelijkheid voor de volledige overeenstemming tussen de gebruikte documenten en de templates die ter beschikking worden gesteld door de FOD Werkgelegenheid (art. I.1-5, § 2 van de Codex over het welzijn op het werk)."},{"id":"e3","sourceId":"fps-asbestos-faq","passageId":"p-f7c58fa66ea5eba14fffd84c","quote":"Is het verplicht om de ter beschikking gestelde template te gebruiken voor bijvoorbeeld de melding van de werken, de asbestinventaris, … of mag een bedrijf een eigen template opstellen waarin minimaal dezelfde informatie is opgenomen?"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3ddfff350e9c6c316da8cd1b","quote":"De FOD Werkgelegenheid stelt op zijn website de modellen en formulieren vermeld in de codex ter beschikking van de gebruikers."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3ddfff350e9c6c316da8cd1b","quote":"Deze modellen en formulieren leggen de minimale inhoud en/of de vereiste informatie vast en worden besproken in de schoot van de Hoge Raad."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3ddfff350e9c6c316da8cd1b","quote":"Als de gebruiker geen gebruik maakt van de modellen en formulieren bedoeld in paragraaf 1, draagt hij de verantwoordelijkheid voor de volledige overeenstemming tussen de door hem gebruikte documenten en de inhoud van de modellen en formulieren die ter beschikking worden gesteld door de FOD Werkgelegenheid."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3ddfff350e9c6c316da8cd1b","quote":"(1)<Ingevoegd bij KB 2024-05-12/20, art. 4, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"wordt het formulier gebruikt dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"(1)<KB 2025-12-19/29, art. 17, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6597dcf2955fd98eab96b849","quote":"Voor de opmaak, actualisering of uitbreiding van de inventaris wordt gebruik gemaakt van het model dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6597dcf2955fd98eab96b849","quote":"(3)<KB 2025-12-19/29, art. 7, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"<KB 2025-12-19/29, art. 17, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6597dcf2955fd98eab96b849","quote":"<KB 2025-12-19/29, art. 7, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3ddfff350e9c6c316da8cd1b","quote":"<Ingevoegd bij KB 2024-05-12/20, art. 5, 029; Inwerkingtreding : 20-06-2024>"}],"actor":{"text":"A user of the Codex who must draw up a document for which the Codex refers to a model or form on the FPS Employment website, such as an employer drawing up, updating or extending an asbestos inventory or making an asbestos notification.","evidenceIds":["e4","e10","e8","e3"]},"action":{"text":"Binding text: art. I.1-5 § 2 attaches a consequence to not using the FPS models and forms mentioned in the Codex: the user then bears the responsibility for full conformity between the documents it uses and the content of those models and forms. The article does not expressly permit or forbid own documents. Guidance, not law: the FPS asbestos FAQ asks that its templates be used as much as possible and says that in principle an undertaking may draw up its own template with at least the same information, citing art. I.1-5 § 2.","evidenceIds":["e6","e4","e1","e2","e3"]},"conditions":[{"text":"The FPS models and forms lay down the minimum content and/or the required information (art. I.1-5 § 1); an own document must fully conform with that content.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"For asbestos the specific articles say the FPS model or form 'is used': art. VI.3-27 § 4 for the notifications of § 1, § 2 first paragraph and § 3, and art. VI.3-5 for drawing up, updating or extending the inventory. They do not repeat the art. I.1-5 § 2 consequence, so the text does not settle whether an own document remains acceptable for them; the FAQ, which names the notification of works and the inventory as examples, is guidance and does not decide this (see limitations).","evidenceIds":["e8","e10","e3"]}],"timing":[{"text":"Art. I.1-5 applies from 20 June 2024 (inserted by the royal decree of 12 May 2024, art. 4); the asbestos wording of art. VI.3-27 § 4 and of the model sentence of art. VI.3-5 applies from 22 December 2025 (royal decree of 19 December 2025, arts. 17 and 7), per the Justel notes.","evidenceIds":["e7","e9","e11"]}],"limitations":["Research package rq-5fbcce1e5f56a3da140655f9e22e6763 (fps-asbestos-faq). Passage p-f7c58fa66ea5eba14fffd84c.","Sources: Codex on well-being at work arts. I.1-5 (p-3ddfff350e9c6c316da8cd1b), VI.3-5 (p-6597dcf2955fd98eab96b849) and VI.3-27 (p-41b2119d0d8d65b66f98d5fd) in the archived Justel consolidation are the binding text and lead. The FOD WASO web page 'Vragen en antwoorden over asbest' (fps-asbestos-faq, archived snapshot; last updated 30/06/2026 according to the page) is guidance by the federal public service, not law.","Binding text and guidance read differently for asbestos documents. The binding default is the wording in force: arts. VI.3-27 § 4 and VI.3-5 say the FPS form or model is used. Art. I.1-5 § 2, of the same Codex, only states who bears the conformity risk when the models and forms are not used; the FAQ reads this as permission ('in principle'). Under D-047877e9 the guidance cannot change the default; a company that uses its own document does so under its own responsibility and may ask its adviser or the inspection. Flie files neither document, so this tension changes no Flie behaviour and is recorded as documentation only.","For Flie: if Flie ever generates an asbestos notification or inventory document, it should present the official FPS form or model and label any other output as the company's own document, not an official FPS form; the company bears the conformity risk.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w15-7785-imp): two blind Opus initial reviews (run-lr5-opus-w15-7785-a and -b) found the record led only by the FPS FAQ although Codex art. I.1-5 is archived, and (review b) that the specific rule of art. VI.3-27 § 4 was hidden. Verified: art. I.1-5 §§ 1-2 (p-3ddfff350e9c6c316da8cd1b, in force 20 June 2024), art. VI.3-27 § 4 (form 'wordt gebruikt', in force 22 December 2025) and art. VI.3-5 third paragraph (inventory model 'wordt gebruik gemaakt van', in force 22 December 2025). The binding text now leads (e4-e11), the specific asbestos rules are an exception, the tension with the FAQ reading is recorded with the binding default, and the limitation saying art. I.1-5 § 2 was not read is removed. Kind kept as exception (the kinds list has no permission kind)."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e12","e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-27, Art. VI.3-5, Art. I.1-5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-978f1390-841d-4f5e-a807-2c93da022bab

- inputSha256: `2b422a21a5b55360006f668fdfe2f4f45cfdd8197b9ecec5c7147d194d45c25e`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-54442d87d40fd2e12b8d83cb (context), wellbeing-at-work-code-2017/p-8f35528d4fc493630fc20167 (cited), wellbeing-at-work-code-2017/p-3fc67eed0a3aa60eeebd906a (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context), wellbeing-at-work-code-2017/p-5ff3104d6d2f6932944fab0c (context), wellbeing-at-work-code-2017/p-0701321eb9b851f63a8831d9 (cited), wellbeing-at-work-code-2017/p-51455303ad40b1e13002c864 (context), wellbeing-at-work-code-2017/p-8d7656a5091728f5737aab37 (context), wellbeing-at-work-code-2017/p-8a3636769b4459be5e788ee2 (cited), wellbeing-at-work-code-2017/p-4159eb7719a683abed6c7b78 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-978f1390-841d-4f5e-a807-2c93da022bab","kind":"obligation","title":"Employer must submit the written global prevention plan to the Committee (failing that, the union delegation or the workers themselves) for prior advice at each change or adaptation (Code art. I.2-10, third sentence)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8f35528d4fc493630fc20167","quote":"De werkgever legt het schriftelijk vastgelegde globaal preventieplan bij elke wijziging of aanpassing vooraf ter advies voor aan het Comit"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8f35528d4fc493630fc20167","quote":"De werkgever betrekt de leden van de hi"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8f35528d4fc493630fc20167","quote":"Hij raadpleegt tevens het Comit"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0701321eb9b851f63a8831d9","quote":"het Comit"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0701321eb9b851f63a8831d9","quote":"bij ontstentenis van een vakbondsafvaardiging, de werknemers zelf, overeenkomstig de bepalingen van artikel 53 van de wet;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8a3636769b4459be5e788ee2","quote":"zijn de bepalingen van deze titel van algemene toepassing."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer that has a written global prevention plan under art. I.2-8.","evidenceIds":["e1"]},"action":{"text":"Submit the written global prevention plan to the Committee for its advice before each change or adaptation of the plan.","evidenceIds":["e1"]},"conditions":[{"text":"'Committee' means the Committee for prevention and protection at work; where there is none, the union delegation; where there is none, the workers themselves, in accordance with art. 53 of the Welfare Act (art. I.1-3, 14°).","evidenceIds":["e5","e6"]},{"text":"Book I title 2 applies generally to every employer, without prejudice to specific obligations in other books and titles (art. I.2-1).","evidenceIds":["e7"]},{"text":"Art. I.2-10 also requires the employer to involve the hierarchical line and the prevention services in preparing, programming, implementing and evaluating the dynamic risk management system, the written global prevention plan and the written annual action plan, and to consult the Committee.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Before each change or adaptation of the written plan; the Code entered into force on 12 June 2017.","evidenceIds":["e1","e4"]}],"limitations":["Passages cited: p-8f35528d4fc493630fc20167 (art. I.2-10), p-0701321eb9b851f63a8831d9 (art. I.1-3, 14°), p-8a3636769b4459be5e788ee2 (art. I.2-1), p-bb19f0c489db9f3087b57d4d (title note).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The duty to draw up the plan is lk-b6ed1c1e-e521-4683-881b-4b87dbec74a4; the annual action plan and its Committee deadline (art. I.2-10, fourth and fifth sentences) are lk-a68dcbb8-3d01-401d-8cdb-e9088297ea4f. How the employer follows up the Committee's advice is governed by art. II.7-19 (not restated here). The general involvement and consultation sentences of art. I.2-10 are recorded as context, not as separate records.","LR5 improvement 2026-12-12: split from the compound record lk-bb53e316-73bf-4550-b803-712aa45005dd (see that record); this record states the art. I.2-10 prior-advice duty, triggered by each change or adaptation, and adds the art. I.1-3, 14° fallback for small employers without a Committee. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb53e316-73bf-4550-b803-712aa45005dd","evidenceIds":["e1"],"note":"Atomic successor: the art. I.2-10 duty to submit each change of the written plan for the Committee's prior advice."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. I.2-10, Art. I.1-3, Art. I.2-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2ea41258-8fb8-4e69-b647-d80d6cc4888e

- inputSha256: `8060b7237c597ff7bf07903e34ba7f9ca79465138461316756a4786518fe19ce`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-8f35528d4fc493630fc20167 (context), wellbeing-at-work-code-2017/p-3fc67eed0a3aa60eeebd906a (cited), wellbeing-at-work-code-2017/p-dd0d50b379299f39c100bd49 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ea41258-8fb8-4e69-b647-d80d6cc4888e","kind":"obligation","title":"The hierarchical line carries out the well-being policy: investigates accidents and incidents, checks work equipment and protective equipment, checks that tasks go to competent, trained workers, and organises the reception of every new worker with an experienced worker as guide, signing a document that the information and instructions were given (Code art. I.2-11)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3fc67eed0a3aa60eeebd906a","quote":"voeren, elk binnen hun bevoegdheid en op hun niveau, het beleid van de werkgever met betrekking tot het welzijn van de werknemers bij de uitvoering van hun werk uit."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3fc67eed0a3aa60eeebd906a","quote":"ongevallen en incidenten die zich op de arbeidsplaats hebben voorgedaan onderzoeken en maatregelen voorstellen om dergelijke ongevallen en incidenten te voorkomen;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3fc67eed0a3aa60eeebd906a","quote":"een effectieve controle uitoefenen op de arbeidsmiddelen, de collectieve en persoonlijke beschermingsmiddelen en de gebruikte stoffen en mengsels"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3fc67eed0a3aa60eeebd906a","quote":"controleren of de verdeling van de taken op een zodanige wijze geschiedt dat de verschillende taken worden uitgevoerd door werknemers die de daartoe vereiste bekwaamheid hebben en de vereiste opleiding en instructies hebben ontvangen;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3fc67eed0a3aa60eeebd906a","quote":"het onthaal van elke beginnende werknemer organiseren en een ervaren werknemer aanduiden die ermee belast is deze te begeleiden."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3fc67eed0a3aa60eeebd906a","quote":"tekent onder zijn naam een document waaruit blijkt dat in het kader van zijn taken bedoeld onder"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3fc67eed0a3aa60eeebd906a","quote":"de nodige inlichtingen en instructies werden verstrekt met betrekking tot het welzijn op het werk."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3fc67eed0a3aa60eeebd906a","quote":"waken over de naleving van de instructies die in toepassing van de wetgeving inzake het welzijn van de werknemers bij de uitvoering van hun werk moeten worden verstrekt;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3fc67eed0a3aa60eeebd906a","quote":"zich ervan vergewissen dat de werknemers de inlichtingen die zij gekregen hebben in toepassing van de wetgeving inzake het welzijn van de werknemers bij de uitvoering van hun werk goed begrijpen en in praktijk brengen;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Members of the hierarchical line (supervisors and managers), each within their competence and level.","evidenceIds":["e1"]},"action":{"text":"Investigate accidents and incidents and propose preventive measures; effectively check work equipment, collective and personal protective equipment and substances; check that tasks are assigned to workers with the required competence, training and instructions; ensure instructions are followed and understood; organise the reception of each new worker and designate an experienced worker to accompany him.","evidenceIds":["e2","e3","e4","e5","e8","e9"]},"conditions":[{"text":"The member of the hierarchical line designated to organise the reception signs, under his name, a document showing that the necessary well-being information and instructions were given.","evidenceIds":["e6","e7"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Relevance to Flie: an onboarding record signed by the supervisor and a check of a worker's qualifications against a task are natural office features; per AGENTS.md they would be off by default and would not replace the supervisor's own check. 'Beginnende werknemer' is not defined in this passage.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. I.2-11."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4b2344a6-d32a-4867-98a7-16c9261c50cc

- inputSha256: `5ec791d620dd0123f137710a820131dad7fdaa49e7611458081a07ff2dde07d8`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-a9da3ee6fa33518e97f69299 (context), wellbeing-at-work-code-2017/p-be8d3a87017a6faabd5ab53c (cited), wellbeing-at-work-code-2017/p-e090d76653949122e4e0272e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b2344a6-d32a-4867-98a7-16c9261c50cc","kind":"obligation","title":"Employer must give the hierarchical line and workers the information on risks and prevention measures at organisation, workstation-group and individual level, and on emergency procedures, serious and immediate danger, first aid, fire-fighting and evacuation (Code art. I.2-16)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-be8d3a87017a6faabd5ab53c","quote":"aan de werknemers alle informatie in verband met de risico's en de preventiemaatregelen die van toepassing zijn op het niveau van de organisatie in zijn geheel"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-be8d3a87017a6faabd5ab53c","quote":"Hij geeft hen eveneens de nodige informatie betreffende de noodprocedures en inzonderheid met betrekking tot de maatregelen die moeten worden genomen in geval van ernstig en onmiddellijk gevaar, en met betrekking tot de eerste hulp, de brandbestrijding en de evacuatie van de werknemers."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-be8d3a87017a6faabd5ab53c","quote":"<KB 2024-05-12/20, art. 8, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-be8d3a87017a6faabd5ab53c","quote":"<KB 2024-05-12/20, art. 8, 029; Inwerkingtreding : 20-06-2024>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Give all information on risks and applicable prevention measures that members of the hierarchical line and workers need for their tasks or for protecting their own and others' well-being, and the necessary information on emergency procedures.","evidenceIds":["e2"]},"timing":[{"text":"'Hun welzijn' wording from the royal decree of 12 May 2024, in force 20 June 2024.","evidenceIds":["e3"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","No form or language requirement is stated in this article. Site information (emergency contacts, assembly point, first-aiders) could be shown with a site in Flie; showing it does not prove the information was given.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. I.2-16. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-012da4b2-79cf-4f32-9da0-86aa256e502c

- inputSha256: `173b484eb6bec464a9568e2e5eee70f7ffbdb507c402b196784d0f06eaea40a1`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-63ef3bb4b25786522038ba19 (context), wellbeing-at-work-code-2017/p-a2ffa2118c7b2dfe71e0d9e0 (cited), wellbeing-at-work-code-2017/p-eeba4bf7d2a750aef1e48dd2 (cited), wellbeing-at-work-code-2017/p-99fce003013385e573d49fcf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-012da4b2-79cf-4f32-9da0-86aa256e502c","kind":"obligation","title":"During a declared epidemic emergency and for two months after it, the employer takes in time appropriate special prevention measures after the advice of the competent prevention adviser(s) (presumed taken when it follows the FPS Generic Guide with any sector additions; other measures must be shown to give at least equivalent protection), informs the workers and gives them training and instructions, and informs third parties and other persons present at the workplace (Code art. I.2-27 §§ 1, 3, 5 and 6)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2ffa2118c7b2dfe71e0d9e0","quote":"In geval van een epidemie of pandemie neemt de werkgever tijdig de bijzondere en passende preventiemaatregelen"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-eeba4bf7d2a750aef1e48dd2","quote":"De werkgever informeert ook tijdig derden en de andere personen die aanwezig zijn op de arbeidsplaats over de geldende preventiemaatregelen."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-eeba4bf7d2a750aef1e48dd2","quote":"en na advies van de bevoegde preventieadviseur(s), neemt de werkgever de passende bijzondere preventiemaatregelen bedoeld in dit artikel"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-eeba4bf7d2a750aef1e48dd2","quote":"De werkgever informeert de werknemers tijdig over de geldende preventiemaatregelen en verschaft hen de vereiste opleiding en instructies."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2ffa2118c7b2dfe71e0d9e0","quote":"zolang de epidemische noodsituatie door de Koning is afgekondigd"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2ffa2118c7b2dfe71e0d9e0","quote":"Tijdens een periode van 2 maanden die volgt op het einde van de epidemische noodsituatie"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2ffa2118c7b2dfe71e0d9e0","quote":"maatregelen bij contact met derden, inzonderheid met externen, bij werken met werknemers van buitenaf of met meerdere werkgevers op eenzelfde arbeidsplaats"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-eeba4bf7d2a750aef1e48dd2","quote":"wordt vermoed de bijzondere preventiemaatregelen te hebben genomen"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-eeba4bf7d2a750aef1e48dd2","quote":"moet hij kunnen aantonen dat deze andere maatregelen minstens een gelijkwaardig niveau van bescherming bieden."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-eeba4bf7d2a750aef1e48dd2","quote":"<Ingevoegd bij KB 2022-02-21/03, art. 2, 019; Inwerkingtreding : 07-03-2022>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2ffa2118c7b2dfe71e0d9e0","quote":"door de werkgever na advies van de preventieadviseur-arbeidsarts"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2ffa2118c7b2dfe71e0d9e0","quote":"gebeurt de terugkeer naar een vorige fase volgens dezelfde procedure en door dezelfde bevoegde instantie als bij het activeren van een fase"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-eeba4bf7d2a750aef1e48dd2","quote":"met inachtneming van de geldende regels van het sociaal overleg in de onderneming"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2ffa2118c7b2dfe71e0d9e0","quote":"neemt de werkgever minstens de bijzondere en passende preventiemaatregelen die gelden tijdens fase 1"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2ffa2118c7b2dfe71e0d9e0","quote":"bij offsite werkzaamheden op werven, openbaar domein, parken en wegen"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-eeba4bf7d2a750aef1e48dd2","quote":"<Ingevoegd bij KB 2022-02-21/03, art. 2, 019; Inwerkingtreding : 07-03-2022>"}],"actor":{"text":"The employer, with respect to its workers and the other persons present at the workplace.","evidenceIds":["e1"]},"action":{"text":"Take in time appropriate special prevention measures, adapted to the concrete working conditions, after the advice of the competent prevention adviser(s) and with respect for the rules of social consultation in the undertaking; inform the workers in time of the measures in force and give them the required training and instructions; inform third parties and other persons present at the workplace in time of the measures in force.","evidenceIds":["e1","e3","e13","e4","e2"]},"conditions":[{"text":"Applies while the King has declared an epidemic emergency under art. 3 of the Act of 14 August 2021; during the two months after the emergency ends, the employer takes at least the phase 1 measures.","evidenceIds":["e5","e6","e14"]},{"text":"The measures include measures for contacts with third parties, work with outside workers or several employers at one workplace, and off-site work on sites, the public domain, parks and roads (§ 2, 4°).","evidenceIds":["e7","e15"]},{"text":"The measures vary by phase (§ 3): phases 2 and 3 are activated in the undertaking by the employer after the advice of the prevention adviser-occupational physician, for a sector by a protocol of the competent joint committee, or by the competent authority; a return to an earlier phase follows the same procedure and authority. The content of each phase is not modelled here.","evidenceIds":["e11","e12"]},{"text":"Presumption of compliance, not a prerequisite of the duty: an employer that takes the measures of the Generic Guide, with any sector additions, is presumed to have taken the special measures; an employer taking other measures must be able to show that they give at least an equivalent level of protection.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Inserted by the royal decree of 21 February 2022, in force 7 March 2022.","evidenceIds":["e10"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 15 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","§§ 1 to 4 are in passage p-a2ffa2118c7b2dfe71e0d9e0 and §§ 5 to 7 in p-eeba4bf7d2a750aef1e48dd2. Whether an epidemic emergency is declared on any date was not checked; none is assumed.","The duty of the employer, the workers and other persons present to apply the measures in force (§ 7) is stated in lk-fc02233a-5d60-4288-b62a-f9fefa943008.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w5-2032-imp): split from the compound record lk-d947128d-aa98-48b0-a707-7a8e5093c464, which two blind Opus initial reviews (run-lr5-opus-w5-2032-a and -b) found bundled the employer's duties under §§ 1, 5 and 6 with the separate § 7 duty of employer, workers and other persons present; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d947128d-aa98-48b0-a707-7a8e5093c464","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-03-07","evidenceIds":["e16"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. I.2-27. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### welfare-act-1996 p-692737ce463eba701069fc8a (cited by lk-5e0cc674-6598-444e-849a-e37d8093a8d4)

```text
Art. 10. <W 2007-06-03/81, art. 88, 017; Inwerkingtreding : 02-08-2007> § 1. De aannemers en, in voorkomend geval, de onderaannemers die werkzaamheden komen uitvoeren in de inrichting van een werkgever, zijn ertoe gehouden :
1° hun verplichtingen inzake het welzijn van de werknemers bij de uitvoering van hun werk die eigen zijn aan de inrichting waar zij werkzaamheden komen uitvoeren, na te leven en te doen naleven door hun onderaannemers;
2° de informatie, bedoeld in artikel 9, § 1, 1°, aan hun werknemers en onderaannemer(s) te verstrekken;
3° aan de werkgever bij wie zij werkzaamheden zullen uitvoeren de nodige informatie te verstrekken over de risico's eigen aan die werkzaamheden;
4° hun medewerking te verlenen aan de coördinatie en samenwerking bedoeld in artikel 9, § 1, 4°;
§ 2. De aannemers en, in voorkomend geval, de onderaannemers hebben ten aanzien van hun onderaannemers dezelfde verplichtingen als de werkgever in toepassing van artikel 9, § 2 heeft ten aanzien van de aannemers.
```

### welfare-act-1996 p-12e548b4d097c35210f843b0 (cited by lk-5e0cc674-6598-444e-849a-e37d8093a8d4)

```text
Art. 11. <W 2007-06-03/81, art. 88, 017; Inwerkingtreding : 02-08-2007> In afwijking van de artikelen 9, § 2, 2°, b) en 10, § 2, kan een aannemer of, in voorkomend geval, een onderaannemer met de werkgever in wiens inrichting hij werkzaamheden komt uitvoeren overeenkomen dat deze laatste in naam en voor rekening van de aannemer of onderaannemer zorgt voor de naleving van de maatregelen inzake het welzijn van de werknemers bij de uitvoering van hun werk eigen aan de inrichting.
```

### welfare-act-1996 p-0dc46fa3b4f003fef2802e07 (context by lk-5e0cc674-6598-444e-849a-e37d8093a8d4)

```text
Art. 12. <W 2007-06-03/81, art. 88, 017; Inwerkingtreding : 02-08-2007> § 1. De Koning kan :
1° de verplichtingen van de artikelen 9 en 10 toepasselijk verklaren op de werkgever in wiens inrichting werkzaamheden worden uitgevoerd door werkgevers of zelfstandigen, zonder dat zij met eerstgenoemde werkgever een overeenkomst hebben gesloten en op die werkgevers of zelfstandigen, wanneer deze werkzaamheden worden uitgevoerd in gelijkaardige omstandigheden als deze bedoeld in de artikelen 9 en 10;
2° de wijze bepalen waarop de in de artikel 9, § 1, 1° en artikel 10, § 1, 2° en 3° bedoelde informatie wordt verstrekt;
3° de nadere regels betreffende de coördinatie en de samenwerking vaststellen;
4° bepalen welke verplichtingen inzake het welzijn van de werknemers bij de uitvoering van hun werk eigen zijn aan de inrichting waarin de aannemers en, in voorkomend geval, onderaannemers werkzaamheden uitvoeren;
5° de verplichtingen van de werkgevers in wier inrichting aannemers en, in voorkomend geval, onderaannemers werkzaamheden uitvoeren en de verplichtingen van deze aannemers en onderaannemers nader bepalen.
§ 2. De Koning kan tevens bepalen onder welke voorwaarden en volgens welke nadere regels de in artikel 9, § 1, bedoelde werkgevers zelf de werknemers van de aannemers en onderaannemers informeren en opleiden.
§ 3. De wijze waarop de informatie wordt verstrekt bedoeld in § 1, 2°, de nadere regels bedoeld in § 1, 3°, of de voorwaarden bedoeld in § 2, kunnen worden vastgesteld, voor de werkgevers waarop de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités van toepassing is, bij een in een paritair comité of in de Nationale Arbeidsraad gesloten collectieve arbeidsovereenkomst die door de Koning algemeen bindend verklaard is, en voor de andere werkgevers bij een overeenkomst gesloten tussen de organisaties die betrokken werkgevers en werknemers vertegenwoordigen en de minister bevoegd inzake het welzijn van de werknemers bij de uitvoering van hun werk.
§ 4. De Koning neemt de in §§ 1 en 2 bedoelde besluiten, wanneer zij van toepassing kunnen zijn op zelfstandigen, na advies van de minister tot wiens bevoegdheid de middenstand behoort.
Afdeling 2. <Ingevoegd bij W 2003-02-25/35, art. 2; Inwerkingtreding : 24-03-2003> - Werkzaamheden van de uitzendkrachten bij gebruikers.
```

### welfare-act-1996 p-6df9a80ffa65e9559281e9fc (cited by lk-5e0cc674-6598-444e-849a-e37d8093a8d4, lk-99800aae-214b-49a0-a41b-dca22df40ab8, lk-744a41ec-86d2-4a8c-9fd1-f9e313f4fdef, lk-d74305e6-b6df-4265-b0f9-9b6873030461)

```text
Art. 7. <W 2007-06-03/81, art. 87, 017; Inwerkingtreding : 02-08-2007> § 1. Verschillende ondernemingen of instellingen die bedrijvig zijn op eenzelfde arbeidsplaats waar werknemers werken, ongeacht of ze daar al dan niet zelf werknemers tewerkstellen, zijn ertoe gehouden :
1° samen te werken bij de uitvoering van de maatregelen met betrekking tot het welzijn van de werknemers bij de uitvoering van hun werk;
2° rekening houdend met de aard van hun werkzaamheden, hun optreden te coördineren met het oog op de bescherming tegen en de preventie van risico's voor het welzijn van de werknemers bij de uitvoering van hun werk;
3° elkaar wederzijds de nodige informatie te geven inzonderheid betreffende, naargelang het geval :
a) de risico's voor het welzijn alsmede de preventiemaatregelen en -activiteiten, voor elk type werkpost en/of elke soort functie en/of elke activiteit voor zover deze informatie relevant is voor de samenwerking of coördinatie;
b) de maatregelen welke zijn genomen voor de eerste hulp, de brandbestrijding en de evacuatie van de werknemers en de aangeduide personen die belast zijn met het in praktijk brengen van deze maatregelen.
§ 2. Verschillende ondernemingen of instellingen die bedrijvig zijn op aanpalende of naburige arbeidsplaatsen, gelegen in eenzelfde onroerend goed met gemeenschappelijke uitrustingen, toegangs-, evacuatie- of reddingsvoorzieningen, werken samen en coördineren hun optreden met betrekking tot het gebruik en desgevallend het beheer van deze uitrustingen en voorzieningen die een invloed kunnen hebben op de veiligheid en de gezondheid van de werknemers die op deze arbeidsplaatsen werken.
§ 3. De Koning kan de wijze waarop de in § 1, 3°, bedoelde informatie wordt verstrekt, bepalen.
Hij kan eveneens de nadere regels bepalen voor de in §§ 1 en 2 bedoelde samenwerking en coördinatie.
§ 4. De bepalingen van dit hoofdstuk zijn niet van toepassing wanneer de bepalingen van hoofdstuk IV of V van toepassing zijn.
HOOFDSTUK IV. - (Bijzondere bepalingen betreffende werkzaamheden uitgevoerd door ondernemingen van buitenaf of door uitzendkrachten.) <W 2004-12-27/30, art. 158, Inwerkingtreding : 01-01-2005>
Afdeling 1. (Werkzaamheden van werkgevers of zelfstandigen van buitenaf.) <W 2007-06-03/81, art. 88; Inwerkingtreding : 02-08-2007>
```

### welfare-act-1996 p-d0c2fe3c6d800b124d3f9be8 (cited by lk-5e0cc674-6598-444e-849a-e37d8093a8d4, lk-99800aae-214b-49a0-a41b-dca22df40ab8, lk-744a41ec-86d2-4a8c-9fd1-f9e313f4fdef, lk-d74305e6-b6df-4265-b0f9-9b6873030461)

```text
Art. 8. <W 2007-06-03/81, art. 88, 017; Inwerkingtreding : 02-08-2007> § 1. De bepalingen van deze afdeling zijn van toepassing op aannemers en onderaannemers die in de inrichting van een werkgever werkzaamheden uitvoeren, en op die werkgever zelf.
§ 2. Voor de toepassing van de bepalingen van deze afdeling wordt verstaan onder :
1° " inrichting " : de geografisch afgebakende plaats die deel uitmaakt van een onderneming of een instelling, en die onder de verantwoordelijkheid valt van een werkgever die er zelf werknemers tewerkstelt.
Worden met een inrichting gelijkgesteld, installaties die door een werkgever uitgebaat worden;
2° " aannemer " : een werkgever of zelfstandige van buitenaf die in de inrichting van een werkgever, voor diens rekening of met diens toestemming, werkzaamheden verricht conform een met deze laatste werkgever gesloten overeenkomst;
3° " onderaannemer " : een werkgever of zelfstandige van buitenaf die in het kader van de onder 2° bedoelde overeenkomst, werkzaamheden verricht in de inrichting van een werkgever op basis van een met een aannemer gesloten overeenkomst;
Voor de toepassing van de bepalingen van deze afdeling worden eveneens als onderaannemers beschouwd, werkgevers of zelfstandigen van buitenaf die in het kader van de onder vorig lid, 2° bedoelde overeenkomst, werkzaamheden verrichten in de inrichting van een werkgever op basis van een met een onderaannemer gesloten overeenkomst.
```

### welfare-act-1996 p-779f193527c02b276dc2b602 (cited by lk-5e0cc674-6598-444e-849a-e37d8093a8d4)

```text
Art. 9. <W 2007-06-03/81, art. 88, 017; Inwerkingtreding : 02-08-2007> § 1. De werkgever in wiens inrichting werkzaamheden worden uitgevoerd door aannemers en, in voorkomend geval, door onderaannemers, is ertoe gehouden :
1° de aannemers de nodige informatie te verstrekken ten behoeve van de werknemers van de aannemers en onderaannemers en ten behoeve van het overleg met betrekking tot de maatregelen bedoeld in 4°.
Deze informatie betreft inzonderheid :
a) de risico's voor het welzijn van de werknemers alsmede de beschermings- en preventiemaatregelen en -activiteiten, zowel voor de inrichting in het algemeen als voor elk type werkpost en/of elke soort functie of activiteit voor zover deze informatie relevant is voor de samenwerking of coördinatie;
b) de maatregelen welke zijn genomen voor de eerste hulp, de brandbestrijding en de evacuatie van werknemers en de aangewezen werknemers die belast zijn met het in praktijk brengen van deze maatregelen;
2° zich ervan te vergewissen dat de in 1° bedoelde werknemers de passende opleiding en instructies inherent aan zijn bedrijfsactiviteit hebben ontvangen;
3° de gepaste maatregelen te treffen voor de organisatie van het aan zijn inrichting specifiek onthaal van de in 1° bedoelde werknemers en, in voorkomend geval, deze aan een lid van zijn hiërarchische lijn toe te vertrouwen;
4° het optreden van de aannemers en onderaannemers te coördineren en de samenwerking tussen deze aannemers en onderaannemers en zijn inrichting bij de uitvoering van de maatregelen inzake het welzijn van de werknemers bij de uitvoering van hun werk te verzekeren;
5° er zorg voor te dragen dat de aannemers hun verplichtingen inzake het welzijn van de werknemers bij de uitvoering van hun werk die eigen zijn aan zijn inrichting, naleven.
§ 2. De werkgever in wiens inrichting werkzaamheden worden uitgevoerd door aannemers en, in voorkomend geval, door onderaannemers, is ertoe gehouden :
1° elke aannemer te weren waarvan hij kan weten of vaststelt dat deze de verplichtingen opgelegd door deze wet en haar uitvoeringsbesluiten met het oog op de bescherming van de werknemers niet naleeft;
2° met elke aannemer een overeenkomst te sluiten waarin inzonderheid volgende bedingen zijn opgenomen :
a) de aannemer verbindt er zich toe zijn verplichtingen inzake het welzijn van de werknemers bij de uitvoering van hun werk die eigen zijn aan de inrichting waar hij werkzaamheden komt uitvoeren, na te leven en door zijn onderaannemers te doen naleven;
b) indien de aannemer zijn onder a) bedoelde verplichtingen niet of gebrekkig naleeft, kan de werkgever in wiens inrichting de werkzaamheden worden uitgevoerd, zelf de nodige maatregelen treffen, in de bij de overeenkomst bepaalde gevallen, op kosten van de aannemer;
c) de aannemer die een beroep doet op (een) onderaannemer(s) voor het uitvoeren van werkzaamheden in de inrichting van een werkgever, verbindt er zich toe om in de overeenkomst(en) met deze onderaannemer(s) de bedingen op te nemen zoals bedoeld onder a) en b), wat inzonderheid inhoudt dat hijzelf, indien de onderaannemer zijn onder a) bedoelde verplichtingen niet of gebrekkig naleeft, de nodige maatregelen kan treffen, in de bij de overeenkomst bepaalde gevallen, op kosten van de onderaannemer.
3° zelf, na ingebrekestelling van de aannemer, onverwijld de nodige maatregelen in verband met het welzijn van de werknemers bij de uitvoering van hun werk eigen aan de inrichting te treffen, indien de aannemer deze maatregelen niet neemt of zijn verplichtingen gebrekkig naleeft.
```

### welfare-act-1996 p-fd27312152f83e440c7424aa (context by lk-5e0cc674-6598-444e-849a-e37d8093a8d4, lk-99800aae-214b-49a0-a41b-dca22df40ab8)

```text
Art. 12quater. <Ingevoegd bij W 2003-02-25/35, art. 2; Inwerkingtreding : 24-03-2003> Elk uitzendbureau is ertoe gehouden te weigeren zijn uitzendkrachten ter beschikking te stellen van de gebruiker van wie hij kan weten dat deze zijn verplichtingen opgelegd door deze wet en door de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers en hun uitvoeringsbesluiten, ten aanzien van zijn uitzendkrachten niet naleeft.
De bepaling, als bedoeld in het eerste lid, doet geen afbreuk aan de verplichtingen die het uitzendbureau heeft ten aanzien van de uitzendkrachten krachtens deze wet en de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers en hun uitvoeringsbesluiten.
```

### welfare-act-1996 p-09168745a720e46dc0295782 (cited by lk-5e0cc674-6598-444e-849a-e37d8093a8d4, lk-99800aae-214b-49a0-a41b-dca22df40ab8)

```text
Art. 13. <W 2003-02-25/35, art. 3, 008; Inwerkingtreding : 24-03-2003> De bepalingen van hoofdstuk IV, Afdeling 1, zijn niet van toepassing op de tijdelijke of mobiele bouwplaatsen als bedoeld in hoofdstuk V.
HOOFDSTUK V. - Bijzondere bepalingen betreffende tijdelijke of mobiele bouwplaatsen.
Afdeling 1. - Inleidende bepalingen.
```

### welfare-act-1996 p-8c1d31203c99b5f9b2d28e56 (context by lk-5e0cc674-6598-444e-849a-e37d8093a8d4, lk-99800aae-214b-49a0-a41b-dca22df40ab8)

```text
Art. 14. Zijn betrokken bij de verplichtingen in verband met de werkzaamheden op tijdelijke of mobiele bouwplaatsen :
1° de opdrachtgever;
2° de bouwdirectie belast met het ontwerp en de personen aan wie zij bepaalde opdrachten in onderaanneming heeft toevertrouwd;
3° de bouwdirectie belast met de uitvoering;
4° de bouwdirectie belast met de controle op de uitvoering en de personen aan wie zij bepaalde opdrachten in onderaanneming heeft toevertrouwd;
5° de aannemer;
6° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk;
7° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk;
8° de werknemer.
Wanneer de opdrachten van de bouwdirectie belast met het ontwerp of van de bouwdirectie belast met de controle op de uitvoering geheel of gedeeltelijk worden uitgeoefend door een architect, bedoeld bij de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect, is deze architect ertoe gehouden de verplichtingen die krachtens deze wet en zijn uitvoeringsbesluiten worden opgelegd aan deze bouwdirecties na te leven.
```

### welfare-act-1996 p-d3b004e1ab151490adc1c667 (context by lk-99800aae-214b-49a0-a41b-dca22df40ab8, lk-73313a0c-13d8-46cb-ac3e-7db3486c5590, lk-cae3745b-3bc2-4571-87b1-69eaf73a44b0, lk-deb1178f-c50d-4c9d-a04a-fae77829c236, lk-744a41ec-86d2-4a8c-9fd1-f9e313f4fdef, lk-d74305e6-b6df-4265-b0f9-9b6873030461)

```text
Art. 6ter. [1 De werken bedoeld in artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vormen het voorwerp van een voorafgaande aangifte bij de daartoe door de Koning aangeduide overheid.
Deze aangifte gebeurt overeenkomstig de bepalingen van artikel 30bis van voormelde wet van 27 juni 1969 en de uitvoeringsbesluiten ervan.
De Koning kan eveneens bepalen in welke gevallen de aangifte met het oog op de veiligheid en gezondheid van de werknemers vereist is.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 3, 026; Inwerkingtreding : 01-01-2014>
HOOFDSTUK III. - (Bijzondere bepalingen betreffende tewerkstelling op eenzelfde arbeidsplaats of op aanpalende of naburige arbeidsplaatsen.) <W 2007-06-03/81, art. 86; Inwerkingtreding : 02-08-2007>
```

### welfare-act-1996 p-9092dcd55457169855a664aa (context by lk-37e7596d-6d0d-4fb4-aac2-5022abbda39f)

```text
§ 3. De Koning kan de in § 1 bedoelde algemene preventiebeginselen nader omschrijven en nader uitwerken met toepassing van of ter voorkoming van specifieke risicosituaties.
```

### welfare-act-1996 p-5c984489b05c2b8df2b5ed20 (cited by lk-37e7596d-6d0d-4fb4-aac2-5022abbda39f, lk-73313a0c-13d8-46cb-ac3e-7db3486c5590, lk-cae3745b-3bc2-4571-87b1-69eaf73a44b0, lk-deb1178f-c50d-4c9d-a04a-fae77829c236)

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

### welfare-act-1996 p-3ab1e924d89b64a881e5081a (cited by lk-37e7596d-6d0d-4fb4-aac2-5022abbda39f, lk-73313a0c-13d8-46cb-ac3e-7db3486c5590, lk-cae3745b-3bc2-4571-87b1-69eaf73a44b0, lk-deb1178f-c50d-4c9d-a04a-fae77829c236)

```text
Art. 6bis. <Ingevoegd bij W 2004-12-27/30, art. 157, Inwerkingtreding : 01-01-2005> Elke werkgever is verplicht om voor in zijn bedrijf verrichte sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen, een beroep te doen op een daartoe erkende onderneming.
Elke werkgever, die sloop- of verwijderingswerkzaamheden uitvoert waarbij belangrijke hoeveelheden asbest kunnen vrijkomen, moet, met het oog op de bescherming van de werknemers waarop hij een beroep doet voor het uitvoeren van die werken, erkend worden.
De Koning bepaalt de voorwaarden waaronder en de nadere regels volgens welke de ondernemingen bedoeld in het eerste lid en de werkgevers bedoeld in het tweede lid kunnen erkend worden, wat de technische bekwaamheden waarover men moet beschikken betreft om de werken uit te voeren, de beschermingsmiddelen voor de werknemers, alsook hun vorming en informatie.
De Koning kan, bij besluit overlegd in Ministerraad, de in het eerste en tweede lid bedoelde verplichting uitbreiden tot die gevallen waar het niet correct uitvoeren van zeer gespecialiseerde werkzaamheden aanleiding kan geven tot een ernstig probleem voor de werknemers.
```

### fps-asbestos-faq p-b8eb4932f08e16edabcc571c (context by lk-73313a0c-13d8-46cb-ac3e-7db3486c5590)

```text
De techniek van de eenvoudige handelingen mag onder meer worden toegepast bij de verwijdering van hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand (bijlage VI.3-2, A, 1° van de codex) en als kan voldaan worden aan de andere voorwaarden voor het gebruik van deze techniek.
Specifiek voor schroeven kan dat enkel als het over harde platen gaat en de schroeven eenvoudig kunnen losgedraaid worden zonder vezels in de omgeving te verspreiden. Bij verroeste schroeven en schroeven die blokkeren kan dit zeker niet. Enkel als men in de risicoanalyse kan aantonen dat deze techniek minder risico’s voor de werknemers meebrengt, kan dit toegepast worden.
Waarom werd de bepaling van “< 0,01 vezel/cm³ in de omgevingslucht” weggelaten voor eenvoudige handelingen?
Wegens de toenemende verwering van de bestaande asbestcementen toepassingen die inmiddels minimaal bijna 30 jaar oud zijn, zal de omgevingsconcentratie van minder dan 0,01 vezel/cm³ in een aantal gevallen niet meer gehaald kunnen worden. Dit neemt niet weg dat het nog altijd verplicht is om alle mogelijke middelen in te zetten om de vrijstelling van asbeststof, dus asbestvezels, zo laag als technisch mogelijk te houden.
Asbestverwijdering: De couveusezak-methode
Wat verstaat men onder "open lucht", betekent dit bijvoorbeeld werken uit te voeren zonder dak boven de werkplaats? Is een afdak waaronder zich een leiding bevindt, "open lucht"? Is een gebouw waar de gevel is verwijderd, "open lucht"?
Voor het verwijderen van isolatie rond leidingen die losgebonden asbest bevat, kan de couveusezak-methode worden toegepast in de open lucht (dus: in buitenlucht, onder de blote hemel) voor zover de gebruiksvoorwaarden, zoals vermeld in artikel VI.3-55 van de codex, worden vervuld. De bedoeling is dat de buitenlucht vrij spel heeft op de plaats van de verwijdering zodat er geen ophoping van vezels kan ontstaan bij incidenten met asbestzakken.
In gesloten ruimten mag de couveusezak-methode enkel worden toegepast indien dezelfde gebruiksvoorwaarden worden vervuld en indien uit de risicoanalyse volgt dat de toepassing van deze methode betere garanties biedt voor het welzijn van de werknemers dan de techniek van de hermetisch afgesloten zone.
De hermetisch afgesloten zone
Is het noodzakelijk dat de mensen na 2 uur uit de zone komen (heel de procedure moeten volgen), of kan er in zone een rustpauze worden ingelast en hoelang is deze dan?
Ja: geen enkele werknemer mag langer dan 2 uur ononderbroken in een hermetisch afgesloten zone werken. Men begint te werken binnen de zone vanaf het moment dat men de individuele beschermingsmiddelen draagt.
Onder bepaalde voorwaarden zijn echter uitzonderingen mogelijk. De preventieadviseur-arbeidsarts moet hiervoor dan wel een gunstig advies geven.
Soms wordt er als argument aangehaald dat het in de winter oncomfortabel is voor de werknemers om elke 2 uur een douche te nemen. Daarom willen wij er de aandacht op vestigen dat de douches aan bepaalde comfortregels moeten voldoen (b.v. de temperatuur van de douchecabine 22°C en de temperatuur van het water 36 tot 38°C).
Daarnaast moet er in dit verband altijd een procedure bestaan voor situaties van overmatige warmte of koude.
Kan er uitzonderlijk afgeweken worden van het plaatsen van een materiaalsas en mag het asbestafval bijgevolg in de hermetische zone bewaard worden tot na de vrijgave (visuele inspectie en vrijgavemetingen)?
Er moet, zoals de wetgeving het voorziet, altijd een afzonderlijke materiaalsas voorzien worden indien de techniek van de hermetische zone wordt toegepast (Bijlage VI.3-4 Punt 1.A,5°).
De inspecteurs van TWW kunnen in zeer specifieke gevallen geen gevolg verbinden aan het ontbreken van een materiaalsas, indien het aangetoond kan worden dat het om technische redenen niet mogelijk is om een materiaalsas te plaatsen en wanneer dit uitvoerig geargumenteerd is in het werkplan.
Wanneer in uitzonderlijke situaties het personeelssas toch dienst moet doen als materiaalsas, zal dat ook moeten blijken in de verslagen van de luchtmetingen. Opdat de metingen tijdens de werken representatief zouden zijn, dienen de handelingen waarbij het asbestafval en materiaal via het personeelssas naar binnen of naar buiten wordt gedragen inbegrepen te zijn in de periode waarin de metingen tijdens de werken vallen. Hiervoor zullen concrete afspraken moeten gemaakt worden tussen het erkende labo en de asbestverwijderaar.
In het werkplan moet ook beschreven staan op welke manier de “personeelsstroom” en de “materiaal/afvalstroom” tijdens de werken (strikt) gescheiden wordt.
Het asbestafval mag nooit in de hermetische zone gestapeld blijven op het moment van de visuele inspectie en van de vrijgavemeting.
```

### fps-asbestos-faq p-ce2aa2877a995d2315826527 (cited by lk-73313a0c-13d8-46cb-ac3e-7db3486c5590)

```text
Wat met de “semi-hermetische” zones? Hoe staat de welzijnsinspectie hier tegenover?
Titel 3 betreffende asbest van boek VI van de codex onderscheidt maar drie technieken voor asbestverwijdering: eenvoudige handelingen, couveusezak of hermetisch afgesloten zone. Het begrip semi-hermetische zone komt hierin niet voor en wordt niet als dusdanig aanvaard.
Indien deze techniek gebruikt wordt als bijkomende collectieve preventiemaatregel (isolering) is dit vanzelfsprekend niet verboden. Maar het mag natuurlijk niet gebruikt worden als rechtvaardiging om onveilige werkmethoden toe te passen of inspecteurs de toegang tot de werkplaats te ontzeggen.
Voor herstel ‑ of onderhoudswerkzaamheden waarbij verwacht wordt dat, ondanks preventieve technische maatregelen, de grenswaarde kan worden overschreden, bepaalt titel 3 dat wanneer de werkzaamheden in een afgesloten ruimte plaatsvinden, deze ruimte luchtdicht moet worden gemaakt en mechanisch moeten worden geventileerd door middel van extractie. Let wel: deze maatregel is echter niet dezelfde als een hermetisch afgesloten zone bij asbestverwijdering: voor deze laatste wordt in titel 3 een uitgebreider en technisch specifieker kader vastgelegd. Natuurlijk kan dit kader ook worden toegepast in het kader van herstel ‑ of onderhoudswerken.
Ondernemingen die asbest verwijderen
Is een Tijdelijke Maatschap tussen 2 of meerdere asbestverwijderaars mogelijk?
Ja: Maar alle ondernemingen die asbestverwijdering doen moeten wel erkend zijn of op de lijst eenvoudige handelingen staan. Als meerdere ondernemingen, erkend en/of opgenomen in de lijst, op eenzelfde werf werkzaam zijn (in om het even welke samenwerkingsvorm), moeten de zones en taken van elke onderneming duidelijk afgebakend zijn. Wanneer meerdere erkende ondernemingen op dezelfde werf actief zijn, moet bovendien elke erkende onderneming een eigen werfleider inzetten.
Kan een sloopbedrijf dat enkel geregistreerd is voor eenvoudige handeling, maar een contract heeft inclusief werken in hermetische zone, deze werken uitgeven in onderaanneming aan een erkende asbestverwijderaar?
Neen, een werkgever-opdrachtgever moet voor de verwijdering van asbest in hermetische zone een beroep doen op een erkende onderneming (art. 6bis van de welzijnswet). Als een erkende onderneming een beroep doet op onderaanneming moet de onderaannemer eveneens een erkende onderneming zijn.
Dienen zelfstandige ondernemingen, waarbij de zelfstandig aannemer, zelf de sloop- en verwijderingswerken van asbest of asbesthoudende materiaal uitvoert, zonder hiervoor beroep te doen op werknemers eveneens te zijn erkend overeenkomstig titel 4 van boek VI van de codex? Idem voor wat het uitvoeren van de eenvoudige handelingen betreft, die door de zelfstandig aannemer zelf worden uitgevoerd zonder hiervoor beroep te doen op werknemers. Dient deze zelfstandig aannemer te zijn opgenomen in de lijst bedoeld in art. VI.4-23?
Het antwoord op deze vraag is ja, in zoverre deze werken betrekking hebben op plaatsen waar werknemers, worden of kunnen worden blootgesteld aan asbest.
Immers voor wat sloop en verwijderingswerken betreft, (waarbij belangrijke hoeveelheden asbest kunnen vrijkomen) stelt artikel 6bis van de welzijnswet in samenhang met artikel VI.3-50 van de Codex dat deze ondernemingen moeten erkend zijn overeenkomstig hoofdstuk I van titel 4 van boek VI en waarbij het toepassingsgebied van titel 3 inzake asbest eveneens van toepassing gemaakt wordt op erkende en op de in de lijst opgenomen ‘ondernemingen’, onafgezien of deze ondernemingen ressorteren onder het reguliere toepassingsgebied van werkgevers, die werknemers tewerkstellen.
Hetzelfde geldt voor ondernemingen die eenvoudige handelingen toepassen: uit art. VI.3-50, tweede lid, en het toepassingsgebied het toepassingsgebied van titel 3 van boek VI volgt dat een zelfstandig verwijderaar die eenvoudige handelingen toepast op de desbetreffende lijst zal moeten zijn opgenomen, wil de zelfstandig aannemer deze werken uitvoeren op plaatsen waar werknemers worden of kunnen worden blootgesteld.
Hierbij is het van belang dat deze mogelijke blootstelling van werknemers, niet alleen betrekking heeft op de werknemers, die zich simultaan op de arbeidsplaats zouden kunnen bevinden op het moment van de verwijderingswerken, doch ook op werknemers die na de verwijderingswerken, werkzaamheden zouden verrichten
Dit gebeurt in uitvoering van artikel 15 van Richtlijn (EU) 2023/2668, dat ondernemingen – ongeacht of zij personeel hebben – verplicht om vóór de start van sloop- of asbestverwijderingswerkzaamheden een vergunning van de bevoegde autoriteit te verkrijgen.
Enkele voorbeelden ter illustratie:
Een zelfstandig verwijderaar, die bij een particulier een asbesthoudend dak verwijdert, waarna eveneens een zelfstandig dakwerker, zonder tussenkomst van personeel, een nieuw dak legt: opname van de zelfstandig verwijderaar eenvoudige handelingen op de lijst is niet verplicht.
De dakwerken werden uitgevoerd door dezelfde zelfstandige verwijderaar, doch bijgestaan door één of meerdere van zijn werknemers: verplichte opname op de lijst en moet zich uiteraard ook strikt aan de bepalingen van titel 3 van boek VI houden.
Diezelfde verwijderaar gaat de stal van een zelfstandige landbouwer zonder personeel in dienst verwijderen, waarna een nieuw dak wordt gelegd, waarvoor beroep gedaan wordt op 3 onderscheiden aannemers voor respectievelijk het dak-, zink- en schrijnwerk, waarbij het werk telkens door ploegen van 2 werknemers worden uitgevoerd: verplichte opname op de lijst.
Hoe kan een zelfstandig asbestverwijderaar zonder personeel weten of er na de werken nog werknemers op de werf zullen komen?
```

### fps-asbestos-faq p-b14af07954ba181225daf47c (context by lk-73313a0c-13d8-46cb-ac3e-7db3486c5590, lk-64c686ca-3ed1-4067-ba0e-c794d5f7b280)

```text
Eerst en vooral: deze vraag is breder dan louter werken met asbest (ze geldt in feite voor alle tijdelijke en mobiele bouwplaatsen): hoe kan een zelfstandige aannemer zonder personeel weten of er nog actoren op de werf komen?
Een goede eerste stap is altijd om aan de opdrachtgever te vragen of de asbestverwijdering deel uitmaakt van een groter project.
Bijvoorbeeld: wanneer een asbesthoudend dak wordt verwijderd, is het logisch dat er daarna een nieuw dak moet worden geplaatst.
De asbestverwijderaar kan dus informeren wie dat nieuwe dak zal plaatsen en of daarbij werknemers worden ingezet. Wanneer alle werken tot één project behoren én er na de asbestverwijdering nog werknemers aanwezig zullen zijn, is Titel 3 van toepassing.
Bovendien, als het zou gaan om sloopwerken van asbest aan een bouwwerk, hebben wij onmiddellijk te maken met een tijdelijke mobiele bouwplaats. Wanneer meerdere aannemers op zo’n bouwplaats actief zijn, tegelijk of na elkaar, moet er een veiligheidscoördinator aangesteld worden, zeker als er werknemers aanwezig zullen zijn. De veiligheidscoördinator zal contact opnemen met de asbestverwijderaar en hem informeren dat er nog werknemers op de werf zullen aanwezig zijn.
Een aannemer die met zijn personeel een nieuw dak komt leggen, zal trouwens ook op de hoogte zijn van de reglementering inzake bouwplaatsen met alle mogelijke risico’s die zich daar kunnen voordoen. Die aannemer zal dan normaal gezien aan de opdrachtgever de vraag stellen wie het dak heeft verwijderd en of er asbest mee gemoeid was.
Dus, de asbestverwijderaar kan zelf de vraag stellen aan de opdrachtgever, bij alle soorten van asbestverwijdering, om zeker te zijn dat er niemand na hem komt of hij kan ervan op de hoogte gebracht worden door een andere partij op de werf.
Het is ook altijd een goede praktijk om de vraag schriftelijk te stellen en het antwoord bij te houden. Dat kan heel eenvoudig via een korte email tijdens de voorbereidingen van de werken. De opdrachtgever kan verklaren dat hij niet van plan is om nog andere werken te laten uitvoeren, of als wel, dat hij niet weet of de volgende aannemer personeel zal meenemen. Hij kan dan ook de contactgegevens van die aannemer doorgeven aan de asbestverwijderaar, dan kan hij zelf bij die persoon informeren .
Wat zijn de termijnen waarbinnen een aanvraag tot erkenning voor asbestverwijdering of een opname in de lijst voor eenvoudige handelingen behandeld worden?
Erkenning : de tijd tussen de indiening van een erkenningsaanvraag en de beslissing om de erkenning al dan niet toe te kennen, bedraagt gemiddeld 3 tot 6 maanden. Deze doorlooptijd is een schatting en hangt af van de volledigheid en complexiteit van de aanvraag.
Opname in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen : de tijd tussen de indiening van de melding en de opname in de lijst bedraagt gemiddeld enkele dagen.
Deze schattingen van doorlooptijd kan u op de website vinden in de procedures voor erkenning en opname in lijsten.
Opleiding
Hoe kan ik opgenomen worden in de lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering?
Via het formulier ‘Melding m.b.t. de opname in de lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering (DOCX, 115.89 KB)’. Vul dit formulier in en stuur het naar het adres dat op het formulier vermeld staat.
Voor werknemers die enkel “eenvoudige handelingen” uitvoeren is een opleiding van 8 uur voldoende; zijn er ook jaarlijkse bijscholingen? Moeten werknemers uit ander EU-landen eenzelfde opleiding volgen?
Jaarlijkse bijscholing is nodig.
Buitenlandse firma’s die in België werken moeten de Belgische regelgeving respecteren. Hun werknemers moeten dus ook de door de Belgische regelgeving verplichte opleiding volgen.
In het buitenland gevolgde opleidingen met equivalente inhoud zijn toegelaten, mits er een bijkomende opleiding wordt verstrekt over de Belgische reglementering (onder de vorm van een bijscholing).
Het koninklijk besluit van 19 december 2025 legt nieuwe eisen op met betrekking tot opleiding. Moeten mijn werknemers opnieuw een basisopleiding volgen, of – wanneer zij minder dan een jaar geleden een bijscholing hebben gevolgd – opnieuw een bijscholing?
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-b12e968de7823b910b833661 (context by lk-73313a0c-13d8-46cb-ac3e-7db3486c5590)

```text
Art. 42. In artikel VI.4-3 van dezelfde codex worden volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "deze titel" vervangen door de woorden "dit hoofdstuk" en worden de woorden "waarbij belangrijke hoeveelheden asbest kunnen vrijkomen," opgeheven;
2° het tweede lid wordt opgeheven.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-e64752d0d4feb172021e1518 (cited by lk-73313a0c-13d8-46cb-ac3e-7db3486c5590)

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

### asbestos-codex-amendment-royal-decree-2025-12-19 p-a43792f916423326cfcca3d4 (context by lk-73313a0c-13d8-46cb-ac3e-7db3486c5590)

```text
Art. 44. In artikel VI.4-5, § 1, van dezelfde codex worden de woorden "leidend ambtenaar" vervangen door de woorden "algemene directie".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-c06938d32ff8b3cbfe6790e3 (context by lk-73313a0c-13d8-46cb-ac3e-7db3486c5590)

```text
Art. VI.4-20.-. Sloop of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen mogen enkel worden uitgevoerd:
1° door ondernemingen die erkend zijn overeenkomstig de bepalingen van hoofdstuk I van deze titel;
2° door ondernemingen die voldoen aan de voorwaarden om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen en die opgenomen zijn in de lijst bedoeld in artikel VI.4-23.
In afwijking van het eerste lid, mogen werkgevers die uitsluitend in hun eigen onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen willen uitvoeren, deze werkzaamheden uitvoeren als zij voldoen aan de voorwaarden bedoeld in afdeling 2 en dit melden aan de algemene directie HUA. Deze werkgevers mogen deze werkzaamheden niet bij derden uitvoeren en worden niet opgenomen op de lijst bedoeld in artikel VI.4-23.
Afdeling 2. - Voorwaarden om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-f16021452b9061c6423efdf5 (cited by lk-73313a0c-13d8-46cb-ac3e-7db3486c5590)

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

### asbestos-codex-amendment-royal-decree-2025-12-19 p-8bd8a4a0eb6c2ae3d6b1a350 (context by lk-73313a0c-13d8-46cb-ac3e-7db3486c5590)

```text
Art. VI.4-22.-. De onderneming houdt alle documenten, stukken en bewijzen waaruit blijkt dat aan de voorwaarden bedoeld in dit hoofdstuk is voldaan, ter beschikking van de met het toezicht belaste ambtenaren. De algemene directie HUA en de algemene directie TWW kunnen bij de onderneming te allen tijde deze documenten, stukken en bewijzen opvragen.
Afdeling 3. - Procedure om te worden opgenomen in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-0cc1987e56eea22086438cbd (context by lk-73313a0c-13d8-46cb-ac3e-7db3486c5590)

```text
Art. 63. In de bijlage VI.3-4 van dezelfde codex, vervangen bij dit besluit, wordt de zin "Voor metingen uitgevoerd volgens de norm NBN T96-102 bedraagt de minimum monsternemingsduur vier uur en het minimaal aangezogen volume 0,48 kubieke meter." telkens opgeheven met ingang van 21 december 2027.
HOOFDSTUK VI. - Inwerkingtreding
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-045c78685d1a0fd3205db4b9 (cited by lk-73313a0c-13d8-46cb-ac3e-7db3486c5590)

```text
Art. 64. Dit besluit treedt in werking op 22 december 2025.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-1c0597f8381199cfb901d061 (context by lk-73313a0c-13d8-46cb-ac3e-7db3486c5590)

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

### asbestos-codex-amendment-royal-decree-2025-12-19 p-660f71dbe15d7ccba0ab2768 (context by lk-73313a0c-13d8-46cb-ac3e-7db3486c5590)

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

### asbestos-codex-amendment-royal-decree-2025-12-19 p-8e061aaeb0b8b2b35102ca90 (cited by lk-73313a0c-13d8-46cb-ac3e-7db3486c5590)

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

### asbestos-codex-amendment-royal-decree-2025-12-19 p-7bd2a642b9440042f2fe8897 (context by lk-73313a0c-13d8-46cb-ac3e-7db3486c5590)

```text
Inhoudstafel
HOOFDSTUK I. - Inleidende bepaling
```

### wellbeing-at-work-code-2017 p-19e1f3f34c95ff810de28a55 (context by lk-cae3745b-3bc2-4571-87b1-69eaf73a44b0, lk-deb1178f-c50d-4c9d-a04a-fae77829c236)

```text
Art. VI.3-49. In toepassing van de bepalingen van de artikelen VI.3-22, VI.3-23, VI.3-36 en VI.3-37 verstrekt hij aan de werknemers inlichtingen over de aard en het verloop van de werken en de specifieke bescherming in elk stadium ervan. Deze inlichtingen zijn in een schriftelijk document voor de werknemers beschikbaar.
HOOFDSTUK X. - Specifieke technische preventiemaatregelen bij sloop- en verwijderingswerken van asbest of asbesthoudend materiaal
Afdeling 1. - Organisatie van de werkzaamheden
```

### wellbeing-at-work-code-2017 p-16f8037e5e50330c83281713 (cited by lk-cae3745b-3bc2-4571-87b1-69eaf73a44b0, lk-deb1178f-c50d-4c9d-a04a-fae77829c236)

```text
Art. VI.3-50.De sloop- en verwijderingswerken van asbest of asbesthoudend materiaal worden slechts uitgevoerd door ondernemingen die erkend zijn overeenkomstig titel 4 van dit boek.
[1 In afwijking van het bepaalde in het eerste lid, kunnen de eenvoudige handelingen, bedoeld in artikel VI.3-54, eveneens worden uitgevoerd door ondernemingen die opgenomen zijn in de lijst bedoeld in artikel VI.4-23, evenals door de werkgevers bedoeld in artikel VI.4-20 tweede lid, onder de aldaar vermelde voorwaarden.]1
----------
(1)<KB 2025-12-19/29, art. 26, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-411569aeacdc4f6bc15666f7 (context by lk-cae3745b-3bc2-4571-87b1-69eaf73a44b0, lk-deb1178f-c50d-4c9d-a04a-fae77829c236)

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

### wellbeing-at-work-code-2017 p-ac97b1ac5ba49c1cc99468f5 (context by lk-cae3745b-3bc2-4571-87b1-69eaf73a44b0, lk-deb1178f-c50d-4c9d-a04a-fae77829c236)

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

### wellbeing-at-work-code-2017 p-775d59d5ebdc98a4f22612b5 (cited by lk-cae3745b-3bc2-4571-87b1-69eaf73a44b0, lk-deb1178f-c50d-4c9d-a04a-fae77829c236)

```text
Art. VI.3-54.[1 De techniek van de eenvoudige handelingen zijn methodes van verwijdering van asbest of asbesthoudend materiaal die uitsluitend mogen worden toegepast voor de gevallen bedoeld in bijlage VI.3-2, A.]1
Hierbij worden steeds de preventiemaatregelen, zoals bedoeld in bijlage VI.3-2, B, in acht genomen.
----------
(1)<KB 2025-12-19/29, art. 27, 033; Inwerkingtreding : 22-12-2025>
Afdeling 4. - De Couveusezak-methode
```

### wellbeing-at-work-code-2017 p-575b3a7fbd7b03203d831793 (context by lk-cae3745b-3bc2-4571-87b1-69eaf73a44b0, lk-deb1178f-c50d-4c9d-a04a-fae77829c236)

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

### wellbeing-at-work-code-2017 p-815fa7730379833a757b4fd9 (context by lk-cae3745b-3bc2-4571-87b1-69eaf73a44b0, lk-deb1178f-c50d-4c9d-a04a-fae77829c236)

```text
Art. VI.4-19. [1 Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1� de techniek van de eenvoudige handelingen: de techniek bedoeld in artikel VI.3-54;
2� soorten asbesthoudende materialen en hun toepassingen: soorten asbesthoudende materialen en hun toepassingen, bedoeld in de niet-limitatieve lijst in bijlage VI.4-3.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-72e97cdb7fbaa679f6b0c058 (cited by lk-cae3745b-3bc2-4571-87b1-69eaf73a44b0, lk-deb1178f-c50d-4c9d-a04a-fae77829c236)

```text
Art. VI.4-20. [1 Sloop of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen mogen enkel worden uitgevoerd:
1� door ondernemingen die erkend zijn overeenkomstig de bepalingen van hoofdstuk I van deze titel;
2� door ondernemingen die voldoen aan de voorwaarden om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen en die opgenomen zijn in de lijst bedoeld in artikel VI.4-23.
In afwijking van het eerste lid, mogen werkgevers die uitsluitend in hun eigen onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen willen uitvoeren, deze werkzaamheden uitvoeren als zij voldoen aan de voorwaarden bedoeld in afdeling 2 en dit melden aan de algemene directie HUA. Deze werkgevers mogen deze werkzaamheden niet bij derden uitvoeren en worden niet opgenomen op de lijst bedoeld in artikel VI.4-23.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
Afdeling 2. [1 - Voorwaarden om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-26b62002128c9ed1198f9185 (context by lk-cae3745b-3bc2-4571-87b1-69eaf73a44b0, lk-deb1178f-c50d-4c9d-a04a-fae77829c236)

```text
Art. VI.4-21. [1 Om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen, voldoet de onderneming aan de volgende voorwaarden:
1� een onderneming zijn, opgericht in overeenstemming met de Belgische wetgeving of met die van een andere lidstaat van de Europese Economische Ruimte en haar hoofdzetel binnen ��n van de lidstaten hebben;
2� beschikken over de technische en organisatorische onderlegdheid om het referentieel te kunnen naleven bedoeld in bijlage VI.4-2, wat betreft de techniek van de eenvoudige handelingen, gericht op de door de onderneming vermelde soorten asbesthoudende materialen en hun toepassingen;
3� zorgen voor een duurzame samenwerking met de personen waarop de onderneming een beroep doet. Deze wordt vermoed aanwezig te zijn indien de personen op wie de onderneming een beroep doet met deze onderneming verbonden zijn door een arbeidsovereenkomst van onbepaalde duur, of indien hun rechtspositie eenzijdig is geregeld door de overheid, of indien het gaat om de vennoten van de onderneming die opgenomen zijn in de melding bedoeld in artikel VI.4-23;
4� erover waken dat voor de sloop- of verwijderingswerkzaamheden alleen personen bedoeld in 3� worden ingezet die de basisopleiding en de jaarlijkse bijscholingen bedoeld in de artikelen VI.3-67 tot VI.3-72 gevolgd hebben;
5� kennis hebben van de wetgeving inzake welzijn op het werk, inzonderheid boek VI, titel 2 en 3 van deze codex en het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen;
6� over een vaste plaats beschikken waar de technische installaties, arbeidsmiddelen en PBM worden opgeslagen;
7� indien meerdere ondernemingen bedoeld in artikel VI.4-20 op eenzelfde werf werkzaam zijn, moeten de zones en taken van elke onderneming duidelijk afgebakend zijn;
8� geen beroep doen op ter beschikking gestelde werknemers, voor het uitvoeren van sloop- of verwijderingswerkzaamheden;
9� indien de op de lijst opgenomen of erkende onderneming een beroep doet op onderaanneming, moeten de onderaannemers eveneens op de lijst opgenomen zijn of erkend zijn;
10� de door de algemene directie TWW nodig geachte onderzoeken ondergaan betreffende het uitvoeren van de sloop- of verwijderingswerkzaamheden zoals opgegeven in de melding;
11� beschikken over een validering van de werkmethodes die opgenomen zijn in de melding bedoeld in artikel VI.4-23, binnen twee jaar na deze melding, met blootstellingsgegevens verkregen door metingen, uitgevoerd volgens de bepalingen van titel 3 van dit boek;]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-8662a5687d6e965715d351ce (context by lk-deb1178f-c50d-4c9d-a04a-fae77829c236)

```text
Art. VI.4-1.Voor de toepassing van [1 dit hoofdstuk]1 wordt verstaan onder :
1� de aanvrager : elke onderneming [1 ...]1, die een erkenning of een hernieuwing van erkenning aanvraagt om de in artikel 6bis, eerste en tweede lid van de wet bedoelde werkzaamheden te mogen uitvoeren;
2� sloop- of verwijderingswerkzaamheden : sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen;
3� soorten technieken voor sloop- of asbestverwijderingswerken : de technieken voor sloop - of asbestverwijderingswerken bedoeld in titel 3 van dit boek.
----------
(1)<KB 2025-12-19/29, art. 40, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-4f0a5af4af88f5c5d4aff43c (cited by lk-deb1178f-c50d-4c9d-a04a-fae77829c236)

```text
Art. VI.4-2.[1 De ondernemingen die sloop- of verwijderingswerkzaamheden uitvoeren zoals bedoeld in artikel 6bis, eerste en tweede lid van de wet, moeten beschikken over een erkenning overeenkomstig de voorwaarden en modaliteiten bepaald in dit hoofdstuk.
Werkgevers die uitsluitend erkend worden voor het uitvoeren van sloop- of verwijderingswerkzaamheden in hun eigen onderneming, mogen geen sloop- of verwijderingswerkzaamheden bij derden verrichten.]1
----------
(1)<KB 2025-12-19/29, art. 41, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-978a7f39c401646ab7c828c8 (context by lk-deb1178f-c50d-4c9d-a04a-fae77829c236)

```text
Art. VI.4-3.Enkel de ondernemingen erkend volgens de bepalingen van [2 dit hoofdstuk]2 mogen de benaming "Onderneming voor asbestverwijdering erkend door de [1 FOD Werkgelegenheid]1" dragen en sloop- of verwijderingswerkzaamheden [2 ...]2 verrichten.
[2 ...]2
----------
(1)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
(2)<KB 2025-12-19/29, art. 42, 033; Inwerkingtreding : 22-12-2025>
Afdeling 2. [1 - Erkenningsvoorwaarden]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### welfare-act-1996 p-bf01e4f270abdd14d1ea32d1 (context by lk-ae00e934-09d6-4380-9376-fcafc3df0624)

```text
Art. 94octies. <Ingevoegd bij W 2003-02-25/35, art. 5; Inwerkingtreding : 01-07-2003> De Koning bepaalt :
1° de voorwaarden waaraan de deskundigen moeten voldoen om hun functie te kunnen uitoefenen en opgenomen te worden in de lijst als bedoeld in artikel 94bis, 2°;
2° de nadere regelen voor de aanstelling van de deskundigen, bedoeld in artikel 94ter ;
3° de nadere regelen in verband met de opdrachten van de deskundigen, bedoeld in artikel 94quater ;
4° het bedrag van het honorarium als bedoeld in artikel 94quinquies, § 1;
5° de datum van inwerkingtreding van de bepalingen van dit hoofdstuk.
(6° de criteria waaraan het verslag, bedoeld in artikel 94ter, §§ 1 en 2, eerste lid, moet voldoen om als omstandig te worden beschouwd, alsook de wijze waarop het aan de in artikel 92bis, 2°, bedoelde ambtenaren wordt bezorgd;
7° de voorwaarden waaronder de in artikel 92bis, 2°, bedoelde ambtenaren een voorlopig verslag kunnen aanvaarden, zoals bepaald in artikel 94ter, § 3.) <W 2004-12-27/30, art. 166, 010; Inwerkingtreding : 01-01-2005>
Afdeling 7. - Aangifte van ernstige arbeidsongevallen. <Ingevoegd bij W 2004-12-27/30, art. 166, Inwerkingtreding : 01-01-2005>
```

### welfare-act-1996 p-b3e53353226c6835eeca06fd (cited by lk-ae00e934-09d6-4380-9376-fcafc3df0624)

```text
Art. 94nonies. (NOTA van Justel : in plaats van "nonies" zou het "novies" moeten zijn.) <Ingevoegd bij W 2004-12-27/30, art. 166, Inwerkingtreding : 01-01-2005> Elk ernstig arbeidsongeval dat aan de door de Koning vastgestelde criteria voldoet, moet onmiddellijk bij de in artikel 94bis, 2°, bedoelde ambtenaren worden aangegeven door de werkgever van het slachtoffer.
De Koning stelt eveneens de wijze vast waarop de in vorig lid bedoelde aangifte moet gebeuren.
HOOFDSTUK XII. - Slotbepalingen.
```

### welfare-act-1996 p-388743e58a22f1bc8bcdb98f (context by lk-ae00e934-09d6-4380-9376-fcafc3df0624)

```text
Art. 95.De Koning neemt de in deze wet bedoelde maatregelen na het inwinnen van het advies van de in artikel 44 bedoelde Hoge Raad, behalve de maatregelen bedoeld in de artikelen 49, 50, 51, 53, 56, 58 tot 60, 62, 63, 65, tweede lid, 66 en 76. Deze maatregelen neemt hij na het inwinnen van het advies van de Nationale Arbeidsraad.
[1 De Hoge Raad geeft zijn advies binnen zes maanden nadat hem dit gevraagd is. De minister die het advies vraagt in het kader van artikel 4, § 1, vierde lid, kan deze termijn beperken, met inachtneming van een minimumtermijn van 14 kalenderdagen. In andere spoedeisende gevallen kan de minister die het advies vraagt, deze termijn beperken tot twee maanden. Zodra deze termijnen verstreken zijn, mag er aan voorbijgegaan worden.]1
De Nationale Arbeidsraad geeft zijn advies binnen twee maanden nadat hem dit gevraagd is. Na het verstrijken van deze termijn mag er aan voorbijgegaan worden.
----------
(1)<W 2021-07-18/03, art. 33, 042; Inwerkingtreding : 01-07-2021>
```

### wellbeing-at-work-code-2017 p-9cf3691478be5d4e346367b6 (cited by lk-ae00e934-09d6-4380-9376-fcafc3df0624, lk-108078b3-fac7-4d31-a02e-d41ebea25fdf)

```text
Art. I.6-2. Als een ernstig arbeidsongeval in de zin van artikel 94bis, 1�, van de wet wordt beschouwd :
1� een arbeidsongeval dat aanleiding heeft gegeven tot de dood;
2� een arbeidsongeval waarvan het gebeuren in direct verband staat met een gebeurtenis die afwijkt van de normale uitvoering van het werk en die voorkomt op de lijst opgenomen als bijlage I.6-1, of met het voorwerp dat bij het ongeval betrokken is en dat voorkomt op de lijst opgenomen als bijlage I.6-2, en dat aanleiding heeft gegeven tot :
a) hetzij een blijvend letsel;
b) hetzij een tijdelijk letsel dat voorkomt op de lijst opgenomen als bijlage I.6-3.
Afdeling 2. - Aangifte van ernstige arbeidsongevallen
```

### wellbeing-at-work-code-2017 p-3f877ed8226495ca3167a7f1 (cited by lk-ae00e934-09d6-4380-9376-fcafc3df0624, lk-108078b3-fac7-4d31-a02e-d41ebea25fdf)

```text
Art. I.6-3.De ernstige arbeidsongevallen bedoeld in artikel I.6-2, 1� en 2�, a) worden door de werkgever van het slachtoffer onmiddellijk aangegeven bij de met het toezicht belaste ambtenaren overeenkomstig artikel 94nonies van de wet.
De kennisgeving gebeurt aan de hand van een technologisch geschikt middel met vermelding van de naam [1 en het ondernemingsnummer bij de Kruispuntbank van Ondernemingen]1 van de werkgever van het slachtoffer, de naam van het slachtoffer, de datum en de plaats van het ongeval en zijn vermoedelijke gevolgen en met een korte beschrijving van de omstandigheden.
----------
(1)<KB 2024-05-12/20, art. 43, 029; Inwerkingtreding : 20-06-2024>
Afdeling 3. - Onderzoek door de preventiediensten
```

### wellbeing-at-work-code-2017 p-9142c973ab519ae51f0a8330 (cited by lk-ae00e934-09d6-4380-9376-fcafc3df0624, lk-108078b3-fac7-4d31-a02e-d41ebea25fdf)

```text
Art. I.6-4. De persoon of de personen op wie de verplichtingen, bedoeld in artikel 94ter, � 1 en � 2, van de wet, rusten, brengen met toepassing van die wetsbepalingen, de dienst voor preventie en bescherming op het werk van wie zij zich de medewerking hebben verzekerd voor het onderzoek van arbeidsongevallen op de arbeidsplaats met vier of meer dagen arbeidsongeschiktheid, op de hoogte van het ernstig arbeidsongeval en dragen er zorg voor dat deze dienst het ongeval onmiddellijk onderzoekt, de oorzaken ervan vaststelt, preventiemaatregelen voorstelt om herhaling ervan te voorkomen en hen hierover een verslag bezorgt.
```

### wellbeing-at-work-code-2017 p-df56bb43394b3598c3ac2b2b (context by lk-ae00e934-09d6-4380-9376-fcafc3df0624, lk-108078b3-fac7-4d31-a02e-d41ebea25fdf)

```text
Art. I.6-1. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 94ter, � 1 en � 2 van de wet.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-ae00e934-09d6-4380-9376-fcafc3df0624, lk-108078b3-fac7-4d31-a02e-d41ebea25fdf, lk-978f1390-841d-4f5e-a807-2c93da022bab, lk-2ea41258-8fb8-4e69-b647-d80d6cc4888e)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-ae00e934-09d6-4380-9376-fcafc3df0624, lk-108078b3-fac7-4d31-a02e-d41ebea25fdf, lk-978f1390-841d-4f5e-a807-2c93da022bab, lk-2ea41258-8fb8-4e69-b647-d80d6cc4888e)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-ae00e934-09d6-4380-9376-fcafc3df0624, lk-108078b3-fac7-4d31-a02e-d41ebea25fdf, lk-978f1390-841d-4f5e-a807-2c93da022bab, lk-2ea41258-8fb8-4e69-b647-d80d6cc4888e)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### welfare-act-1996 p-dad03413d7ef4f0ccb5e0e52 (cited by lk-08a92606-5648-4f8a-9d6f-f45694b72200, lk-108078b3-fac7-4d31-a02e-d41ebea25fdf)

```text
Art. 94bis. <Ingevoegd bij W 2003-02-25/35, art. 5; Inwerkingtreding : 01-07-2003> Voor de toepassing van dit hoofdstuk wordt verstaan onder :
1° (ernstig arbeidsongeval : een ongeval dat zich op de arbeidsplaats zelf voordoet en dat wegens zijn ernst een grondig specifiek onderzoek vereist met het oog op het treffen van preventiemaatregelen die herhaling ervan moeten vermijden.
De Koning bepaalt de criteria op basis waaraan het arbeidsongeval als ernstig arbeidsongeval wordt beschouwd;) <W 2004-12-27/30, art. 166, 010; Inwerkingtreding : 01-01-2005>
2° deskundige : een deskundige inzake het onderzoek van ernstige arbeidsongevallen die is opgenomen in een lijst samengesteld door de administratie waarvan de als in artikel 80 bedoelde toezichthoudende ambtenaren die de arbeidsveiligheid onder hun bevoegdheid hebben, deel uitmaken.
Afdeling 2. - <Ingevoegd bij W 2003-02-25/35, art. 5; Inwerkingtreding : 01-07-2003> (Onderzoek en verslaggeving van de ernstige arbeidsongevallen. - Aanstelling van een deskundige.) <W 2004-12-27/30, art. 166, Inwerkingtreding : 01-01-2005>
```

### welfare-act-1996 p-b6c49241c4edcebdf3bb9d82 (cited by lk-08a92606-5648-4f8a-9d6f-f45694b72200, lk-108078b3-fac7-4d31-a02e-d41ebea25fdf)

```text
Art. 94ter. <W 2004-12-27/30, art. 166, 010; Inwerkingtreding : 01-01-2005> § 1. Na elk ernstig arbeidsongeval draagt de werkgever van het slachtoffer er zorg voor dat het ongeval onmiddellijk door zijn bevoegde preventiedienst onderzocht wordt en bezorgt hij binnen de tien dagen volgend op het ongeval een omstandig verslag aan de in vorig artikel bedoelde ambtenaren.
§ 2. Na elk ernstig arbeidsongeval met een werknemer op een arbeidsplaats waar de bepalingen van de hoofdstukken IV of V van toepassing zijn, werken, naargelang het geval, de bij het ongeval betrokken werkgevers, gebruikers, uitzendbureau's, bouwdirecties belast met de uitvoering, aannemers, onderaannemers en zelfstandigen samen, om er voor te zorgen dat het ongeval onmiddellijk door één of meer bevoegde preventiediensten onderzocht wordt en dat, binnen de tien dagen volgend op het ongeval, een omstandig verslag aan alle hierboven bedoelde betrokken personen en aan de in vorig artikel bedoelde ambtenaren bezorgd wordt.
De praktische afspraken betreffende deze samenwerking, de bevoegde preventiediensten die de mogelijke ernstige ongevallen zullen onderzoeken en de regeling van de eventuele kosten die uit deze onderzoeken kunnen voortvloeien, worden daartoe in specifieke bedingen opgenomen in :
1° de overeenkomst bedoeld in (het artikel 9, § 2, 2°), op initiatief van de werkgever in wiens inrichting werknemers van ondernemingen van buitenaf of zelfstandigen werkzaamheden komen uitvoeren; <W 2007-06-03/81, art. 93, 017; Inwerkingtreding : 02-08-2007>
2° onverminderd artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, de overeenkomst gesloten tussen gebruiker en uitzendbureau, op initiatief van dit laatste, overeenkomstig de nadere regels te bepalen door de Koning;
3° de overeenkomst bedoeld in artikel 29, 2°, op initiatief van, naargelang het geval, de bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer.
§ 3. De in vorig artikel bedoelde ambtenaren kunnen ook een voorlopig verslag binnen dezelfde termijn aanvaarden.
§ 4. Onverminderd de bepalingen van artikel 80, kunnen deze ambtenaren, in geval van afwezigheid van een omstandig of voorlopig verslag binnen de tien dagen, een deskundige aanstellen.
De Koning kan andere gevallen bepalen, waarin deze ambtenaren een deskundige kunnen aanstellen.
Afdeling 3. - <Ingevoegd bij W 2003-02-25/35, art. 5; Inwerkingtreding : 01-07-2003> De deskundige.
```

### welfare-act-1996 p-65f701d9b9cb30a504674285 (context by lk-08a92606-5648-4f8a-9d6f-f45694b72200, lk-108078b3-fac7-4d31-a02e-d41ebea25fdf)

```text
Art. 94quater. <Ingevoegd bij W 2003-02-25/35, art. 5; Inwerkingtreding : 01-07-2003> De deskundige heeft de volgende opdrachten :
1° de oorzaken en de omstandigheden van het ernstig arbeidsongeval te onderzoeken en de gepaste aanbevelingen te formuleren om de herhaling van het ongeval te voorkomen;
2° de elementen van het onderzoek, de vastgestelde oorzaken en de geformuleerde aanbevelingen op te nemen in een schriftelijke verslag;
3° het in 2° bedoelde verslag mee te delen aan elk van de volgende personen :
a) aan de ambtenaren bedoeld in artikel 94bis ;
b) (aan, naargelang het geval, de werkgever bedoeld in artikel 94ter, § 1, of de betrokken personen bedoeld in artikel 94ter, § 2;) <W 2004-12-27/30, art. 166, 010; Inwerkingtreding : 01-01-2005>
c) al naargelang het geval, aan de (verzekeringsondernemingen) of de instelling, bedoeld in artikel 94quinquies, § 2. <W 2004-12-27/30, art. 166, 010; Inwerkingtreding : 01-01-2005>
Afdeling 4. - <Ingevoegd bij W 2003-02-25/35, art. 5; Inwerkingtreding : 01-07-2003> Honorarium van de deskundige.
```

### wellbeing-at-work-code-2017 p-3cdc090040ed14f3b996c1c9 (context by lk-108078b3-fac7-4d31-a02e-d41ebea25fdf)

```text
Art. I.6-5. Het verslag bedoeld in artikel I.6-4 bevat ten minste de volgende elementen :
1� de identificatie van de slachtoffers en hun werkgevers;
2� de gedetailleerde beschrijving van de plaats van het ongeval;
3� de gedetailleerde omschrijving van de omstandigheden van het ongeval, inclusief beeldmateriaal;
4� de vastgestelde primaire, secundaire en tertiaire oorzaken;
5� de eventuele andere vastgestelde oorzaken waaronder de oorzaken van psychosociale aard, inzonderheid stress of burn-out veroorzaakt door het werk, conflicten verbonden aan het werk of geweld, pesterijen of ongewenst seksueel gedrag op het werk;
6� aanbevelingen om herhaling van het ongeval te voorkomen;
7� de identificatie van de in artikel I.6-4 bedoelde persoon of personen en van de diensten voor preventie en bescherming op het werk die aan de totstandkoming van het verslag hebben bijgedragen;
8� de identificatie van de personen die het verslag hebben opgesteld;
9� de identificatie van de personen aan wie een afschrift van het verslag is toegezonden.
Voor de toepassing van het eerste lid, 4� wordt verstaan onder :
a) primaire oorzaken : de materi�le feiten die het ongeval mogelijk hebben gemaakt, inzonderheid een ontbrekend of niet correct gebruikt CBM of PBM, een ontbrekende of kortgesloten beveiliging van een machine;
b) secundaire oorzaken : oorzaken van organisatorische aard, waardoor de primaire oorzaken zijn ontstaan, inzonderheid een niet uitgevoerde risicoanalyse, een ontbrekende instructie, een gebrekkig toezicht op de naleving van instructies, een niet correct functionerende interne dienst;
c) tertiaire oorzaken : materi�le of organisatorische oorzaken die zich bij derden situeren, inzonderheid een ontwerp- of fabricagefout aan een van buitenaf betrokken machine, een niet correct advies geformuleerd door een externe dienst of door een EDTC.
De in artikel I.6-4 bedoelde persoon of personen, aan wie het overeenkomstig het verslag toekomt om aan de geformuleerde aanbevelingen gevolg te geven, vullen dit verslag aan met de volgende elementen :
1� de inhoud van hun respectievelijke beslissing in verband met de maatregelen die elkeen zal treffen om herhaling van het ongeval te voorkomen, geselecteerd op grond van de aanbevelingen geformuleerd door de dienst of de diensten voor preventie en bescherming op het werk en desgevallend, van het advies van de respectievelijke Comit�s, of, na overleg met de respectievelijke diensten en desgevallend, Comit�s, de alternatieve maatregelen die ten minste hetzelfde resultaat garanderen;
2� een actieplan, dat de termijnen bevat waarin de maatregelen zullen toegepast zijn en de verantwoording van deze termijnen;
3� het advies van de respectievelijke Comit�s over de oorzaken die aan de basis liggen van het ernstig arbeidsongeval en over de maatregelen die zijn voorgesteld om herhaling ervan te voorkomen.
Het geheel van de elementen opgesomd in dit artikel vormt het omstandig verslag bedoeld in artikel 94ter, � 1 en � 2, van de wet.
Het omstandig verslag wordt aan de met het toezicht belaste ambtenaar bezorgd op papier of via een technologisch geschikt middel en wordt door de in artikel I.6-4 bedoelde persoon of personen eigenhandig ondertekend.
```

### wellbeing-at-work-code-2017 p-6a5754650798b90d9916b142 (cited by lk-108078b3-fac7-4d31-a02e-d41ebea25fdf)

```text
Art. I.6-6. Indien het omwille van materi�le feiten niet mogelijk is om overeenkomstig artikel 94ter, � 1 en � 2, van de wet een omstandig verslag binnen tien dagen aan de met het toezicht belaste ambtenaar te bezorgen, kan deze laatste een binnen dezelfde termijn en op dezelfde wijze bezorgd voorlopig verslag aanvaarden dat ten minste de volgende elementen bevat :
1� de elementen opgesomd in artikel I.6-5, eerste lid, 1� en 2� ;
2� een eerste omschrijving van de omstandigheden van het ongeval;
3� de vastgestelde primaire oorzaken;
4� een gedetailleerd overzicht van de nog uit te voeren onderzoekingen met vermelding van de materi�le feiten waardoor geen omstandig verslag kan worden bezorgd;
5� de bevindingen van de afvaardiging van het Comit� die zich na het ernstig arbeidsongeval onmiddellijk ter plaatse heeft begeven;
6� de adviezen van de respectievelijke Comit�s die reeds zouden zijn vastgelegd in goedgekeurde notulen op het ogenblik van het bezorgen van het voorlopig verslag aan de ambtenaar.
In dit geval stelt deze ambtenaar de termijn vast binnen welke hem de complementaire elementen moeten worden bezorgd.
Afdeling 4. - Onderzoek door een deskundige
```

### wellbeing-at-work-code-2017 p-f375e4679b69ade79c4434f7 (context by lk-108078b3-fac7-4d31-a02e-d41ebea25fdf)

```text
Art. I.6-7. De met het toezicht belaste ambtenaren kunnen in de volgende gevallen een deskundige aanstellen :
1� in de gevallen bedoeld in artikel 94ter, � 4, eerste lid van de wet;
2� indien zij beschikken over aanwijzingen betreffende een gebrekkige samenwerking tussen de in artikel 94ter, � 2, eerste lid, van de wet, bedoelde personen;
3� in complexe omstandigheden, inzonderheid wanneer ��n of meer oorzaken of gevolgen van het ernstig arbeidsongeval zich situeren buiten de verhoudingen tussen de personen op wie de verplichtingen, bedoeld in artikel 94ter, � � 1 en 2 van de wet, rusten, en hun eventuele werknemers;
4� in geval van bijzonder ernstige arbeidsongevallen;
5� bij onwettige toestanden waar een preventiedienst ontbreekt.
```

### welfare-act-1996 p-60267084e562c3e2a29c67f8 (context by lk-108078b3-fac7-4d31-a02e-d41ebea25fdf)

```text
Art. 94. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 43°, 021; Inwerkingtreding : 01-07-2011>
HOOFDSTUK XIbis. - <Ingevoegd bij W 2003-02-25/35, art. 5; Inwerkingtreding : 01-07-2003> Maatregelen om de herhaling van ernstige ongevallen te voorkomen.
Afdeling 1. - <Ingevoegd bij W 2003-02-25/35, art. 5; Inwerkingtreding : 01-07-2003> Definitie.
```

### wellbeing-at-work-code-2017 p-e4b5055f3f0634ee18bf697f (context by lk-8d04a16f-8a5f-4763-b827-a74e3d375c0c)

```text
Art. I.1-4.Voor de toepassing van de bepalingen van de codex wordt verstaan onder :
1� gevaar : de intrinsieke eigenschap of het intrinsiek vermogen van inzonderheid een voorwerp, een stof, een proces of een situatie die schade kan veroorzaken of het welzijn van de werknemers kan bedreigen;
2� risico : de waarschijnlijkheid dat de schade of de aantasting van het welzijn van de werknemers zich in bepaalde gebruiksomstandigheden of door blootstelling aan een gevaar voordoet en de mogelijke omvang van die schade of aantasting;
3� risicoanalyse : de identificatie van gevaren voor het welzijn van de werknemers bij de uitvoering van hun werk, de vaststelling en bepaling van de risico's voor dit welzijn en de beoordeling van deze risico's;
4� risicobeoordeling : de fase van de risicoanalyse waarbij de risico's beoordeeld worden met het oog op de keuze van de preventiemaatregelen;
5� preventie : het geheel van bepalingen of maatregelen die worden genomen of vastgesteld in alle stadia van de activiteit van de onderneming of instelling, en op alle niveaus, teneinde beroepsrisico's te voorkomen of te verminderen;
6� [2 gezondheidstoezicht: het geheel van preventieve medische handelingen zoals opgesomd in artikel I.4-14, � 1, eerste lid, uitgevoerd door of onder verantwoordelijkheid van de [3 preventieadviseur-arbeidsarts]3 met het oog op het uitvoeren van de opdrachten bedoeld in artikel I.4-2.]2
7� de psychosociale risico's op het werk : de kans dat een of meerdere werknemers psychische schade ondervinden die al dan niet kan gepaard gaan met lichamelijke schade, ten gevolge van een blootstelling aan de elementen van de arbeidsorganisatie, de arbeidsinhoud, de arbeidsvoorwaarden, de arbeidsomstandigheden en de interpersoonlijke relaties op het werk, waarop de werkgever een impact heeft en die objectief een gevaar inhouden;
8� eerste hulp : het geheel van noodzakelijke handelingen die er op gericht zijn de gevolgen van een ongeval of een traumatische of niet-traumatische aandoening te beperken en er voor te zorgen dat de letsels niet erger worden, in afwachting van, indien nodig, gespecialiseerde hulp;
9� hi�rarchische lijn : alle door de werkgever aangeduide werknemers die een gedeelte van het gezag van de werkgever over de werknemers uitoefenen;
10� preventieadviseur : de natuurlijke persoon die vanuit de interne of de externe dienst voor preventie en bescherming op het werk, de werkgever, de leden van de hi�rarchische lijn en de werknemers bijstaat in de uitvoering van het welzijnsbeleid en die voldoet aan de reglementaire voorwaarden voor de uitoefening van zijn functie;
11� de preventieadviseur psychosociale aspecten : de natuurlijke persoon bedoeld in artikel 32sexies, � 1 van de wet, die verbonden is hetzij aan een interne dienst hetzij aan een externe dienst voor preventie en bescherming op het werk en die beantwoordt aan de voorwaarden bedoeld in boek I, titel 3, hoofdstuk V, afdeling 1;
12� de preventieadviseur-arbeidsarts : de preventieadviseur die beantwoordt aan de voorwaarden bedoeld in artikel II.3-30, � 1, 2� en die belast is met het gezondheidstoezicht op de werknemers;
13� de preventieadviseur arbeidsveiligheid : de preventieadviseur die overeenkomstig de artikelen II.1-20, II.1-21 of II.3-30, � 1, 1� over de nodige bekwaamheid beschikt om, in overeenstemming met de voorwaarden en de nadere regels bepaald in boek II, de opdrachten en taken van de interne dienst in verband met arbeidsveiligheid uit te oefenen, zoals ze worden beschreven in specifieke bepalingen van de codex;
14� bevoegd persoon : een persoon die aangeduid is door de werkgever en die door middel van een opleiding de vereiste kennis heeft verworven om specifieke door de codex bepaalde handelingen te stellen, inzonderheid in verband met de toepassing van bepaalde preventiemaatregelen of het uitvoeren van controles;
15� de vertrouwenspersoon : de persoon bedoeld in en aangewezen overeenkomstig artikel 32sexies, � � 2 tot 2/2 van de wet;
16� andere aanwezige personen op de arbeidsplaats : iedere andere persoon dan deze bedoeld bij artikel 2, � 1 van de wet die in contact treedt met de werknemers bij de uitvoering van hun werk, inzonderheid klanten, leveranciers, dienstverleners, leerlingen en studenten en personen die uitkeringen genieten;
17� dynamisch risicobeheersingssysteem : de structurele planmatige aanpak van preventie gebaseerd op de algemene preventiebeginselen die resulteert in het opstellen van een globaal preventieplan en een jaaractieplan;
18� globaal preventieplan : het plan bedoeld in artikel I.2-8;
19� jaaractieplan : het plan bedoeld in artikel I.2-9;
```

### wellbeing-at-work-code-2017 p-549acd2f2d4f6d79062a2d6a (cited by lk-8d04a16f-8a5f-4763-b827-a74e3d375c0c)

```text
20� werkpost : de plek waar men werkt, het toestel of het geheel van uitrustingen waarmee men werkt, evenals de onmiddellijke werkomgeving;
21� de sociale voorzieningen : de sanitaire installaties, de refter, het rustlokaal en het lokaal voor de zwangere werkneemsters en de werkneemsters die borstvoeding geven;
22� chemisch agens : elk chemisch element of elke chemische verbinding, in zuivere vorm of in een mengsel, zoals deze in natuurlijke staat voorkomt of het resultaat is van, gebruikt of vrijgekomen is, ook in de vorm van afval, bij een beroepsactiviteit, al dan niet opzettelijk geproduceerd en al dan niet op de markt gebracht;
23� biologische agentia : micro-organismen, met inbegrip van die welke genetisch zijn gemodificeerd, celculturen en menselijke endoparasieten die een infectie, een allergie of een intoxicatie kunnen veroorzaken;
24� arbeidsmiddelen : alle op de arbeidsplaats gebruikte machines, apparaten, gereedschappen en installaties;
25� collectief beschermingsmiddel, hierna " CBM " genoemd : elke beschermingsuitrusting die tot doel heeft de werknemer te beschermen tegen ��n of meerdere gevaren die zijn [6 welzijn]6 op het werk kunnen in het gedrang brengen evenals alle aanvullingen of accessoires die hiertoe bestemd zijn, en die gelijktijdig de volgende kenmerken vertonen :
a) ze is dermate ontworpen en ge�nstalleerd dat ze zo rechtstreeks mogelijk inwerkt op de oorzaak van het risico zodat dit risico maximaal wordt beperkt;
b) ze is bestemd om, voorafgaand aan de uitvoering van het werk te worden ge�nstalleerd;
c) ze is van die aard dat de werknemer niet actief moet tussenkomen om zijn [6 welzijn]6 op het werk te verzekeren;
26� [4 werkkledij: elke kledij die bedoeld is om te vermijden dat de werknemer zich vuil maakt door de aard van zijn activiteiten, maar die niet beschouwd wordt als een PBM, omdat zij niet bedoeld is om de werknemer te beschermen tegen risico's die zijn veiligheid of gezondheid op het werk kunnen bedreigen. Het betreft inzonderheid een overall, een pak bestaande uit een broek, een T-shirt en jas, een stofjas, een voorschoot;]4
27� persoonlijk beschermingsmiddel, hierna " PBM " genoemd : iedere uitrusting die, behoudens de reglementair bepaalde uitzonderingen, bestemd is om door de werknemer gedragen of vastgehouden te worden ten einde hem te beschermen tegen ��n of meer risico's die zijn [6 welzijn]6 op het werk kunnen bedreigen, alsmede alle aanvullingen of accessoires die daartoe kunnen bijdragen;
28� veiligheids- en gezondheidssignalering : een signalering die, toegepast op een bepaald object, een bepaalde activiteit, een bepaalde situatie of een bepaalde handelswijze, door middel van - al naar gelang van het geval - een bord, een kleur, een lichtsignaal, een akoestisch signaal, een mondelinge mededeling of een hand- of armsein, een aanwijzing of een voorschrift verstrekt met betrekking tot [6 het welzijn]6 op het werk;
[1 29� Werklokaal : een lokaal waarin zich een werkpost bevindt;]1
[5 30� de preventieadviseur-ergonoom: de preventieadviseur die beantwoordt aan de voorwaarden bedoeld in artikel II.3-30, � 1, 3�;
31� ergonomie op het werk: een aanpak die erop gericht is het werk, met inbegrip van de werkpost en de werkomgeving, aan te passen aan de mens, rekening houdend met diens fysieke, mentale, psychische en sociale kenmerken, en die moet worden toegepast op alle domeinen inzake welzijn op het werk.
32� musculoskeletale aandoeningen, hierna "MSA" genoemd: gezondheidsproblemen die betrekking hebben op musculoskeletale structuren zoals spieren, pezen, ligamenten, zenuwen en gewrichten, en die zich inzonderheid uiten in aandoeningen van de rug, nek en bovenste of onderste ledematen en die door musculoskeletale risico's op het werk worden veroorzaakt of verergerd;
33� musculoskeletale risico's op het werk: de kans dat ��n of meerdere werknemers lichamelijke schade, zoals MSA of andere gezondheidsproblemen, ondervinden ten gevolge van een blootstelling aan biomechanische of andere risicofactoren op het werk, waarop de werkgever een impact heeft.]5
----------
(1)<KB 2019-05-02/26, art. 1, 006; Inwerkingtreding : 31-05-2019>
(2)<KB 2019-05-14/07, art. 2, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-509ec2a1f20e1d2a62e70b45 (cited by lk-8d04a16f-8a5f-4763-b827-a74e3d375c0c, lk-64c686ca-3ed1-4067-ba0e-c794d5f7b280)

```text
(3)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(4)<KB 2023-06-11/05, art. 1, 025; Inwerkingtreding : 01-08-2023>
(5)<KB 2024-03-19/08, art. 1, 027; Inwerkingtreding : 25-05-2024>
(6)<KB 2024-05-12/20, art. 3, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK IV. [1 - Modellen en formulieren]1
----------
(1)<Ingevoegd bij KB 2024-05-12/20, art. 4, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-3ddfff350e9c6c316da8cd1b (cited by lk-8d04a16f-8a5f-4763-b827-a74e3d375c0c, lk-64c686ca-3ed1-4067-ba0e-c794d5f7b280)

```text
Art. I.1-5. [1 � 1. De FOD Werkgelegenheid stelt op zijn website de modellen en formulieren vermeld in de codex ter beschikking van de gebruikers. Deze modellen en formulieren leggen de minimale inhoud en/of de vereiste informatie vast en worden besproken in de schoot van de Hoge Raad.
� 2. Als de gebruiker geen gebruik maakt van de modellen en formulieren bedoeld in paragraaf 1, draagt hij de verantwoordelijkheid voor de volledige overeenstemming tussen de door hem gebruikte documenten en de inhoud van de modellen en formulieren die ter beschikking worden gesteld door de FOD Werkgelegenheid.
� 3. De stukken die bij een aanvraag worden gevoegd, zijn opgesteld overeenkomstig de taalwetgeving of worden vergezeld van een vertaling in het Nederlands, Frans, Duits of Engels.]1
----------
(1)<Ingevoegd bij KB 2024-05-12/20, art. 4, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK V. [1 - Aangetekende zendingen]1
----------
(1)<Ingevoegd bij KB 2024-05-12/20, art. 5, 029; Inwerkingtreding : 20-06-2024>
```

### fps-asbestos-faq p-f7c58fa66ea5eba14fffd84c (cited by lk-64c686ca-3ed1-4067-ba0e-c794d5f7b280)

```text
Neen. De basisopleiding en de bijscholingen die werden gegeven in het vorige systeem blijven geldig.
Mag ik als externe organisator lesgeven in de lokalen van een bedrijf dat op mij beroep doet om haar werknemers op te leiden?
Ja. Indien je opgenomen bent in de lijst van lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering, en voldoet aan de bepalingen van artikel VI.3-70 van de codex. De lokalen moeten geschikt zijn voor de opleiding, en er moet geschikt lesmateriaal ter plaatse beschikbaar zijn. Voor de praktijkoefeningen betekent dit dat de werkomstandigheden van een bouwplaats voor de sloop of verwijdering van asbest of asbesthoudende materialen kunnen worden gesimuleerd, zonder dat hiervoor asbest of asbesthoudende materialen worden gebruikt: m.a.w. praktijkopleiding op een werf is niet toegelaten. De met toezicht belaste ambtenaren moeten toegang hebben tot deze sites.
Dienen de veiligheidscoördinatoren (die op werven in aanraking kunnen komen met asbest) ook de opleiding van asbest te volgen, zo ja welke dient hiervoor te worden gevolgd?
Werknemers die blootgesteld kunnen worden aan asbest, maar die geen asbest verwijderen kunnen een opleiding intern in het bedrijf volgen. Die opleiding voldoet aan de voorwaarden van art. VI.3-37 van de codex (waaronder afstemming op de taken van de werknemers).
Word ik als een externe organisator beschouwd als ik als asbest-deskundige in mijn eigen bedrijf lesgeef?
Neen.
Diverse praktische vragen
Is het verplicht om de ter beschikking gestelde template te gebruiken voor bijvoorbeeld de melding van de werken, de asbestinventaris, … of mag een bedrijf een eigen template opstellen waarin minimaal dezelfde informatie is opgenomen?
We vragen dat de templates op onze website zo veel mogelijk gebruikt worden, maar in principe kan een onderneming ook een eigen template opstellen. Als zij daarvoor kiest, draagt zij wel de verantwoordelijkheid voor de volledige overeenstemming tussen de gebruikte documenten en de templates die ter beschikking worden gesteld door de FOD Werkgelegenheid (art. I.1-5, § 2 van de Codex over het welzijn op het werk).
In ons bedrijf is er in een lokaal met losgebonden asbest in zeer slechte staat (gedeeltelijk afgebrokkeld). Wat moet daarmee gebeuren?
Indien dit vastgesteld wordt dient de bevoegde preventiedienst, de hiërarchische lijn en de werkgever geïnformeerd te worden.
Dit lokaal moet onmiddellijk worden afgesloten zodat er geen werknemers meer kunnen worden blootgesteld.
Gezien het ernstig en onmiddellijk gevaar van een dergelijke situatie, hebben werknemers het recht deze zone te verlaten zoals bepaald in art. I.2-26 van de codex.
Het beheersprogramma moet geactualiseerd worden zodat er prioriteit gegeven worden aan verwijdering. Het asbest moet zo snel mogelijk verwijderd worden door een erkende verwijderaar.
Hoe worden asbesthoudende vinyltegels verwijderd?
Indien bij de plaatsing van deze tegels geen asbesthoudende lijm werd gebruikt, kunnen deze tegels worden verwijderd volgens de methode van eenvoudige handelingen, op voorwaarde dat aan alle daarbij horende voorwaarden kan worden voldaan.
Zodra de lijm echter wel asbest bevat, moet de verwijdering van zowel de tegels als de bijhorende asbesthoudende lijm plaatsvinden in een hermetisch afgesloten zone.
Verwijdering van asbestbevattende bitumineuze lijm:
De techniek van de eenvoudige behandeling wordt enkel toegepast in geval van werkzaamheden waarbij hechtgebonden asbest wordt verwijderd dat niet beschadigd is, of wanneer er geen zichtbare vrije vezels aanwezig zijn en wanneer de verwijdering geen wijziging van de toestand veroorzaakt .
```

### fps-asbestos-faq p-8136b1120603cd08b80ac256 (context by lk-64c686ca-3ed1-4067-ba0e-c794d5f7b280)

```text
Het beitelen of het verdunnen van de lijm met een chemisch middel brengt echter wel een wijziging van de toestand teweeg.
De verwijdering van bitumineuze lijm die asbest bevat, moet bijgevolg worden uitgevoerd door een erkend bedrijf met behulp van de techniek van een hermetisch afgesloten zone
Verwijdering van tegels die asbest bevatten en die zijn geplaatst met asbestbevattende bitumineuze lijm:
Gelet op het bovenstaande, moet de verwijdering van vinyltegels die asbest bevatten, en geplaatst zijn met asbestbevattende bitumineuze lijm, worden uitgevoerd door een erkend bedrijf met behulp van de techniek van de hermetisch afgesloten zone.
Verwijdering van tegels die asbest bevatten die niet geplaatst werden met asbestbevattende bitumineuze lijm:
De verwijdering van vloerplaten (vinyl) die asbest bevatten maar niet zijn geplaatst met behulp van asbestbevattende bitumineuze lijm, kan echter worden uitgevoerd volgens de techniek van de eenvoudige handelingen, door een onderneming die opgenomen is in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen of door een onderneming, erkend voor sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen , onder de voorwaarden zoals vastgelegd in bijlage VI.3-2‑B.
Welke rustpauzes moeten er gerespecteerd worden bij het dragen van een volgelaatsmaker? Worden die pauzes beschouwd als arbeidstijd?
Ja, deze rustpauzes worden beschouwd als arbeidstijd. De frequentie en duur van de rustpauzes wordt bepaald op basis van de resultaten van de risicoanalyse (inclusief informatie i.v.m. beperkingen van de fabrikant indien beschikbaar). Bij deze risicoanalyse moet ook rekening worden gehouden met de invloed van overmatige warmte, e.d. in combinatie met het werken met een volgelaatsmasker (thermische omgevingsfactoren).
Mag bij een fittest de Singh Thattha-techniek gebruikt worden?
Conform de bepalingen van de Codex Boek VI, titel 3 (Asbest) dient de werkgever ervoor te zorgen dat de ademhalingstoestellen individueel aangepast zijn en gaat hij na of ze goed aansluiten, met name door het nauwgezet uitvoeren van de gepaste jaarlijkse fit tests, evenals de gepaste fit checks vóór elk gebruik.
De Singh Thattha-techniek is vernoemd naar een chirurg uit het Verenigd Koninkrijk die een soort van baard-band heeft ontwikkeld die de baard kan bedekken om een gladder oppervlak te creëren voor een masker. Deze techniek is ontwikkeld in Covid 19 periode, door de Sikh-gemeenschap, die omwille van religieuze redenen een baard hebben. Het is ontwikkeld vanuit de ziekenhuissector en voor tandartsen die omwille van praktische redenen niet zomaar een Versaflosysteem met helm kunnen gebruiken (zoals ook in het wetenschappelijk artikel (*) aangehaald). Het gaat dus om een vrij specifieke sector en is ontwikkeld voor een specifieke doelgroep.
De AD TWW aanvaard het gebruik van deze techniek niet bij het gebruik van nauw aansluitende ademhalingsbescherming. Hiervoor kunnen verschillende redenen aangehaald te worden:
De gepubliceerde studies hierrond leveren slechts beperkt bewijs dat een goede afsluiting tegen het gezicht wordt bereikt en behouden blijft, of dat de afsluiting en bescherming voorspelbaar en betrouwbaar is waarbij de werknemer hierdoor voldoende wordt beschermd.
De techniek zelf is in tegenspraak met de bepalingen van de internationale norm (ISO 16975-3:2017 Ademhalingsbeschermingsmiddelen – Selectie, gebruik en onderhoud), waarin in deel 3: ‘Procedures voor het testen van de pasvorm’ staat: “6.3.2 Vreemde voorwerpen – Er mag geen pasvormtest worden uitgevoerd als er vreemde voorwerpen of stoffen aanwezig zijn tussen het afdichtingsvlak van het ademhalingsmasker en het gezicht of de hals”;
De techniek is ook in strijd met de gebruiksaanwijzingen van de fabrikanten van nauwaansluitende maskers met betrekking tot de goede aansluiting.
Het ‘National Institute of Safety & Health’ (NIOSH) en de ‘Health & Safety Executive’ (HSE) uit het VK bevelen deze praktijk ook niet aan.
(*)Under-mask beard cover (Singh Thattha technique) for donning respirator masks in COVID-19 patient care
R. Singh a, *, H.S. Safri a, S. Singh b, B.S. Ubhi c, G. Singh c, G.S. Alg d, G. Randhawa e, S. Gill a
Regelgeving
Codex - Boek VI - Titel 3 – Asbest (PDF, 342.63 KB)
```

### wellbeing-at-work-code-2017 p-8d7656a5091728f5737aab37 (context by lk-64c686ca-3ed1-4067-ba0e-c794d5f7b280, lk-978f1390-841d-4f5e-a807-2c93da022bab)

```text
Art. I.1-6. [1 De aangetekende zending vermeld in de codex wordt geacht ontvangen te zijn de derde werkdag die volgt op die waarop de verzending werd verricht, tenzij de geadresseerde het tegendeel bewijst.]1
----------
(1)<Ingevoegd bij KB 2024-05-12/20, art. 5, 029; Inwerkingtreding : 20-06-2024>
TITEL 2. - ALGEMENE BEGINSELEN BETREFFENDE HET WELZIJNSBELEID
HOOFDSTUK I. - Algemene bepaling
```

### wellbeing-at-work-code-2017 p-bd4825aaf65539e0a5f36c5b (context by lk-64c686ca-3ed1-4067-ba0e-c794d5f7b280)

```text
Art. VI.3-26. � 1. Het asbestgehalte in de lucht wordt ten minste maandelijks gemeten en telkens wanneer zich een technische wijziging voordoet.
Deze meetfrequentie kan verminderd worden tot ��nmaal om de drie maanden wanneer beide volgende voorwaarden vervuld zijn :
1� de situatie op de arbeidsplaats zich niet wezenlijk wijzigt;
2� de resultaten van de twee vorige metingen niet hoger liggen dan de helft van de grenswaarde voor asbestvezels.
� 2. Wanneer groepen werknemers op dezelfde plaats identieke of gelijkaardige taken uitvoeren en hun gezondheid derhalve aan hetzelfde risico wordt blootgesteld, mag de monsterneming groepsgewijze worden verricht en mogen de resultaten van individuele monsternemingen derhalve worden ge�xtrapoleerd naar de individuen van die groep.
HOOFDSTUK VII. - Algemene maatregelen bij blootstelling aan asbest
Afdeling 1. - Melding
```

### wellbeing-at-work-code-2017 p-41b2119d0d8d65b66f98d5fd (cited by lk-64c686ca-3ed1-4067-ba0e-c794d5f7b280)

```text
Art. VI.3-27.[1 � 1. De werkgever die werkzaamheden uitvoert waarbij werknemers worden blootgesteld aan asbest, doet voor de aanvang van deze werkzaamheden een melding aan de plaatselijke directie TWW en aan zijn preventieadviseur-arbeidsarts.
Telkens wanneer een verandering in de arbeidsomstandigheden kan leiden tot een aanzienlijke toename van de blootstelling aan asbest, wordt een nieuwe melding gedaan.
� 2. Voor werken omschreven in hoofdstuk X, wordt, onder voorbehoud van de bepalingen van artikel 45 van het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, deze melding uiterlijk vijftien kalenderdagen voor de geplande aanvang van de werkzaamheden gedaan.
Wanneer de aanvangsdatum en/of de duur van de werkzaamheden wegens onvoorziene omstandigheden veranderen na de initi�le melding, wordt deze wijziging zo snel mogelijk aan de plaatselijke directie TWW gemeld en gemotiveerd.
In geval van hoogdringende werken kan in afwijking van het eerste lid een spoedmelding aan de plaatselijke directie TWW gedaan worden. Er is een schriftelijk akkoord van deze directie nodig om de werken met spoed uit te voeren.
� 3. Voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten volstaat een jaarlijkse melding. In deze gevallen houdt de werkgever een detailoverzicht bij dat ter beschikking wordt gehouden van de met het toezicht belaste ambtenaar.
� 4. Voor de meldingen bedoeld in � 1, � 2, eerste lid en � 3 wordt het formulier gebruikt dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.]1
----------
(1)<KB 2025-12-19/29, art. 17, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-a6dccb877eb938803f29b85c (context by lk-64c686ca-3ed1-4067-ba0e-c794d5f7b280)

```text
Art. VI.3-28.[1 � 1. Voorafgaand aan de melding bedoeld in artikel VI.3-27, � 1, eerste lid, � 2, eerste lid en � 3, raadpleegt de werkgever zijn Comit� en de betrokken werknemers.
� 2. Deze melding wordt eveneens overgemaakt aan de werkgever van de onderneming die bedrijvig is op de plaats waar de werken zullen worden uitgevoerd.
De werkgever bedoeld in het eerste lid informeert volgende personen of organen over deze melding:
1� de preventieadviseur-arbeidsarts;
2� de preventieadviseur arbeidsveiligheid;
3� het Comit�, opgericht in zijn onderneming.]1
----------
(1)<KB 2025-12-19/29, art. 18, 033; Inwerkingtreding : 22-12-2025>
Afdeling 2. - Register
```

### wellbeing-at-work-code-2017 p-a46095c2e8cf0a7d7c82e7fc (context by lk-64c686ca-3ed1-4067-ba0e-c794d5f7b280)

```text
Art. VI.3-4.� 1. De werkgever maakt een inventaris op van al het asbest en alle asbesthoudend materiaal in alle delen van de gebouwen (met inbegrip van de eventuele gemeenschappelijke delen), en in de arbeidsmiddelen en beschermingsmiddelen op de arbeidsplaats. Indien nodig vraagt hij hiertoe alle nuttige informatie op bij de eigenaren [2 en uit andere bronnen, waaronder relevante registers waarvan een lijst ter beschikking is op de website van de FOD Werkgelegenheid]2.
De bepaling, bedoeld in het eerste lid, is niet van toepassing op de gedeelten van gebouwen, de machines en installaties die moeilijk bereikbaar zijn en die in normale omstandigheden geen aanleiding kunnen geven tot blootstelling aan asbest. Intact materiaal dat in normale omstandigheden niet wordt beroerd, mag door monsternemingen, bedoeld om de inventaris op te stellen, niet beschadigd worden.
[1 Deze inventaris wordt jaarlijks geactualiseerd, alsook na elke gebeurtenis of actie die aanleiding geeft tot een verandering in de toestand van het aanwezige asbesthoudend materiaal, na verwijdering van asbesthoudend materiaal, [2 na inkapseling van asbesthoudend materiaal,]2 en na detectie van asbesthoudend materiaal dat niet in de inventaris is vermeld.]1
� 2. [1 Voor de aanvang van de werkzaamheden, die asbestverwijderingswerken, sloopwerkzaamheden, of andere werkzaamheden die aanleiding kunnen geven tot blootstelling aan asbest kunnen inhouden, breidt de werkgever-opdrachtgever van deze werkzaamheden, de in � 1 bedoelde inventaris uit met gegevens over de aanwezigheid van asbest en asbesthoudend materiaal in de gedeelten van gebouwen, de machines en installaties die moeilijk bereikbaar zijn en die in normale omstandigheden geen aanleiding kunnen geven tot blootstelling aan asbest. In dat geval mag intact materiaal dat in normale omstandigheden niet wordt beroerd, beschadigd worden door monsternemingen.]1
----------
(1)<KB 2023-02-12/02, art. 1, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 6, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-6597dcf2955fd98eab96b849 (cited by lk-64c686ca-3ed1-4067-ba0e-c794d5f7b280)

```text
Art. VI.3-5.[1 De opmaak, actualisering of uitbreiding van de inventaris bedoeld in artikel VI.3-4 gebeurt op basis van een visuele inspectie.
Wanneer in het kader van de opmaak, de actualisering of de uitbreiding van deze inventaris monsters moeten worden genomen, wordt deze monsterneming uitgevoerd overeenkomstig de werkwijze zoals beschreven in bijlage VI.3-5.
[3 Voor de opmaak, actualisering of uitbreiding van de inventaris wordt gebruik gemaakt van het model dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.]3]1
----------
(1)<KB 2023-02-12/02, art. 2, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
(3)<KB 2025-12-19/29, art. 7, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-f94ee421cd150bcb92fdf019 (context by lk-64c686ca-3ed1-4067-ba0e-c794d5f7b280)

```text
Art. VI.3-6.[1 Voor het opmaken en het uitbreiden van de inventaris doet de werkgever, na voorafgaand advies van het Comit�, een beroep op een expert in asbestinventarisering, die de inventarisering uitvoert overeenkomstig de bepaling van artikel VI.3-5.
Ingeval een met het toezicht belaste ambtenaar het nodig acht, of ingeval van betwisting van de opgestelde inventaris door het Comit�, doet de werkgever voor het opmaken van de inventaris een beroep op een laboratorium, erkend voor de identificatie van asbest in materialen volgens de bepalingen van boek II, titel 6.]1
----------
(1)<KB 2025-12-19/29, art. 8, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-54442d87d40fd2e12b8d83cb (context by lk-978f1390-841d-4f5e-a807-2c93da022bab)

```text
Art. I.2-9.De werkgever stelt, in overleg met de leden van de hi�rarchische lijn en de diensten voor preventie en bescherming op het werk, een jaaractieplan op ter bevordering van het welzijn op het werk tijdens het volgende dienstjaar.
Dit jaaractieplan is gesteund op het globaal preventieplan [1 en in voorkomend geval op het geactualiseerd beleidsadvies van de externe dienst zoals bedoeld in artikel II.3-56]1, wordt schriftelijk opgesteld en bepaalt :
1� de prioritaire doelstellingen in het kader van het preventiebeleid van het volgend dienstjaar;
2� de middelen en methoden om deze doelstellingen te bereiken;
3� de opdrachten, verplichtingen en middelen van alle betrokken personen;
4� de aanpassingen die moeten aangebracht worden aan het globaal preventieplan ingevolge :
a) gewijzigde omstandigheden;
b) de ongevallen en incidenten die zich in de onderneming of instelling hebben voorgedaan;
c) het jaarverslag van de interne dienst van het voorbije burgerlijk jaar;
d) de adviezen van het Comit� tijdens het voorbije burgerlijk jaar.
----------
(1)<KB 2021-08-14/03, art. 2, 018; Inwerkingtreding : 01-01-2022>
```

### wellbeing-at-work-code-2017 p-8f35528d4fc493630fc20167 (cited by lk-978f1390-841d-4f5e-a807-2c93da022bab, lk-2ea41258-8fb8-4e69-b647-d80d6cc4888e)

```text
Art. I.2-10. De werkgever betrekt de leden van de hi�rarchische lijn en de diensten voor preventie en bescherming op het werk bij de uitwerking, programmatie, uitvoering en evaluatie van het dynamisch risicobeheersingssysteem, het schriftelijk globaal preventieplan en het schriftelijk jaaractieplan.
Hij raadpleegt tevens het Comit�.
De werkgever legt het schriftelijk vastgelegde globaal preventieplan bij elke wijziging of aanpassing vooraf ter advies voor aan het Comit�.
De werkgever legt het ontwerp van jaaractieplan voor advies voor aan het Comit� uiterlijk de eerste dag van de tweede maand voorafgaand aan het begin van het dienstjaar waarop het betrekking heeft.
Het jaaractieplan mag niet worden uitgevoerd voordat het Comit� zijn advies heeft verstrekt of, bij ontstentenis daarvan v��r het begin van het dienstjaar waarop het slaat.
```

### wellbeing-at-work-code-2017 p-3fc67eed0a3aa60eeebd906a (cited by lk-978f1390-841d-4f5e-a807-2c93da022bab, lk-2ea41258-8fb8-4e69-b647-d80d6cc4888e)

```text
Art. I.2-11. .- De leden van de hi�rarchische lijn voeren, elk binnen hun bevoegdheid en op hun niveau, het beleid van de werkgever met betrekking tot het welzijn van de werknemers bij de uitvoering van hun werk uit.
Hiertoe hebben zij inzonderheid de volgende taken :
1� voorstellen en adviezen formuleren aan de werkgever in het kader van het dynamisch risicobeheersingssysteem;
2� ongevallen en incidenten die zich op de arbeidsplaats hebben voorgedaan onderzoeken en maatregelen voorstellen om dergelijke ongevallen en incidenten te voorkomen;
3� een effectieve controle uitoefenen op de arbeidsmiddelen, de collectieve en persoonlijke beschermingsmiddelen en de gebruikte stoffen en mengsels teneinde onregelmatigheden vast te stellen en maatregelen te nemen om hieraan een einde te maken;
4� opsporen van de psychosociale risico's verbonden aan het werk en waken over de tijdige behandeling ervan;
5� tijdig het advies inwinnen van de diensten voor preventie en bescherming op het werk;
6� controleren of de verdeling van de taken op een zodanige wijze geschiedt dat de verschillende taken worden uitgevoerd door werknemers die de daartoe vereiste bekwaamheid hebben en de vereiste opleiding en instructies hebben ontvangen;
7� waken over de naleving van de instructies die in toepassing van de wetgeving inzake het welzijn van de werknemers bij de uitvoering van hun werk moeten worden verstrekt;
8� zich ervan vergewissen dat de werknemers de inlichtingen die zij gekregen hebben in toepassing van de wetgeving inzake het welzijn van de werknemers bij de uitvoering van hun werk goed begrijpen en in praktijk brengen;
9� het onthaal van elke beginnende werknemer organiseren en een ervaren werknemer aanduiden die ermee belast is deze te begeleiden. Het door de werkgever aangeduid lid van de hi�rarchische lijn, belast met het organiseren van het onthaal, tekent onder zijn naam een document waaruit blijkt dat in het kader van zijn taken bedoeld onder 7� en 8� de nodige inlichtingen en instructies werden verstrekt met betrekking tot het welzijn op het werk.
```

### wellbeing-at-work-code-2017 p-5ff3104d6d2f6932944fab0c (context by lk-978f1390-841d-4f5e-a807-2c93da022bab)

```text
Art. I.1-2. Onverminderd de bijzondere bepalingen van de codex die een specifiek toepassingsgebied vaststellen, is de codex over het welzijn op het werk van toepassing op de werkgevers en de werknemers en op de daarmee gelijkgestelde personen bedoeld in artikel 2, � 1 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.
HOOFDSTUK III. - Definities
```

### wellbeing-at-work-code-2017 p-0701321eb9b851f63a8831d9 (cited by lk-978f1390-841d-4f5e-a807-2c93da022bab)

```text
Art. I.1-3.Voor de toepassing van de bepalingen van de codex worden de volgende begrippen verkort geciteerd :
1� de wet : de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
2� de codex : de codex over het welzijn op het werk;
3� de Minister : de Minister tot wiens bevoegdheid het welzijn van de werknemers bij de uitvoering van hun werk behoort;
4� de algemene directie HUA : de algemene directie Humanisering van de Arbeid van de [1 FOD Werkgelegenheid]1;
5� de leidend ambtenaar HUA : de ambtenaar belast met de leiding van de algemene directie HUA of zijn afgevaardigde;
6� de algemene directie TWW : de algemene directie Toezicht op het Welzijn op het Werk van de [1 FOD Werkgelegenheid]1;
7� de plaatselijke directie TWW : de voor de plaats waar het werk wordt uitgevoerd bevoegde directie van de afdeling van het regionaal toezicht van de algemene directie TWW;
8� de leidend ambtenaar TWW : de ambtenaar belast met de leiding van de algemene directie TWW of zijn afgevaardigde;
9� de met het toezicht belaste ambtenaar : de ambtenaar die in toepassing van artikel 17 van het Sociaal Strafwetboek werd aangewezen om toezicht te houden op de naleving van de wet en de uitvoeringsbesluiten ervan;
10� de interne dienst : de interne dienst voor preventie en bescherming op het werk;
11� de externe dienst : de externe dienst voor preventie en bescherming op het werk;
12� EDTC : externe dienst voor technische controles op de werkplaats als bedoeld in artikel 40, � 2, van de wet;
13� het erkend laboratorium : het laboratorium of de dienst erkend voor het uitvoeren van bepaalde metingen in verband met biologische, chemische en fysische agentia;
14� het Comit� : het Comit� voor Preventie en Bescherming op het Werk, bij ontstentenis van een comit�, de vakbondsafvaardiging, en bij ontstentenis van een vakbondsafvaardiging, de werknemers zelf, overeenkomstig de bepalingen van artikel 53 van de wet;
15� de Hoge Raad : de Hoge Raad voor Preventie en Bescherming op het Werk;
16� de Vaste Operationele Commissie : de vaste operationele commissie opgericht bij de Hoge Raad in toepassing van artikel 47bis van de wet;
17� ARAB : het Algemeen Reglement voor de Arbeidsbescherming, goedgekeurd bij de besluiten van de Regent van 11 februari 1946 en 27 september 1947;
18� Verordening (EG) nr. 1272/2008 : Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG, en tot wijziging van Verordening (EG) nr. 1907/2006;
19� Verordening (EG) nr. 1907/2006 : Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie;
```

### wellbeing-at-work-code-2017 p-51455303ad40b1e13002c864 (context by lk-978f1390-841d-4f5e-a807-2c93da022bab)

```text
20� [2 AREI: het Algemeen Reglement op de elektrische installaties, goedgekeurd bij het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie;]2
21� het algemeen reglement ioniserende stralingen : het koninklijk besluit van 20 juli 2001 houdende algemeen reglement op de bescherming van de bevolking, van de werknemers en het leefmilieu tegen het gevaar van de ioniserende stralingen;
[2 22� de FOD Werkgelegenheid: de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]2
----------
(1)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
(2)<KB 2024-05-12/20, art. 2, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-8a3636769b4459be5e788ee2 (cited by lk-978f1390-841d-4f5e-a807-2c93da022bab)

```text
Art. I.2-1. Onverminderd de specifieke verplichtingen die in andere boeken en titels van deze codex aan de werkgever worden opgelegd, zijn de bepalingen van deze titel van algemene toepassing.
HOOFDSTUK II. - Het dynamisch risicobeheersingssysteem
```

### wellbeing-at-work-code-2017 p-4159eb7719a683abed6c7b78 (context by lk-978f1390-841d-4f5e-a807-2c93da022bab)

```text
Art. I.2-2. Elke werkgever is verantwoordelijk voor de structurele planmatige aanpak van preventie, overeenkomstig artikel 5, � 1, tweede lid, i) van de wet, door middel van een dynamisch risicobeheersingssysteem zoals beschreven in dit hoofdstuk.
Het dynamisch risicobeheersingssysteem is gesteund op de algemene preventiebeginselen bedoeld in artikel 5, � 1, tweede lid van de wet en heeft betrekking op de volgende domeinen :
1� de arbeidsveiligheid;
2� de bescherming van de gezondheid van de werknemer op het werk;
3� de psychosociale aspecten van het werk;
4� de ergonomie;
5� de arbeidshygi�ne;
6� de verfraaiing van de arbeidsplaatsen;
7� de maatregelen van de onderneming inzake leefmilieu, wat betreft hun invloed op de punten 1� tot 6�.
Dit systeem houdt rekening met de wisselwerking die er tussen de in het tweede lid bedoelde domeinen bestaat of kan bestaan.
```

### wellbeing-at-work-code-2017 p-dd0d50b379299f39c100bd49 (context by lk-2ea41258-8fb8-4e69-b647-d80d6cc4888e)

```text
Art. I.2-12.De werkgever evalueert regelmatig, in overleg met de leden van de hi�rarchische lijn en de diensten voor preventie en bescherming op het werk, het dynamisch risicobeheersingssysteem.
Hij houdt hierbij inzonderheid rekening met :
1� de jaarverslagen van de diensten voor preventie en bescherming op het werk;
2� de adviezen van het Comit� en, in voorkomend geval, deze van de met het toezicht belaste ambtenaar;
3� de gewijzigde omstandigheden die een aanpassing van de strategie in verband met het verrichten van een risicoanalyse op basis waarvan preventiemaatregelen worden vastgesteld, noodzakelijk maken;
4� de ongevallen, incidenten of feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk die zich in de onderneming of instelling hebben voorgedaan;
[1 5� de globale rapportering over de resultaten van het periodiek gezondheidstoezicht zoals bedoeld in artikel I.4-32, � 6;
6� in voorkomend geval het beleidsadvies van de externe dienst.]1
Rekening houdend met deze evaluatie stelt de werkgever ten minste ��nmaal om de vijf jaar een nieuw globaal preventieplan op volgens de bepalingen van artikel I.2-8.
----------
(1)<KB 2021-08-14/03, art. 3, 018; Inwerkingtreding : 01-01-2022>
```

### wellbeing-at-work-code-2017 p-a9da3ee6fa33518e97f69299 (context by lk-4b2344a6-d32a-4867-98a7-16c9261c50cc)

```text
Art. I.2-15. De werkgever neemt de gepaste maatregelen voor de organisatie van het onthaal van elke werknemer en vertrouwt die organisatie, in voorkomend geval, toe aan een lid van de hi�rarchische lijn.
Ingeval de werkgever zelf instaat voor de organisatie van het onthaal, tekent hijzelf het document bedoeld in artikel I.2-11, tweede lid, 9�.
De werkgever of, in voorkomend geval, een lid van de hi�rarchische lijn neemt eveneens de gepaste maatregelen om een ervaren werknemer aan te duiden om de werknemer te begeleiden. De werkgever kan eventueel zelf die begeleiding op zich nemen.
```

### wellbeing-at-work-code-2017 p-be8d3a87017a6faabd5ab53c (cited by lk-4b2344a6-d32a-4867-98a7-16c9261c50cc)

```text
Art. I.2-16.De werkgever geeft aan de leden van de hi�rarchische lijn en aan de werknemers alle informatie in verband met de risico's en de preventiemaatregelen die van toepassing zijn op het niveau van de organisatie in zijn geheel, op het niveau van elke groep van werkposten of functies en op de individuele werkpost of functie die zij nodig hebben voor de uitoefening van hun taak of die zij nodig hebben voor de bescherming van [1 hun welzijn]1 en deze van de andere werknemers.
Hij geeft hen eveneens de nodige informatie betreffende de noodprocedures en inzonderheid met betrekking tot de maatregelen die moeten worden genomen in geval van ernstig en onmiddellijk gevaar, en met betrekking tot de eerste hulp, de brandbestrijding en de evacuatie van de werknemers.
----------
(1)<KB 2024-05-12/20, art. 8, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-e090d76653949122e4e0272e (context by lk-4b2344a6-d32a-4867-98a7-16c9261c50cc)

```text
Art. I.2-17. � 1. De werkgever informeert de werknemers over de opdrachten en taken van de interne en de externe dienst en van de verschillende preventieadviseurs.
� 2. De werkgever vermeldt op een voor de werknemers gemakkelijk toegankelijke plaats de namen en de contactgegevens van de preventieadviseurs bevoegd voor arbeidsveiligheid, arbeidsgeneeskunde en psychosociale aspecten, en desgevallend de naam en de contactgegevens van de vertrouwenspersoon en van de externe dienst.
```

### wellbeing-at-work-code-2017 p-63ef3bb4b25786522038ba19 (context by lk-012da4b2-79cf-4f32-9da0-86aa256e502c)

```text
Art. I.2-26. Een werknemer die, in geval van een niet te vermijden, ernstig en onmiddellijk gevaar, zijn werkpost of een gevaarlijke zone verlaat, mag daar geen nadeel van ondervinden en moet worden beschermd tegen alle ongerechtvaardigde nadelige gevolgen daarvan.
Hij stelt onmiddellijk het bevoegde lid van de hi�rarchische lijn en de interne dienst hiervan in kennis.
HOOFDSTUK VI. [1 - Bijzondere preventiemaatregelen in geval van een epidemie of een pandemie]1
----------
(1)<Ingevoegd bij KB 2022-02-21/03, art. 2, 019; Inwerkingtreding : 07-03-2022>
```

### wellbeing-at-work-code-2017 p-a2ffa2118c7b2dfe71e0d9e0 (cited by lk-012da4b2-79cf-4f32-9da0-86aa256e502c)

```text
Art. I.2-27.[1 � 1. In geval van een epidemie of pandemie neemt de werkgever tijdig de bijzondere en passende preventiemaatregelen zoals bedoeld in dit artikel, ten aanzien van de werknemers en de andere personen die zich op de arbeidsplaats bevinden. Dit is het geval zolang de epidemische noodsituatie door de Koning is afgekondigd krachtens artikel 3 van de wet van 14 augustus 2021 betreffende de maatregelen van bestuurlijke politie tijdens een epidemische noodsituatie.
Tijdens een periode van 2 maanden die volgt op het einde van de epidemische noodsituatie bedoeld in het eerste lid, neemt de werkgever minstens de bijzondere en passende preventiemaatregelen die gelden tijdens fase 1 zoals bepaald in � 3.
� 2. De bijzondere preventiemaatregelen zijn veiligheids- en gezondheidsmaatregelen van materi�le, technische en/of organisatorische aard om het bewaren van voldoende afstand tussen personen maximaal te garanderen, het verspreiden van het infectieus agens op het werk te voorkomen, en de gevolgen van de epidemie of pandemie op de arbeidsplaats te beheersen en te beperken, met als doel ervoor te zorgen dat werknemers in een veilige en gezonde werkomgeving kunnen blijven werken in de context van een epidemie of pandemie. Het gaat om:
1� algemene maatregelen inzake informatie, instructies, sensibilisering, telewerk, ventilatie en verluchting, het bewaren van voldoende afstand tussen personen, het dragen van een mondmasker en hygi�ne;
2� maatregelen bij verplaatsingen van en naar de onderneming en bij dienstverplaatsingen;
3� maatregelen binnen de onderneming, inzonderheid op de werkplek, bij circulatie binnen de onderneming, tijdens rust- en lunchpauzes, in kleedkamers, douches en toiletten, tijdens vergaderingen en opleidingen, en tijdens bedrijfsfeesten, drinks, teambuildings en evenementen;
4� maatregelen bij contact met derden, inzonderheid met externen, bij werken met werknemers van buitenaf of met meerdere werkgevers op eenzelfde arbeidsplaats, of bij werken op verplaatsing, bij offsite werkzaamheden op werven, openbaar domein, parken en wegen;
5� maatregelen bij ziekte(symptomen), quarantaine en isolatie.
� 3. De bijzondere preventiemaatregelen vari�ren in functie van de ernst van de epidemie of van de pandemie in de onderneming en in de samenleving. Daartoe worden zij ingedeeld in 3 fases:
1� fase 1 (waakzaamheidsfase): maatregelen om de verspreiding van een infectieus agens in de onderneming te beheersen. Deze fase omvat het basisniveau van bescherming in geval van een epidemie of pandemie; deze fase is automatisch en minstens van toepassing van zodra de epidemie of pandemie door de Koning wordt afgekondigd, en eindigt 2 maanden na het einde van de epidemische noodsituatie.
2� fase 2 (interventiefase): maatregelen om een (dreigende) uitbraak onder controle te krijgen en/of de verspreiding van een infectieus agens te beperken, onder meer in het kader van clusterbeheer. Deze fase wordt geactiveerd:
- in de onderneming: door de werkgever na advies van de preventieadviseur-arbeidsarts, wanneer er sprake is van een verhoogde circulatie van het infectieus agens en/of een (dreigende) uitbraak in de onderneming;
- in alle ondernemingen van een sector: door een protocol gesloten in het (de) bevoegde paritaire comit�(s), wanneer er sprake is van een verhoogde circulatie van het infectieus agens en/of (dreigende) uitbraken in de betrokken sector;
- in alle of bepaalde ondernemingen of voor bepaalde activiteiten : door de bevoegde overheid, wanneer er sprake is van een verhoogde circulatie van het infectieus agens in het land of in ��n of meerdere delen ervan.
3� fase 3 (kritische fase): maatregelen om een (wijdverspreide) epidemie of pandemie in te dijken en een (gehele of gedeeltelijke) lockdown of sluiting van de onderneming(en) te vermijden. Deze fase wordt geactiveerd :
- in de onderneming: door de werkgever na advies van de preventieadviseur-arbeidsarts, wanneer er sprake is van een uitbraak en/of een sterk verhoogde circulatie van het infectieus agens in de onderneming;
- in alle ondernemingen van een sector: door een protocol gesloten in het (de) bevoegde paritaire comit�(s), wanneer er sprake is van uitbraken en/of een sterk verhoogde circulatie van het infectieus agens in de betrokken sector;
- in alle of bepaalde ondernemingen of voor bepaalde activiteiten: door de bevoegde overheid, wanneer er sprake is van een sterk verhoogde circulatie van het infectieus agens in het land of in ��n of meerdere delen ervan.
In geval van een verbetering van de epidemische situatie in de onderneming, de sector of in alle of bepaalde ondernemingen of voor bepaalde activiteiten, gebeurt de terugkeer naar een vorige fase volgens dezelfde procedure en door dezelfde bevoegde instantie als bij het activeren van een fase, zonder dat dit evenwel afbreuk kan doen aan de beslissing tot activering van een strengere fase genomen op een hoger beslissingsniveau.
� 4. De [2 FOD Werkgelegenheid]2 geeft in overleg met de sociale partners van de Hoge Raad invulling aan de bijzondere preventiemaatregelen in de vorm van een "Generieke Gids Veilig Werken tijdens een epidemie of een pandemie", rekening houdend met de aard en de specifieke eigenschappen van het infectieus agens en met de ernst van de epidemie of pandemie. Zij passen deze Gids indien nodig aan aan de evolutie van het infectieus agens en de actuele wetenschappelijke inzichten.
```

### wellbeing-at-work-code-2017 p-eeba4bf7d2a750aef1e48dd2 (cited by lk-012da4b2-79cf-4f32-9da0-86aa256e502c)

```text
De Generieke Gids kan op sectorniveau worden aangevuld met maatregelen die specifiek zijn voor de sector, na akkoord tussen de sociale partners van de sector.
De Generieke Gids en de sectorale aanvullingen worden bekendgemaakt op de website van de [2 FOD Werkgelegenheid]2.
� 5. Rekening houdend met de resultaten van de risicoanalyse, de aanbevelingen van experten en overheden, de circulatie van het infectieus agens in de samenleving en de re�le epidemische situatie in de onderneming, en na advies van de bevoegde preventieadviseur(s), neemt de werkgever de passende bijzondere preventiemaatregelen bedoeld in dit artikel, die aangepast zijn aan de concrete arbeidsomstandigheden en werkcontext. Hij neemt deze preventiemaatregelen op het niveau van de onderneming met inachtneming van de geldende regels van het sociaal overleg in de onderneming, inzonderheid met de ondernemingsraad en/of het comit�, overeenkomstig hun respectievelijke bevoegdheden.
De werkgever die de maatregelen neemt zoals bepaald in de Generieke Gids, in voorkomend geval aangevuld met maatregelen op sectorniveau, wordt vermoed de bijzondere preventiemaatregelen te hebben genomen en te hebben gehandeld in overeenstemming met � 1. Als de werkgever andere preventiemaatregelen neemt dan de maatregelen die zijn opgenomen in de Generieke Gids, moet hij kunnen aantonen dat deze andere maatregelen minstens een gelijkwaardig niveau van bescherming bieden.
� 6. De werkgever informeert de werknemers tijdig over de geldende preventiemaatregelen en verschaft hen de vereiste opleiding en instructies.
De werkgever informeert ook tijdig derden en de andere personen die aanwezig zijn op de arbeidsplaats over de geldende preventiemaatregelen.
� 7. Werkgever, werknemers en andere personen die zich op de arbeidsplaats bevinden, zijn ertoe gehouden de in de onderneming geldende preventiemaatregelen toe te passen.]1
----------
(1)<Ingevoegd bij KB 2022-02-21/03, art. 2, 019; Inwerkingtreding : 07-03-2022>
(2)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
TITEL 3. - PREVENTIE VAN PSYCHOSOCIALE RISICO'S OP HET WERK
HOOFDSTUK I. - Risicoanalyse en preventiemaatregelen
```

### wellbeing-at-work-code-2017 p-99fce003013385e573d49fcf (context by lk-012da4b2-79cf-4f32-9da0-86aa256e502c)

```text
Art. I.3-1. In het kader van de risicoanalyse uitgevoerd overeenkomstig artikel I.2-6 identificeert de werkgever inzonderheid de situaties die aanleiding kunnen geven tot psychosociale risico's op het werk.
Hij houdt inzonderheid rekening met de situaties die aanleiding kunnen geven tot stress of burn-out veroorzaakt door het werk of tot schade aan de gezondheid die voortvloeit uit conflicten verbonden aan het werk of uit geweld, pesterijen of ongewenst seksueel gedrag op het werk.
Hij bepaalt en evalueert de psychosociale risico's op het werk rekening houdend met de gevaren verbonden aan de elementen van de arbeidsorganisatie, de arbeidsinhoud, de arbeidsvoorwaarden, de arbeidsomstandigheden en de interpersoonlijke relaties op het werk.
De risicoanalyse van de psychosociale risico's wordt uitgevoerd door de werkgever met medewerking van de werknemers. De werkgever betrekt er de preventieadviseur psychosociale aspecten bij wanneer hij deel uitmaakt van de interne dienst. Bij ontstentenis, betrekt hij er de preventieadviseur psychosociale aspecten van de externe dienst bij wanneer de complexiteit van de analyse het vereist.
```

