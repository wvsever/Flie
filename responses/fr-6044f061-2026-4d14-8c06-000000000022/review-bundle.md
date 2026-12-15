# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 9.8,
  "detail": "run by the remote factory executor at 0215e7fffe1111b039acdd896b6afe2e0e06f344"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.2,
  "detail": "run by the remote factory executor at 0215e7fffe1111b039acdd896b6afe2e0e06f344"
 }
]
```

## lk-1a816371-209e-4a16-9ce1-baeef27d87e8

- inputSha256: `45e4de0bfb54ca1f023df713a1f0bf16ff8a1c88a554aa763ce4502fd73ca8c6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-1a816371-209e-4a16-9ce1-baeef27d87e8",
 "kind": "obligation",
 "title": "ASTRID Act of 8 June 1998 art. 22 (paragraphs added by Programme Act (I) 2006 art. 265): the owner of new large construction and infrastructure works (until 5 October 2018 the client, bouwheer) must install and maintain ASTRID radio coverage at its own cost when the safety commission requires it",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-632154b9-1590-46b5-90ea-d48b126b1246",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-d623cdda17108103f282c994",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Nieuwe, grote bouw- en infrastructuurwerken, waarvan de radiodekking niet tot stand was gebracht in de bovenvermelde overheidsopdracht, moeten voor een veiligheidsevaluatie voorgelegd worden aan een veiligheidscommissie."
  },
  {
   "id": "e2",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-d623cdda17108103f282c994",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Deze veiligheidscommissie oordeelt of de voorgelegde bouw- en infrastructuurwerken uit veiligheidsoverwegingen moeten voorzien worden van ASTRID-radiodekking voor de hulp- en veiligheidsdiensten."
  },
  {
   "id": "e3",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-d623cdda17108103f282c994",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien de veiligheidscommissie dit noodzakelijk oordeelt, wordt de bouwheer verplicht, te zijnen laste uitrustingen"
  },
  {
   "id": "e4",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-d623cdda17108103f282c994",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "te installeren en te onderhouden om in deze bouw- en infrastructuurwerken een minimale radiodekking tot stand te brengen ten behoeve van het ASTRID-netwerk voor de elektronische communicatie van de hulp- en veiligheidsdiensten."
  },
  {
   "id": "e5",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-d623cdda17108103f282c994",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Koning stelt, op advies van de commissie, eveneens bij een besluit vastgesteld na overleg in de Ministerraad, de criteria vast voor het bepalen van de bouw- en infrastructuurwerken, bedoeld in het eerste lid."
  },
  {
   "id": "e6",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-dfc37636bab688fa50722423",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wijzigingen van de wet van 8 juni 1998 betreffende de radiocommunicatie van de hulp- en veiligheidsdiensten."
  },
  {
   "id": "e7",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-e4b315befbfbf3ab1d7d950a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Inwerkingtreding : 7 januari 2007"
  },
  {
   "id": "e8",
   "sourceId": "astrid-act-1998",
   "sourceSha256": "d129bd3a6c5a4818db58f65804fbd5c362cc81ec294723dbae908b22682175bd",
   "passageId": "p-9803644a99f0b72d98f36d15",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Nieuwe, grote bouw- en infrastructuurwerken, waarvan de radiodekking niet tot stand was gebracht in de bovenvermelde overheidsopdracht, moeten voor een veiligheidsevaluatie voorgelegd worden aan een veiligheidscommissie."
  },
  {
   "id": "e9",
   "sourceId": "astrid-act-1998",
   "sourceSha256": "d129bd3a6c5a4818db58f65804fbd5c362cc81ec294723dbae908b22682175bd",
   "passageId": "p-9803644a99f0b72d98f36d15",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "eigenaar van de voormelde bouw- en infrastructuurwerken]1 verplicht, te zijnen laste uitrustingen, met name radiostations in de zin van artikel 2, 38"
  },
  {
   "id": "e10",
   "sourceId": "astrid-act-1998",
   "sourceSha256": "d129bd3a6c5a4818db58f65804fbd5c362cc81ec294723dbae908b22682175bd",
   "passageId": "p-9803644a99f0b72d98f36d15",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "te installeren en te onderhouden om in deze bouw- en infrastructuurwerken een minimale radiodekking tot stand te brengen ten behoeve van het ASTRID-netwerk"
  },
  {
   "id": "e11",
   "sourceId": "astrid-act-1998",
   "sourceSha256": "d129bd3a6c5a4818db58f65804fbd5c362cc81ec294723dbae908b22682175bd",
   "passageId": "p-9803644a99f0b72d98f36d15",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de criteria vast voor het bepalen van de bouw- en infrastructuurwerken, bedoeld in het eerste lid.)"
  },
  {
   "id": "e12",
   "sourceId": "astrid-act-1998",
   "sourceSha256": "d129bd3a6c5a4818db58f65804fbd5c362cc81ec294723dbae908b22682175bd",
   "passageId": "p-9803644a99f0b72d98f36d15",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "<L 2006-12-27/30, art. 265, 004; Inwerkingtreding : 01-07-2007>"
  },
  {
   "id": "e13",
   "sourceId": "astrid-act-1998",
   "sourceSha256": "d129bd3a6c5a4818db58f65804fbd5c362cc81ec294723dbae908b22682175bd",
   "passageId": "p-9803644a99f0b72d98f36d15",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(1)<W 2018-07-15/08, art. 1, 005; Inwerkingtreding : 05-10-2018>"
  },
  {
   "id": "e14",
   "sourceId": "astrid-act-1998",
   "sourceSha256": "d129bd3a6c5a4818db58f65804fbd5c362cc81ec294723dbae908b22682175bd",
   "passageId": "p-e08f862c7f013d3a4d28f6b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "tekstbijwerking tot 25-09-2018"
  },
  {
   "id": "e15",
   "sourceId": "astrid-act-1998",
   "sourceSha256": "d129bd3a6c5a4818db58f65804fbd5c362cc81ec294723dbae908b22682175bd",
   "passageId": "p-356e4580729d5ee2b332649f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wet van 15-07-2018 gepubliceerd op 25-09-2018"
  },
  {
   "id": "e16",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-f42e4f4d9f717333bb3a32a9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Artikel 264 treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt."
  },
  {
   "id": "e17",
   "sourceId": "astrid-safety-commission-royal-decree-2008-07-25",
   "sourceSha256": "2ac5ede218af6922871d030054ccd3699e3df8e3542e220ebf32528856357474",
   "passageId": "p-2070678e1514a4aed5aef86c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De overheid die een aanvraag voor een stedenbouwkundige vergunning heeft ontvangen voor een nieuw bouw- of infrastructuurwerk dat valt onder de criteria van het koninklijk besluit zoals bedoeld in artikel 22, derde lid, laatste zin, van de wet, maakt hiervan een dossier op en maakt het onverwijld over aan de commissie."
  },
  {
   "id": "e18",
   "sourceId": "astrid-safety-commission-royal-decree-2008-07-25",
   "sourceSha256": "2ac5ede218af6922871d030054ccd3699e3df8e3542e220ebf32528856357474",
   "passageId": "p-2070678e1514a4aed5aef86c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De commissie kan alle nuttige informatie opvragen bij de bouwheer en bij de overheid bedoeld in"
  },
  {
   "id": "e19",
   "sourceId": "astrid-safety-commission-royal-decree-2008-07-25",
   "sourceSha256": "2ac5ede218af6922871d030054ccd3699e3df8e3542e220ebf32528856357474",
   "passageId": "p-4b162989cfa9a7cfda08c0d4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "per aangetekende brief opgestuurd naar de bouwheer en naar de overheid bedoeld in artikel 8."
  },
  {
   "id": "e20",
   "sourceId": "astrid-safety-commission-royal-decree-2008-07-25",
   "sourceSha256": "2ac5ede218af6922871d030054ccd3699e3df8e3542e220ebf32528856357474",
   "passageId": "p-4b162989cfa9a7cfda08c0d4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "geen beslissing van de commissie heeft ontvangen binnen de termijn bedoeld in"
  },
  {
   "id": "e21",
   "sourceId": "astrid-safety-commission-royal-decree-2008-07-25",
   "sourceSha256": "2ac5ede218af6922871d030054ccd3699e3df8e3542e220ebf32528856357474",
   "passageId": "p-4b162989cfa9a7cfda08c0d4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "dient de ASTRID-radiodekking niet noodzakelijk te worden geacht."
  },
  {
   "id": "e22",
   "sourceId": "astrid-coverage-criteria-royal-decree-2013-12-15",
   "sourceSha256": "8b9bb8ecdf396268dd99ace792c140156a362252451fca132efb807e74abd3d4",
   "passageId": "p-dbcef822b7fc835adab00540",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moet worden verstaan deze waarvoor een stedenbouwkundige aanvraag werd ingediend na de inwerkingtreding van het onderhavig besluit."
  },
  {
   "id": "e23",
   "sourceId": "astrid-coverage-criteria-royal-decree-2013-12-15",
   "sourceSha256": "8b9bb8ecdf396268dd99ace792c140156a362252451fca132efb807e74abd3d4",
   "passageId": "p-dbcef822b7fc835adab00540",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor publiek toegankelijke bouw- en infrastructuurwerken waar, omwille van de dagelijkse activiteiten of bijzondere evenementen die er plaats vinden, een toeloop van meer dan 150 mensen te verwachten valt;"
  },
  {
   "id": "e24",
   "sourceId": "astrid-coverage-criteria-royal-decree-2013-12-15",
   "sourceSha256": "8b9bb8ecdf396268dd99ace792c140156a362252451fca132efb807e74abd3d4",
   "passageId": "p-dbcef822b7fc835adab00540",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bouw- en infrastructuurwerken die beschikken over een ondergrondse ruimte, groter dan 25 m2, die voor het publiek toegankelijk is of waarin gevaarlijke stoffen of preparaten"
  },
  {
   "id": "e25",
   "sourceId": "astrid-coverage-criteria-royal-decree-2013-12-15",
   "sourceSha256": "8b9bb8ecdf396268dd99ace792c140156a362252451fca132efb807e74abd3d4",
   "passageId": "p-dbcef822b7fc835adab00540",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bouw- en infrastructuurwerken die al dan niet toegankelijk zijn voor het publiek waarvan de grondoppervlakte meer dan 2 500 m bedraagt."
  },
  {
   "id": "e26",
   "sourceId": "astrid-safety-commission-royal-decree-2008-07-25",
   "sourceSha256": "2ac5ede218af6922871d030054ccd3699e3df8e3542e220ebf32528856357474",
   "passageId": "p-2070678e1514a4aed5aef86c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "<KB 2013-12-15/58, art. 3, 002; Inwerkingtreding : 01-05-2014>"
  },
  {
   "id": "e27",
   "sourceId": "astrid-safety-commission-royal-decree-2008-07-25",
   "sourceSha256": "2ac5ede218af6922871d030054ccd3699e3df8e3542e220ebf32528856357474",
   "passageId": "p-2070678e1514a4aed5aef86c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij stilzitten van de bevoegde overheid kan de commissie op eigen initiatief het dossier bedoeld in"
  },
  {
   "id": "e28",
   "sourceId": "astrid-coverage-criteria-royal-decree-2013-12-15",
   "sourceSha256": "8b9bb8ecdf396268dd99ace792c140156a362252451fca132efb807e74abd3d4",
   "passageId": "p-5b36e98e446acc5d5384b31e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit besluit treedt in werking op de eerste dag van de derde maand na de bekendmaking ervan in het Belgisch Staatsblad."
  }
 ],
 "actor": {
  "text": "The owner of new large construction or infrastructure works whose radio coverage was not provided under the original ASTRID public contract. The 2006 wording named the client (bouwheer); the Act of 15 July 2018 (art. 1) replaced it by the owner of the works from 5 October 2018.",
  "evidenceIds": [
   "e1",
   "e3",
   "e8",
   "e9",
   "e13",
   "e15"
  ]
 },
 "action": {
  "text": "If the safety commission considers it necessary, installs and maintains at its own cost equipment, in particular radio stations within the meaning of art. 2, 38° of the Electronic Communications Act of 13 June 2005, giving minimum ASTRID coverage for the emergency and security services within the works. The Act says only that the works 'must be submitted' to a safety commission (passive) and does not name who submits them; under the royal decree of 25 July 2008 (art. 8, § 1) the authority that received the planning-permit application compiles the dossier and sends it to the commission without delay. If the competent authority remains inactive, the commission may compile that dossier on its own initiative; the commission may also request useful information from the bouwheer and the permitting authority (§ 2).",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e8",
   "e9",
   "e10",
   "e17",
   "e18",
   "e27"
  ]
 },
 "conditions": [
  {
   "text": "The works are designated under criteria set by royal decree on the commission's advice; the commission's composition and working are also set by royal decree.",
   "evidenceIds": [
    "e5",
    "e11"
   ]
  },
  {
   "text": "Criteria (royal decree of 15 December 2013, art. 1): 'new' works are those whose planning application was filed after that decree entered into force (art. 4: the first day of the third month after publication in the Belgian Official Gazette; reported publication 4 February 2014, hence 1 May 2014, subject to the source limitation). 'Large' works meet at least one of these criteria: publicly accessible works where more than 150 people are expected because of daily activities or special events; works with an underground space larger than 25 m² that is open to the public or stores the specified dangerous substances or preparations; or works whose ground surface exceeds 2,500 m², whether publicly accessible or not. The archived Justel extraction omits the squared unit in the last criterion; both published-language reproductions of the decree confirm m². See source limitation.",
   "evidenceIds": [
    "e22",
    "e23",
    "e24",
    "e25",
    "e28"
   ]
  },
  {
   "text": "The commission's decision is sent by registered letter to the bouwheer and to the permitting authority at the latest 14 days before the end of the permit term; if the authority receives no decision in time, ASTRID coverage is deemed not necessary (royal decree of 25 July 2008, art. 9).",
   "evidenceIds": [
    "e19",
    "e20",
    "e21"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Justel's consolidation of the ASTRID Act gives 1 July 2007 as the entry into force of the paragraphs added by art. 265; the Programme Act itself has no specific entry-into-force rule for art. 265 (art. 266 concerns only art. 264), and its general date is 7 January 2007. The source of the 1 July 2007 date was not found. The owner replaced the client as the obliged person from 5 October 2018.",
   "evidenceIds": [
    "e6",
    "e7",
    "e12",
    "e16",
    "e13",
    "e14"
   ]
  },
  {
   "text": "The procedure of art. 8 of the royal decree of 25 July 2008 applies in the wording given by the royal decree of 15 December 2013 from 1 May 2014.",
   "evidenceIds": [
    "e26"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-371ff573dd714cf19001db6c79edbbf5. Real article: art. 265 of the Programme Act (I) 2006, adding paragraphs to art. 22 of the Act of 8 June 1998 on radio communication of emergency and security services.",
  "Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. It is legislation (an Act), so no generally-binding royal decree is involved.",
  "Current text read in the Justel consolidation of the ASTRID Act (astrid-act-1998, text updated to 25 September 2018): art. 22 keeps the paragraphs added in 2006, with one change, 'bouwheer' replaced by 'eigenaar van de voormelde bouw- en infrastructuurwerken' by the Act of 15 July 2018 (art. 1, in force 5 October 2018). Justel lists no later amendment of the Act. The implementing royal decrees are archived and read for the procedure and criteria: royal decree of 25 July 2008 on the safety commission (astrid-safety-commission-royal-decree-2008-07-25, arts. 8 and 9, art. 8 as amended by the royal decree of 15 December 2013, in force 1 May 2014) and royal decree of 15 December 2013 on the criteria (astrid-coverage-criteria-royal-decree-2013-12-15, art. 1). The royal decrees still name the bouwheer; whether they were adapted to the 2018 change to the owner was not verified. The date is corroborated by art. 4 of the 2013 decree and its publication on 4 February 2014; the official FPS Interior 2023 consolidation confirms the amendments took effect on 1 May 2014.",
  "Entry into force differs between sources: the Programme Act's general date is 7 January 2007 (title block of the Programme Act consolidation) and art. 266 sets a date only for art. 264, while the ASTRID consolidation annotates art. 22 with 'Inwerkingtreding : 01-07-2007'. No instrument fixing 1 July 2007 was found; no Flie behaviour depends on the date (documentation only).",
  "The extracted text renders accented characters and the section and degree signs as a replacement character; quotes keep it or stop before it, so article numbers such as 2° are partly paraphrased in the claims.",
  "For Flie: concerns the owner of large works (tunnels, large buildings), not ordinary contractors; at most a project-level note. No worker-facing behaviour.",
  "LR5 improvement 2026-12-11: the owner's action no longer includes submitting the works to the commission: art. 22 uses the passive and the royal decree of 25 July 2008 (art. 8, § 1, e17) has the permitting authority send the dossier; the decision route and the lapse without a timely decision (art. 9, e19 to e21) and the criteria of the royal decree of 15 December 2013, art. 1 (e22 to e25) are now conditions, and the limitation that the implementing decrees were not read is corrected.",
  "A prior revision was reviewed by Opus against the saved texts; the current revision is not independently approved or validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.",
  "External QA correction 2026-12-11 (GPT-6.2), issue #217: art. 8 § 2 condition is directly present in archived passage p-2070678e1514a4aed5aef86c and corroborated by FPS Interior's October 2023 consolidation, p. 2 (https://civieleveiligheid.be/sites/default/files/imported_files/2008-07-25kb_vi-iv_astrid_veiligheidscommissie._16-10-2023.pdf). Both Dutch and French reproductions of the original decree, NUMAC 2013000848, art. 1 § 2(3°), expressly show square metres (https://etaamb.openjustice.be/nl/koninklijk-besluit-van-15-december-2013_n2013000848 and https://etaamb.openjustice.be/fr/arrete-royal-du-15-decembre-2013_n2013000848). Art. 4 sets commencement on the first day of the third month after publication, i.e. 1 May 2014. Direct authentic Gazette retrieval failed; preserve archived e25 exactly and request authenticated source re-acquisition before factory acceptance. The 2023 official consolidation still uses bouwheer for procedural communications. This improvement is not an independent review or factory-ready approval. Boundary probes: authority inactive vs active; 150 vs 151 persons; 25 vs >25 m² with qualifying use; 2,500 vs >2,500 m²; no timely commission decision. No new proposition or executable rule.",
  "Residual QA follow-up to PR #233 and merged PR #236: direct archived Article 4 evidence now supports the commencement condition; authentic Gazette verification remains open. No change to thresholds or procedural duties and no independent approval."
 ]
}
```

### programme-act-2006-12-27 p-1f804ff9a5094b13174e48b7 (context)

```text
Art. 264. In artikel 18 van de wet van 8 juni 1998 betreffende de radiocommunicatie van de hulp- en veiligheidsdiensten worden de volgende wijzigingen aangebracht :
1� in � 1 wordt het woord " vier " vervangen door het woord " twee ";
2� � 3 wordt vervangen als volgt :
" � 3. Een lid van het college van commissarissen wordt benoemd door het Rekenhof. Het andere lid wordt benoemd door de algemene vergadering van de aandeelhouders.
Het lid dat wordt benoemd door het Rekenhof, wordt benoemd onder de leden van het Rekenhof. Het andere lid wordt benoemd onder de leden, natuurlijke of rechtspersonen, van het Instituut der Bedrijfsrevisoren, in overeenstemming met artikel 130 van de wet van 7 mei 1999 houdende het Wetboek van vennootschappen. "
```

### programme-act-2006-12-27 p-d623cdda17108103f282c994 (cited)

```text
Art. 265. Artikel 22 van dezelfde wet wordt aangevuld met de volgende leden :
" Nieuwe, grote bouw- en infrastructuurwerken, waarvan de radiodekking niet tot stand was gebracht in de bovenvermelde overheidsopdracht, moeten voor een veiligheidsevaluatie voorgelegd worden aan een veiligheidscommissie. Deze veiligheidscommissie oordeelt of de voorgelegde bouw- en infrastructuurwerken uit veiligheidsoverwegingen moeten voorzien worden van ASTRID-radiodekking voor de hulp- en veiligheidsdiensten. Indien de veiligheidscommissie dit noodzakelijk oordeelt, wordt de bouwheer verplicht, te zijnen laste uitrustingen, met name radiostations in de zin van artikel 2, 38�, van de wet van 13 juni 2005 betreffende de elektronische communicatie, te installeren en te onderhouden om in deze bouw- en infrastructuurwerken een minimale radiodekking tot stand te brengen ten behoeve van het ASTRID-netwerk voor de elektronische communicatie van de hulp- en veiligheidsdiensten.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de samenstelling en de werking van deze veiligheidscommissie en preciseert haar opdrachten. De Koning stelt, op advies van de commissie, eveneens bij een besluit vastgesteld na overleg in de Ministerraad, de criteria vast voor het bepalen van de bouw- en infrastructuurwerken, bedoeld in het eerste lid. "
```

### programme-act-2006-12-27 p-f42e4f4d9f717333bb3a32a9 (context)

```text
Art. 266. Artikel 264 treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
HOOFDSTUK III. - Federale politie.
Afdeling 1. - Wijziging van de programmawet van 31 december 2003.
```

### programme-act-2006-12-27 p-c0165b02bb7c6bed9d4ee717 (context)

```text
Art. 262. In artikel 69, eerste lid, van de wet van 30 maart 1994 houdende sociale bepalingen, worden de woorden " of, voor de in 1� bedoelde overeenkomsten, meerjaarlijkse " ingevoegd tussen het woord " jaarlijkse " en het woord " toelage ".
Afdeling 2. - Wijziging van de programmawet van 2 januari 2001.
```

### programme-act-2006-12-27 p-dfc37636bab688fa50722423 (cited)

```text
Art. 263. Artikel 66, � 2, 1�, van de programmawet van 2 januari 2001, gewijzigd bij de programmawet van 30 december 2001, wordt aangevuld als volgt :
" Voor het begrotingsjaar 2007 wordt de doorstorting beperkt tot 20.902 duizend EUR. "
HOOFDSTUK II. - Wijzigingen van de wet van 8 juni 1998 betreffende de radiocommunicatie van de hulp- en veiligheidsdiensten.
```

### programme-act-2006-12-27 p-73553fbc96b8253da6ef50e6 (context)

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
Dossiernummer : 2006122730
Naar boven
Naar boven
```

### programme-act-2006-12-27 p-e4b315befbfbf3ab1d7d950a (cited)

```text
Titel
2006021362
27 DECEMBER 2006. - Programmawet (I). (NOTA : Raadpleging van vroegere versies vanaf 28-12-2006 en tekstbijwerking tot 04-06-2024)
Bron: Kanselarij van de Eerste Minister
Publicatie: 28 december 2006
Nummer: 2006021362
bladzijde: 75178
Dossiernummer: 2006-12-27/30
Inwerkingtreding : 7 januari 2007
Opheffing : 1 april 2007 (ART. 206)
Erratum :Publicatie van 24 januari 2007, nummer 2007200103, bladzijde 3067 beeld van de offici�le publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2004003022 2005003682 2006003099 2006003339 2003012228 2006022887 2003003368 1991071751 2006014273 1968080501 2005021090 1971063001 1947062660 2006202314 2005021182 1993009167 1923053150 2006022703 2000003794 2003021248 2006022732 1939121901 1991022051 1978080401 2006202312 1978102310 2002012455 1967102410 2005021099 1997003241 1996022170 2000022082 1970060309 1971041001 2003003367 2003022481 2005021175 1970072012 1865050550 1936033102 1939113002 1984021127 1965041207 2006009449 1981001048 1991003014 1997022063 2001022201 1927030201 1944122850 1967101056 1969062710 2001012803 1998021488 1994021117 1984022160 1997022010 1967111030 2002021488 1969070305 2004021170 2003012302 1991021064
49 gearchiveerde versies
111 uitvoeringbesluiten
```

### programme-act-2006-12-27 p-3956ef9a6ee3c373def1179f (context)

```text
Inhoudstafel
TITEL I. - Algemene bepaling.
```

### astrid-act-1998 p-3500358fca9fbd291c14c3f7 (context)

```text
Art. 21. Voor de toepassing van de wet van 2 april 1962 betreffende de Federale Investeringsmaatschappij en de gewestelijke investeringsmaatschappijen wordt de deelneming van de Federale Investeringsmaatschappij in het kapitaal van A.S.T.R.I.D. geacht te zijn verworven met toepassing van artikel 2, � 3, van dezelfde wet.
```

### astrid-act-1998 p-9803644a99f0b72d98f36d15 (cited)

```text
Art. 22.De lopende overheidsopdracht betreffende het digitaal trunking radiocommunicatienetwerk wordt door de Staat, vertegenwoordigd door de Minister van Binnenlandse Zaken, gegund voor rekening van A.S.T.R.I.D., overeenkomstig de wettelijke en reglementaire bepalingen waaraan deze opdracht thans is onderworpen.
(Nieuwe, grote bouw- en infrastructuurwerken, waarvan de radiodekking niet tot stand was gebracht in de bovenvermelde overheidsopdracht, moeten voor een veiligheidsevaluatie voorgelegd worden aan een veiligheidscommissie. Deze veiligheidscommissie oordeelt of de voorgelegde bouw- en infrastructuurwerken uit veiligheidsoverwegingen moeten voorzien worden van ASTRID-radiodekking voor de hulp- en veiligheidsdiensten. Indien de veiligheidscommissie dit noodzakelijk oordeelt, wordt de [1 eigenaar van de voormelde bouw- en infrastructuurwerken]1 verplicht, te zijnen laste uitrustingen, met name radiostations in de zin van artikel 2, 38�, van de wet van 13 juni 2005 betreffende de elektronische communicatie, te installeren en te onderhouden om in deze bouw- en infrastructuurwerken een minimale radiodekking tot stand te brengen ten behoeve van het ASTRID-netwerk voor de elektronische communicatie van de hulp- en veiligheidsdiensten.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de samenstelling en de werking van deze veiligheidscommissie en preciseert haar opdrachten. De Koning stelt, op advies van de commissie, eveneens bij een besluit vastgesteld na overleg in de Ministerraad, de criteria vast voor het bepalen van de bouw- en infrastructuurwerken, bedoeld in het eerste lid.) <L 2006-12-27/30, art. 265, 004; Inwerkingtreding : 01-07-2007>
----------
(1)<W 2018-07-15/08, art. 1, 005; Inwerkingtreding : 05-10-2018>
```

### astrid-act-1998 p-9e1f62fc8750c3d2fabfd001 (context)

```text
Art. 23. Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt.
```

### astrid-act-1998 p-27f4d5820fc0684dae017313 (context)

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
Dossiernummer : 1998060833
Naar boven
Naar boven
```

### astrid-act-1998 p-e08f862c7f013d3a4d28f6b4 (cited)

```text
Titel
1998000389
8 JUNI 1998. - Wet betreffende de radiocommunicatie van de hulp- en veiligheidsdiensten. (NOTA : Raadpleging van vroegere versies vanaf 13-06-1998 en tekstbijwerking tot 25-09-2018)
Bron: Binnenlandse Zaken
Publicatie: 13 juni 1998
Nummer: 1998000389
bladzijde: 19453
Dossiernummer: 1998-06-08/33
Inwerkingtreding : 13 juni 1998
4 gearchiveerde versies
81 uitvoeringbesluiten
```

### astrid-act-1998 p-a1886449b1a9ff22c9d57815 (context)

```text
Inhoudstafel
```

### astrid-act-1998 p-32ca45d6792817d584b0acef (context)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
De Kamers hebben aangenomen en Wij bekrachtigen hetgeen volgt :
```

### astrid-act-1998 p-356e4580729d5ee2b332649f (cited)

```text
Wijziging(en)
Wet van 15-07-2018 gepubliceerd op 25-09-2018
Gewijzigd artikel :22
Wet van 20-07-2005 gepubliceerd op 29-07-2005
Gewijzigde artikelen :
3; 12
Wet van 13-06-2005 gepubliceerd op 20-06-2005
Gewijzigde artikelen :
3; 12
```

### astrid-act-1998 p-9bb51525fb4f51f4d26767e9 (context)

```text
Links
https://www.ejustice.just.fgov.be/eli/wet/1998/06/08/1998000389/justel Link kopi�ren
Beeld van de offici�le publicatie
```

### programme-act-2006-12-27 p-cc982feb558ca58a88d4608c (context)

```text
Art. 267. In artikel 406, � 3, van de programmawet van 22 december 2003, gewijzigd bij de programmawet van 27 december 2004, worden de woorden " basisallocaties 17-90-31-1122 en 17-90-31-1223 " vervangen door de woorden " basisallocaties 17-90-61-1122 en 17-90-61-1223 ".
```

### astrid-safety-commission-royal-decree-2008-07-25 p-9ab07592bd1dfb3e06c54ed5 (context)

```text
Art. 7. � 1. Aan de leden van de commissie wordt een presentiegeld toegekend van 50 euro per vergadering van minstens twee uur.
Het federale Rijkspersoneel die lid zijn van de commissie ontvangen het presentiegeld uitsluitend voor vergaderingen die buiten de diensturen plaatshebben.
� 2. De mobiliteitsregeling die geldt voor de wedden van het personeel van de federale overheidsdiensten is eveneens van toepassing op de presentiegelden bedoeld in � 1. Zij worden gekoppeld aan een spilindex 138,01.
```

### astrid-safety-commission-royal-decree-2008-07-25 p-2070678e1514a4aed5aef86c (cited)

```text
Art. 8.� 1. De overheid die een aanvraag voor een stedenbouwkundige vergunning heeft ontvangen voor een nieuw bouw- of infrastructuurwerk dat valt onder de criteria van het koninklijk besluit zoals bedoeld in artikel 22, derde lid, laatste zin, van de wet, maakt hiervan een dossier op en maakt het onverwijld over aan de commissie.
[1 Het dossier bedoeld in het eerste lid bevat de volgende informatie :
1� de beschrijving van het gebouw, met inbegrip van de plannen;
2� de beschrijving van de bouwwerkzaamheden die het voorwerp zijn van de vergunning;
3� de onthaalcapaciteit van het bouw- of infrastructuurwerk (in aantal personen);
4� de activiteiten die georganiseerd worden in het bouw- of infrastructuurwerk;
5� de evaluatie van de risico's die aanwezig zijn in het bouw- of infrastructuurwerk.]1
De bevoegde overheid vermeldt in het dossier de termijn waarbinnen de overheid de stedenbouwkundige vergunning dient af te leveren.
� 2. Bij stilzitten van de bevoegde overheid kan de commissie op eigen initiatief het dossier bedoeld in � 1 samenstellen.
De commissie kan alle nuttige informatie opvragen bij de bouwheer en bij de overheid bedoeld in � 1.
----------
(1)<KB 2013-12-15/58, art. 3, 002; Inwerkingtreding : 01-05-2014>
```

### astrid-safety-commission-royal-decree-2008-07-25 p-4b162989cfa9a7cfda08c0d4 (context)

```text
Art. 9. � 1. De commissie beslist over de mate waarin het beschouwde bouw- of infrastructuurwerk van ASTRID-radiodekking moet worden voorzien.
De beslissing van de commissie wordt ten laatste 14 dagen voor het einde van de termijn bedoeld in artikel 8, � 1, tweede lid, per aangetekende brief opgestuurd naar de bouwheer en naar de overheid bedoeld in artikel 8.
� 2. Indien de overheid bedoeld in artikel 8 geen beslissing van de commissie heeft ontvangen binnen de termijn bedoeld in � 1, tweede lid, dient de ASTRID-radiodekking niet noodzakelijk te worden geacht.
```

### astrid-safety-commission-royal-decree-2008-07-25 p-8ff2c79b6d0cf4c36ee88291 (context)

```text
Art. 10. Onze Minister van Binnenlandse Zaken is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 25 juli 2008.
ALBERT
Van Koningswege :
De Minister van Binnenlandse Zaken,
P. DEWAEL.
```

### astrid-coverage-criteria-royal-decree-2013-12-15 p-648ac594234e59763a56a371 (context)

```text
Tekst
```

### astrid-coverage-criteria-royal-decree-2013-12-15 p-dbcef822b7fc835adab00540 (cited)

```text
Artikel 1. � 1. Onder "nieuwe bouw- en infrastructuurwerken", zoals bedoeld in artikel 22 van de wet van 8 juni 1998 betreffende de radiocommunicatie van de hulp- en veiligheidsdiensten, moet worden verstaan deze waarvoor een stedenbouwkundige aanvraag werd ingediend na de inwerkingtreding van het onderhavig besluit.
� 2. Onder "grote bouw- en infrastructuurwerken", zoals bedoeld in artikel 22 van dezelfde wet moet worden verstaan :
1� voor publiek toegankelijke bouw- en infrastructuurwerken waar, omwille van de dagelijkse activiteiten of bijzondere evenementen die er plaats vinden, een toeloop van meer dan 150 mensen te verwachten valt;
2� bouw- en infrastructuurwerken die beschikken over een ondergrondse ruimte, groter dan 25 m2, die voor het publiek toegankelijk is of waarin gevaarlijke stoffen of preparaten in de zin van artikel 1, � 2, van het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan opgeslagen zijn;
3� bouw- en infrastructuurwerken die al dan niet toegankelijk zijn voor het publiek waarvan de grondoppervlakte meer dan 2 500 m bedraagt.
```

### astrid-coverage-criteria-royal-decree-2013-12-15 p-70c67909d3109b9e0494f637 (context)

```text
Art. 2. Artikel 6 van het koninklijk besluit van 25 juli 2008 tot vaststelling van de nadere regels voor de samenstelling en de werking van de ASTRID-veiligheidscommissie en tot precisering van de opdrachten daarvan, wordt aangevuld met een lid, luidende :
"Dit verslag kan eventueel voorstellen bevatten tot aanpassing van de criteria voor het bepalen van de bouw- en infrastructuurwerken zoals bedoeld in artikel 22 van de wet van 8 juni 1998 betreffende de radiocommunicatie van de hulp- en veiligheidsdiensten."
```

### astrid-coverage-criteria-royal-decree-2013-12-15 p-9c0ed0be320a1a8870cfd387 (context)

```text
Art. 3. In artikel 8, � 1, van hetzelfde besluit wordt tussen het eerste en het tweede lid een lid ingevoegd, luidende :
"Het dossier bedoeld in het eerste lid bevat de volgende informatie :
1� de beschrijving van het gebouw, met inbegrip van de plannen;
2� de beschrijving van de bouwwerkzaamheden die het voorwerp zijn van de vergunning;
3� de onthaalcapaciteit van het bouw- of infrastructuurwerk (in aantal personen);
4� de activiteiten die georganiseerd worden in het bouw- of infrastructuurwerk;
5� de evaluatie van de risico's die aanwezig zijn in het bouw- of infrastructuurwerk."
```

### astrid-coverage-criteria-royal-decree-2013-12-15 p-5b36e98e446acc5d5384b31e (cited)

```text
Art. 4. Dit besluit treedt in werking op de eerste dag van de derde maand na de bekendmaking ervan in het Belgisch Staatsblad.
```

### astrid-coverage-criteria-royal-decree-2013-12-15 p-152205d4146a0a51bc04d56e (context)

```text
Art. 5. Onze Minister van Binnenlandse Zaken is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 15 december 2013.
FILIP
Van Koningswege :
De Minister van Binnenlandse Zaken,
Mevr. J. MILQUET
```

## lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e

- inputSha256: `9178c371a5b934d8ad8fef199c5f8cbbb013d035c39d872520be7608092128af`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e",
 "kind": "prohibition",
 "title": "Brussels pesticides ordinance art. 7 § 1: vulnerable-group and annex IV protection distances",
 "jurisdiction": "BE-BRU",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e8",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-38f9e4b2d42d8eac05223ce0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel A, van deze ordonnantie en op minder dan 50 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen."
  },
  {
   "id": "e11",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mogen bepaalde pesticiden gebruikt worden omwille van de volksgezondheid of de openbare veiligheid, het natuurbehoud of de bescherming van het plantaardige erfgoed"
  },
  {
   "id": "e12",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "in laatste instantie, voor de beperkte en lokale behandeling met een sproeislang of een rugsproeier op de volgende soorten :"
  },
  {
   "id": "e13",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8"
  },
  {
   "id": "e23",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-38f9e4b2d42d8eac05223ce0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel B, van deze ordonnantie en op minder dan 10 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen."
  },
  {
   "id": "e24",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-38f9e4b2d42d8eac05223ce0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het gebruik van pesticiden is verboden op minder dan 50 meter van onthaal- of verblijfsgebouwen van kwetsbare groepen gelegen in een van de inrichtingen vermeld in bijlage IV, deel C, van deze ordonnantie zonder dat dit verbod van toepassing is over de perceelgrens heen."
  },
  {
   "id": "e33",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In afwijking op de artikelen 6, "
  },
  {
   "id": "e34",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "met naleving van de beginselen van ge"
  },
  {
   "id": "e35",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De gebruikte pesticiden mogen geen symbool T of C dragen"
  },
  {
   "id": "e36",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "of geen pictogram(men) SGH05, SGH06 of SGH08 dragen"
  }
 ],
 "actor": {
  "text": "User of plant protection products on or near covered places in Brussels.",
  "evidenceIds": [
   "e8",
   "e23",
   "e24"
  ]
 },
 "action": {
  "text": "Does not apply pesticides at Annex IV A/B sites or within the strict distance limits stated in Article 7, § 1, subject to the parcel boundary and applicable Article 9 derogation.",
  "evidenceIds": [
   "e8",
   "e23",
   "e24"
  ]
 },
 "conditions": [
  {
   "text": "Article 7, § 1 prohibits application on Annex IV part A sites and at distances strictly less than 50 metres from them; on part B sites and at distances strictly less than 10 metres from them; and at distances strictly less than 50 metres from reception or accommodation buildings for vulnerable groups in part C establishments. None of these prohibitions extends beyond the respective parcel boundary.",
   "evidenceIds": [
    "e8",
    "e23",
    "e24"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "By derogation from art. 6, § 1, art. 7, § 1 and art. 8, § 1, a) to c) only, certain pesticides may be used for public health or safety, nature conservation or plant heritage, respecting the principles of integrated pest management, as a last resort, for limited and local treatment with a spray lance or knapsack sprayer of the listed species (certain thistles and docks, invasive species, harmful organisms). The products may not bear the T or C symbol or the SGH05, SGH06 or SGH08 pictograms. No derogation is allowed in the buffer zones of art. 8, § 2.",
   "evidenceIds": [
    "e33",
    "e11",
    "e34",
    "e12",
    "e35",
    "e36",
    "e13"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "GPT-6.2 draft correction 2026-12-11: exact thresholds checked against archived Dutch Article 7, § 1 and French published-text reproduction (NUMAC 2013031469). At exactly 50 m or 10 m the distance-only trigger is not met; A/B site, other bans and Article 7, § 2 drift-prevention duties remain separate. Verify existing coverage of § 2 before creating any proposition. Acceptance probes: just below and exactly at each threshold, on A/B site, beyond parcel. Independent final-digest review required.",
  "Brussels ordinance of 20 June 2013; archived consolidation updated to 18 June 2014, later amendments not exhaustively excluded. Annex IV and implementing decrees not fully reviewed. Concerns plant protection products, not all biocides.",
  "Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.",
  "Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378",
   "evidenceIds": [
    "e8",
    "e23",
    "e24",
    "e33",
    "e11",
    "e34",
    "e12",
    "e35",
    "e36",
    "e13"
   ],
   "note": "Independently applicable research claim retaining original version-bound evidence."
  }
 ]
}
```

### brussels-pesticides-ordinance-2013-06-20 p-a6209e93d625d5422b09899d (context)

```text
Art. 6. � 1. Het is verboden om pesticiden te gebruiken in openbare ruimten.
De beheerder van openbare ruimten dient andere technieken te gebruiken dan pesticiden.
� 2. In afwijking op paragraaf 1, en zonder afbreuk te doen aan de bijzondere verbodsbepalingen die vastgelegd zijn in artikel 8, is het gebruik van pesticiden toegestaan tot uiterlijk 31 december 2018, mits de volgende voorwaarden in acht genomen worden :
1� uiterlijk 31 december 2014 de opstelling van een plan betreffende het gebruik van pesticiden in openbare ruimten. Het plan geeft een opsomming van de maatregelen vereist om een progressieve vermindering van het gebruik van pesticiden in openbare ruimten in de praktijk te brengen tot uiterlijk 31 december 2018. Het plan beschrijft ook de overwogen maatregelen om het verbod op het gebruik van pesticiden in openbare ruimten na te leven uiterlijk 1 januari 2019, onder voorbehoud van de afwijkingen die bepaald zijn in artikel 9 van deze ordonnantie. De minimale inhoud van het plan en de procedure voor de aanvraag van een afwijking worden door de Regering vastgelegd;
2� de naleving van de beginselen van ge�ntegreerde gewasbescherming bedoeld in bijlage I;
3� het gebruik van pesticiden blijft beperkt tot de volgende toepassingen :
a) de bescherming en de verzorging, d.m.v. plaatselijke behandeling, van sierplanten;
b) het onderhoud van terreinen met een andere bedekking dan een plantenbedekking die niet verbonden zijn met een regenwaterverzamelleiding en niet grenzen aan oppervlaktewater of waterpartijen (vijver, poel, gracht, afwateringskanaal,...);
4� het gebruik van pesticiden die niet ingedeeld zijn bij de classificaties " giftig of zeer giftig " (symbool T of T+) ", " corrosief (symbool C) " en/of " schadelijk, irriterend en/of sensibiliserend (symbool X) " zoals gedefinieerd in het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu en het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan of geen pictogram(men) SGH05 tot en met SGH08 dragen zoals opgelegd door de verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van verordening (EG) nr. 1907/2006.
Zijn er geen effici�nte producten op de markt anders dan deze bedoeld in lid 1, dan mogen de insecticiden gebruikt conform paragraaf 2, 3�, a) en b) voor de bescherming van sierplanten toch tot de classificatie " schadelijk of irriterend (symbool X) " behoren zoals gedefinieerd in het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu en het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan of een of meer pictogrammen SGH05 of SG07 dragen zoals opgelegd in verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van verordening (EG) nr. 1907/2006;
5� de verpakking of het etiket van de gebruikte pesticiden bevat geen :
a) verwijzing naar een van de risicozinnen bedoeld in bijlage III, deel A van deze ordonnantie;
b) verwijzing naar een van de risicozinnen bedoeld in bijlage III, deel B van deze ordonnantie, geen vermelding " Niet gebruiken in de omgeving van waterpartijen en waterlopen " noch het symbool N (of SGH09) " gevaarlijk voor het leefmilieu ", tenzij het product :
i) een insecticide is dat conform � 2, 3�, a) en b), gebruikt wordt voor de bescherming van sierplanten;
ii) een herbicide is dat conform � 2, 3�, b), gebruikt wordt voor het onderhoud van terreinen met een andere bedekking dan een plantenbedekking;
6� de aanstelling door de beheerder van openbare ruimten van ten minste ��n natuurlijke persoon verantwoordelijk voor de aankopen, het beheer van het pesticidelokaal, het toepassingsmateriaal en voor de ontwikkeling van alternatieven voor pesticiden die minstens beschikt over een fytolicentie type P2 (Professioneel gebruik) conform het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen.
� 3. De Regering mag de gebruiksvoorwaarden bedoeld in paragraaf 2 aanvullen.
Afdeling 2. - In kwetsbare gebieden met een verhoogd risico
```

### brussels-pesticides-ordinance-2013-06-20 p-38f9e4b2d42d8eac05223ce0 (cited)

```text
Art. 7. � 1. Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel A, van deze ordonnantie en op minder dan 50 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen.
Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel B, van deze ordonnantie en op minder dan 10 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen.
Het gebruik van pesticiden is verboden op minder dan 50 meter van onthaal- of verblijfsgebouwen van kwetsbare groepen gelegen in een van de inrichtingen vermeld in bijlage IV, deel C, van deze ordonnantie zonder dat dit verbod van toepassing is over de perceelgrens heen.
� 2. De eigenaar en/of beheerder van de ruimten en gebouwen bedoeld in bijlage IV treffen de geschikte maatregelen opdat de pesticiden die zij gebruiken niet kunnen verwaaien en deze plaatsen en gebouwen bereiken.
De Regering mag de geschikte maatregelen bepalen om de in het vorige lid bedoelde verwaaiing tegen te gaan.
```

### brussels-pesticides-ordinance-2013-06-20 p-2a9724fa23b8b82b6541042a (context)

```text
Art. 8. � 1. Het gebruik van pesticiden is verboden in :
a) de beschermingsgebieden van type I en II bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002 houdende afbakening van een beschermingszone rondom grondwaterwinningen in het Ter Kamerenbos en onder de Lotharingendreef in het Zoni�nwoud;
b) de beschermingsgebieden van type III bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002 houdende afbakening van een beschermingszone rondom grondwaterwinningen in het Ter Kamerenbos en onder de Lotharingendreef in het Zoni�nwoud, vanaf 1 januari 2016;
c) de beschermingsgebieden van al dan niet in gebruik zijnde grondwaterwinningsgebieden, afgebakend door een kring met een diameter van 10 meter rond de waterwinningsinstallaties;
d) de natuurgebieden bedoeld in de artikelen 25, 26 en 32 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
e) de bosreservaten bedoeld in artikel 36 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
f) de Natura 2000-gebieden bedoeld in artikel 3, 27� van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud, onverminderd de verbodsbepalingen die genomen worden krachtens artikel 47, � 2 van deze ordonnantie.
� 2. De toepassing van pesticiden is verboden in de volgende bufferzones :
1� langs oppervlaktewater op een minimale breedte van zes meter vanaf de top van de oever die niet lager mag zijn dan de hoogte gedefinieerd in de erkenningsakte van elk pesticide krachtens het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik;
2� langs onverbouwbare terreinen met een bedekking die met een regenwaterverzamelleiding zijn verbonden, en dat tot een breedte van ��n meter;
3� stroomopwaarts van mulle terreinen die permanent onverbouwd blijven en waarnaar het water afvloeit vanwege een hellingshoek van meer dan of gelijk aan 10 % en die grenzen aan oppervlaktewater of een onverbouwbaar terrein met een bedekking die met een regenwaterverzamelleiding is verbonden, over een breedte van ��n meter vanaf de breuklijn van de helling.
� 3. De Regering kan de lijst van gebieden bedoeld in de paragrafen 1 en 2 aanvullen om de risico's te beperken voor de gezondheid van mens en dier, het leefmilieu en het specifieke gebruik van water bestemd voor menselijk gebruik gekoppeld aan het gebruik van pesticiden in specifieke gebieden.
Afdeling 3. - Gemeenschappelijke bepalingen voor openbare ruimten en kwetsbare gebieden met een verhoogd risico
```

### brussels-pesticides-ordinance-2013-06-20 p-530588b0b53446604caf5345 (cited)

```text
Art. 9. � 1. In afwijking op de artikelen 6, � 1, 7, � 1 en 8, � 1, a), tot en met c), mogen bepaalde pesticiden gebruikt worden omwille van de volksgezondheid of de openbare veiligheid, het natuurbehoud of de bescherming van het plantaardige erfgoed met naleving van de beginselen van ge�ntegreerde gewasbescherming, in laatste instantie, voor de beperkte en lokale behandeling met een sproeislang of een rugsproeier op de volgende soorten :
1� Carduus crispus, Cirsium palustre, Cirsium lanceolatum, Cirsium arvense en Rumex;
2� invasieve soorten;
3� schadelijke organismen zoals gedefinieerd in het koninklijk besluit van 10 augustus 2005 betreffende de bestrijding van voor planten en plantaardige producten schadelijke organismen.
De gebruikte pesticiden mogen geen symbool T of C dragen zoals gedefinieerd in het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu en het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan of geen pictogram(men) SGH05, SGH06 of SGH08 dragen zoals opgelegd door de verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van verordening (EG) nr. 1907/2006.
De Regering kan andere soorten identificeren waarop een behandeling met pesticiden is toegestaan in overeenstemming met deze paragraaf. Ze kan ook de lijst met symbolen, risicozinnen en werkzame stoffen in pesticiden die niet gebruikt mogen worden krachtens deze paragraaf, aanvullen en wijzigen.
� 2. De afwijkingsregeling die van toepassing is op artikel 8, � 1, d) tot en met f) is de regeling die van toepassing is op de artikelen 27, 38 en 47 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud.
� 3. Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8, � 2.
� 4. In de gevallen bedoeld in � 1 vergewist de eigenaar en/of beheerder van het te behandelen gebied zich ervan dat de persoon die de pesticiden toepast :
1� slechts pesticiden gebruikt wanneer de beschikbare niet-chemische methoden ondoeltreffend blijken;
2� minstens beschikt over een fytolicentie type P2 (Professioneel gebruik) conform het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen;
3� de beginselen van ge�ntegreerde gewasbescherming bedoeld in bijlage I naleeft en de voorkeur geeft aan niet-chemische alternatieve methoden;
4� geschikt materiaal gebruikt dat verwaaiing beperkt, dat goed afgesteld is en in goede staat is;
5� zich richt naar de aanbevelingen vermeld op het etiket en de verpakking van de gebruikte producten;
6� de in artikel 8, � 2 bepaalde bufferzones respecteert;
7� alle andere geschikte maatregelen treft om te vermijden dat schade wordt toegebracht aan het leefmilieu.
De Regering kan de in deze paragraaf bedoelde gebruiksvoorwaarden aanvullen.
```

### brussels-pesticides-ordinance-2013-06-20 p-e02b8e1a163ac751fedb2a9c (context)

```text
Art. 10. � 1. Voor elk gebruik van pesticiden toegestaan conform de artikelen 6, � 2 en 9, � 1 is de toegang tot het deel van de in de artikelen 6 tot en met 8 ge�dentificeerde plaatsen die door het grote publiek bezocht worden, verboden voor andere personen dan deze belast met de toepassing van de producten, en dat voor de duur van de behandeling tot het verstrijken van de heropeningstermijn zoals, desgevallend, gedefinieerd in de erkenningsakte van het product conform het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik.
� 2. Voorafgaand aan de behandeling met pesticiden, worden de te behandelen gebieden gelegen op de in de artikelen 6 tot en met 8 ge�dentificeerde en door het grote publiek bezochte plaatsen afgeschermd met een afbakening en wordt er door middel van aanplakking aan het publiek aangekondigd dat de toegang tot deze gebieden verboden is.
Die informatieve aanplakking wordt ten minste vierentwintig uur v��r het gebruik van het product opgehangen bij de ingang van de plaatsen waar de te behandelen gebieden gelegen zijn of in de nabijheid van deze gebieden. Deze aankondiging vermeldt de datum van de behandeling, het gebruikte product en de geplande duur van het toegangsverbod voor het publiek.
De aankondigingen en afbakeningen blijven aanwezig tot de termijn van het toegangsverbod voor het publiek verstreken is.
� 3. De Regering kan de modaliteiten voor de aanplakking en afbakening, bedoeld in dit artikel, bepalen.
```

## lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5

- inputSha256: `792d006319193db79e24015e0b820b75eb4adfc0187203609524a3440db73f99`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5",
 "kind": "prohibition",
 "title": "Brussels pesticides ordinance art. 8 § 2: mandatory buffer zones without derogation",
 "jurisdiction": "BE-BRU",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e9",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "langs oppervlaktewater op een minimale breedte van zes meter vanaf de top van de oever"
  },
  {
   "id": "e10",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "langs onverbouwbare terreinen met een bedekking die met een regenwaterverzamelleiding zijn verbonden, en dat tot een breedte van"
  },
  {
   "id": "e13",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8"
  },
  {
   "id": "e31",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "die niet lager mag zijn dan de hoogte gedefinieerd in de erkenningsakte van elk pesticide"
  },
  {
   "id": "e32",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "stroomopwaarts van mulle terreinen die permanent onverbouwd blijven en waarnaar het water afvloeit vanwege een hellingshoek van meer dan of gelijk aan 10 %"
  },
  {
   "id": "e47",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "en die grenzen aan oppervlaktewater of een onverbouwbaar terrein met een bedekking die met een regenwaterverzamelleiding is verbonden, over een breedte van ��n meter vanaf de breuklijn van de helling."
  }
 ],
 "actor": {
  "text": "User of plant protection products near protected surface water or covered drainage surfaces and slopes.",
  "evidenceIds": [
   "e9",
   "e10",
   "e32"
  ]
 },
 "action": {
  "text": "Respects statutory no-pesticide buffer zones, with no art. 9 derogation.",
  "evidenceIds": [
   "e9",
   "e10",
   "e13",
   "e31",
   "e32"
  ]
 },
 "conditions": [
  {
   "text": "Article 8, § 2 regional buffer zones without Article 9 derogation: (1) at least six metres from the bank crest along surface water and no less than the product-authorisation width; (2) one metre along non-cultivable paved terrain connected to a rainwater collection network; (3) one metre measured from the break in slope, upstream of permanently uncultivated loose soil subject to runoff because of a slope of at least 10%, and contiguous with surface water or non-cultivable paved terrain connected to a rainwater collection network.",
   "evidenceIds": [
    "e9",
    "e31",
    "e10",
    "e32",
    "e13",
    "e47"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "GPT-6.2 draft correction 2026-12-11: archived Dutch Article 8, § 2 and French published-text reproduction (NUMAC 2013031469) corroborate adjacency, permanent uncultivated loose soil and slope-break measurement. These are regional prohibitions, not a universal safe distance. Federal Royal Decree 19 March 2013 (NUMAC 2013024124), Articles 7–9, separately distinguishes application methods and product authorisations: absent a specified buffer the default is 3 m for non-downward spraying (Article 8, 4°), 1 m for cases 3° and 5°; Article 9/1, inserted by the decree of 3 June 2025 (NUMAC 2025004441), adds specified 75% drift reduction requirements effective 1 January 2026. Verify authentic current federal sources, applicability and existing dependencies before operational use; do not infer regional exceptions from federal ones. Acceptance probes: isolated slope versus contiguous slope, exactly 10%, larger authorisation width, different spray directions. Independent final-digest review required.",
  "Brussels ordinance of 20 June 2013; archived consolidation updated to 18 June 2014, later amendments not exhaustively excluded. Annex IV and implementing decrees not fully reviewed. Concerns plant protection products, not all biocides.",
  "Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.",
  "Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378",
   "evidenceIds": [
    "e9",
    "e10",
    "e32",
    "e13",
    "e31"
   ],
   "note": "Independently applicable research claim retaining original version-bound evidence."
  }
 ]
}
```

### brussels-pesticides-ordinance-2013-06-20 p-38f9e4b2d42d8eac05223ce0 (context)

```text
Art. 7. � 1. Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel A, van deze ordonnantie en op minder dan 50 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen.
Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel B, van deze ordonnantie en op minder dan 10 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen.
Het gebruik van pesticiden is verboden op minder dan 50 meter van onthaal- of verblijfsgebouwen van kwetsbare groepen gelegen in een van de inrichtingen vermeld in bijlage IV, deel C, van deze ordonnantie zonder dat dit verbod van toepassing is over de perceelgrens heen.
� 2. De eigenaar en/of beheerder van de ruimten en gebouwen bedoeld in bijlage IV treffen de geschikte maatregelen opdat de pesticiden die zij gebruiken niet kunnen verwaaien en deze plaatsen en gebouwen bereiken.
De Regering mag de geschikte maatregelen bepalen om de in het vorige lid bedoelde verwaaiing tegen te gaan.
```

### brussels-pesticides-ordinance-2013-06-20 p-2a9724fa23b8b82b6541042a (cited)

```text
Art. 8. � 1. Het gebruik van pesticiden is verboden in :
a) de beschermingsgebieden van type I en II bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002 houdende afbakening van een beschermingszone rondom grondwaterwinningen in het Ter Kamerenbos en onder de Lotharingendreef in het Zoni�nwoud;
b) de beschermingsgebieden van type III bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002 houdende afbakening van een beschermingszone rondom grondwaterwinningen in het Ter Kamerenbos en onder de Lotharingendreef in het Zoni�nwoud, vanaf 1 januari 2016;
c) de beschermingsgebieden van al dan niet in gebruik zijnde grondwaterwinningsgebieden, afgebakend door een kring met een diameter van 10 meter rond de waterwinningsinstallaties;
d) de natuurgebieden bedoeld in de artikelen 25, 26 en 32 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
e) de bosreservaten bedoeld in artikel 36 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
f) de Natura 2000-gebieden bedoeld in artikel 3, 27� van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud, onverminderd de verbodsbepalingen die genomen worden krachtens artikel 47, � 2 van deze ordonnantie.
� 2. De toepassing van pesticiden is verboden in de volgende bufferzones :
1� langs oppervlaktewater op een minimale breedte van zes meter vanaf de top van de oever die niet lager mag zijn dan de hoogte gedefinieerd in de erkenningsakte van elk pesticide krachtens het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik;
2� langs onverbouwbare terreinen met een bedekking die met een regenwaterverzamelleiding zijn verbonden, en dat tot een breedte van ��n meter;
3� stroomopwaarts van mulle terreinen die permanent onverbouwd blijven en waarnaar het water afvloeit vanwege een hellingshoek van meer dan of gelijk aan 10 % en die grenzen aan oppervlaktewater of een onverbouwbaar terrein met een bedekking die met een regenwaterverzamelleiding is verbonden, over een breedte van ��n meter vanaf de breuklijn van de helling.
� 3. De Regering kan de lijst van gebieden bedoeld in de paragrafen 1 en 2 aanvullen om de risico's te beperken voor de gezondheid van mens en dier, het leefmilieu en het specifieke gebruik van water bestemd voor menselijk gebruik gekoppeld aan het gebruik van pesticiden in specifieke gebieden.
Afdeling 3. - Gemeenschappelijke bepalingen voor openbare ruimten en kwetsbare gebieden met een verhoogd risico
```

### brussels-pesticides-ordinance-2013-06-20 p-530588b0b53446604caf5345 (context)

```text
Art. 9. � 1. In afwijking op de artikelen 6, � 1, 7, � 1 en 8, � 1, a), tot en met c), mogen bepaalde pesticiden gebruikt worden omwille van de volksgezondheid of de openbare veiligheid, het natuurbehoud of de bescherming van het plantaardige erfgoed met naleving van de beginselen van ge�ntegreerde gewasbescherming, in laatste instantie, voor de beperkte en lokale behandeling met een sproeislang of een rugsproeier op de volgende soorten :
1� Carduus crispus, Cirsium palustre, Cirsium lanceolatum, Cirsium arvense en Rumex;
2� invasieve soorten;
3� schadelijke organismen zoals gedefinieerd in het koninklijk besluit van 10 augustus 2005 betreffende de bestrijding van voor planten en plantaardige producten schadelijke organismen.
De gebruikte pesticiden mogen geen symbool T of C dragen zoals gedefinieerd in het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu en het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan of geen pictogram(men) SGH05, SGH06 of SGH08 dragen zoals opgelegd door de verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van verordening (EG) nr. 1907/2006.
De Regering kan andere soorten identificeren waarop een behandeling met pesticiden is toegestaan in overeenstemming met deze paragraaf. Ze kan ook de lijst met symbolen, risicozinnen en werkzame stoffen in pesticiden die niet gebruikt mogen worden krachtens deze paragraaf, aanvullen en wijzigen.
� 2. De afwijkingsregeling die van toepassing is op artikel 8, � 1, d) tot en met f) is de regeling die van toepassing is op de artikelen 27, 38 en 47 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud.
� 3. Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8, � 2.
� 4. In de gevallen bedoeld in � 1 vergewist de eigenaar en/of beheerder van het te behandelen gebied zich ervan dat de persoon die de pesticiden toepast :
1� slechts pesticiden gebruikt wanneer de beschikbare niet-chemische methoden ondoeltreffend blijken;
2� minstens beschikt over een fytolicentie type P2 (Professioneel gebruik) conform het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen;
3� de beginselen van ge�ntegreerde gewasbescherming bedoeld in bijlage I naleeft en de voorkeur geeft aan niet-chemische alternatieve methoden;
4� geschikt materiaal gebruikt dat verwaaiing beperkt, dat goed afgesteld is en in goede staat is;
5� zich richt naar de aanbevelingen vermeld op het etiket en de verpakking van de gebruikte producten;
6� de in artikel 8, � 2 bepaalde bufferzones respecteert;
7� alle andere geschikte maatregelen treft om te vermijden dat schade wordt toegebracht aan het leefmilieu.
De Regering kan de in deze paragraaf bedoelde gebruiksvoorwaarden aanvullen.
```

### brussels-pesticides-ordinance-2013-06-20 p-e02b8e1a163ac751fedb2a9c (context)

```text
Art. 10. � 1. Voor elk gebruik van pesticiden toegestaan conform de artikelen 6, � 2 en 9, � 1 is de toegang tot het deel van de in de artikelen 6 tot en met 8 ge�dentificeerde plaatsen die door het grote publiek bezocht worden, verboden voor andere personen dan deze belast met de toepassing van de producten, en dat voor de duur van de behandeling tot het verstrijken van de heropeningstermijn zoals, desgevallend, gedefinieerd in de erkenningsakte van het product conform het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik.
� 2. Voorafgaand aan de behandeling met pesticiden, worden de te behandelen gebieden gelegen op de in de artikelen 6 tot en met 8 ge�dentificeerde en door het grote publiek bezochte plaatsen afgeschermd met een afbakening en wordt er door middel van aanplakking aan het publiek aangekondigd dat de toegang tot deze gebieden verboden is.
Die informatieve aanplakking wordt ten minste vierentwintig uur v��r het gebruik van het product opgehangen bij de ingang van de plaatsen waar de te behandelen gebieden gelegen zijn of in de nabijheid van deze gebieden. Deze aankondiging vermeldt de datum van de behandeling, het gebruikte product en de geplande duur van het toegangsverbod voor het publiek.
De aankondigingen en afbakeningen blijven aanwezig tot de termijn van het toegangsverbod voor het publiek verstreken is.
� 3. De Regering kan de modaliteiten voor de aanplakking en afbakening, bedoeld in dit artikel, bepalen.
```

## lk-62a7f441-f130-46d8-b255-b67d4586673e

- inputSha256: `3a3ebb9595ddd3b1f802c59016e0174dc6183378aeb0e585200b12658f63b183`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-62a7f441-f130-46d8-b255-b67d4586673e",
 "kind": "obligation",
 "title": "Constructiv FAQ: the basic safety training duty of the royal decree on temporary or mobile sites applies to everyone working on such a site, including self-employed persons, foreign workers (subject to the royal decree's exception for employers and self-employed persons established in another EU member state who show comparable training conditions, art. 50septies), trainees, workers outside PC 124, drivers delivering to sites (Constructiv's interpretation, not independently established by the decree), working employers and pensioners, on every site whatever its size or client and even without a declaration of works, but not to workshop or plant staff while they do not work on a site (guidance, not law)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "constructiv-basic-safety-training-faq",
   "sourceSha256": "1c333f775ad2b2c479d2fcfc9aa71bc741f4bcb43a057bd398464600f19f6bea",
   "passageId": "p-e8b4a8341c0e538ea8017548",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Les indépendants, ouvriers étrangers, stagiaires, ... qui n’appartiennent pas à la CP 124 doivent-ils également répondre à cette obligation de formation ?"
  },
  {
   "id": "e2",
   "sourceId": "constructiv-basic-safety-training-faq",
   "sourceSha256": "1c333f775ad2b2c479d2fcfc9aa71bc741f4bcb43a057bd398464600f19f6bea",
   "passageId": "p-e8b4a8341c0e538ea8017548",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mais relèvent bien du champ d’application de l’AR du 25 janvier 2001 concernant les chantiers temporaires ou mobiles. Ces statuts sont donc également soumis à cette obligation."
  },
  {
   "id": "e3",
   "sourceId": "constructiv-basic-safety-training-faq",
   "sourceSha256": "1c333f775ad2b2c479d2fcfc9aa71bc741f4bcb43a057bd398464600f19f6bea",
   "passageId": "p-e8b4a8341c0e538ea8017548",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Aussi longtemps qu’il n’est pas question d’occupation sur le chantier, l’obligation de formation telle que définie dans l’AR chantiers temporaires ou mobiles ou dans la CCT du 12/05/2022"
  },
  {
   "id": "e4",
   "sourceId": "constructiv-basic-safety-training-faq",
   "sourceSha256": "1c333f775ad2b2c479d2fcfc9aa71bc741f4bcb43a057bd398464600f19f6bea",
   "passageId": "p-e8b4a8341c0e538ea8017548",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Les chauffeurs qui livrent des matériaux sur les chantiers temporaires ou mobiles ne doivent pas répondre à la CCT du 12 mai 2022"
  },
  {
   "id": "e5",
   "sourceId": "constructiv-basic-safety-training-faq",
   "sourceSha256": "1c333f775ad2b2c479d2fcfc9aa71bc741f4bcb43a057bd398464600f19f6bea",
   "passageId": "p-e8b4a8341c0e538ea8017548",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "ils doivent donc suivre la formation de base en sécurité (à moins qu’ils puissent recourir à l’une ou l’autre dispense)."
  },
  {
   "id": "e6",
   "sourceId": "constructiv-basic-safety-training-faq",
   "sourceSha256": "1c333f775ad2b2c479d2fcfc9aa71bc741f4bcb43a057bd398464600f19f6bea",
   "passageId": "p-e8b4a8341c0e538ea8017548",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Oui - L’emplacement du chantier et la nature des travaux n’ont aucune importance."
  },
  {
   "id": "e7",
   "sourceId": "constructiv-basic-safety-training-faq",
   "sourceSha256": "1c333f775ad2b2c479d2fcfc9aa71bc741f4bcb43a057bd398464600f19f6bea",
   "passageId": "p-e8b4a8341c0e538ea8017548",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "valent pour tous les chantiers, également ceux pour lesquels aucune déclaration de travaux n’est obligatoire."
  },
  {
   "id": "e8",
   "sourceId": "constructiv-basic-safety-training-faq",
   "sourceSha256": "1c333f775ad2b2c479d2fcfc9aa71bc741f4bcb43a057bd398464600f19f6bea",
   "passageId": "p-e8b4a8341c0e538ea8017548",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "les indépendants et les employeurs exerçant personnellement une activité manuelle professionnelle sur le chantier, suivent également la formation de base en sécurité"
  },
  {
   "id": "e9",
   "sourceId": "constructiv-basic-safety-training-faq",
   "sourceSha256": "1c333f775ad2b2c479d2fcfc9aa71bc741f4bcb43a057bd398464600f19f6bea",
   "passageId": "p-7c11a246032ae44f2024424d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Oui, à moins qu’elles ne puissent recourir à l’une ou l’autre dispense."
  },
  {
   "id": "e10",
   "sourceId": "royal-decree-2001-01-25",
   "sourceSha256": "0422bc92c04697260a63d5e362af5851ea841252673e5058b25db0b424cb3c93",
   "passageId": "p-b9ec8569322046c04afae798",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "beroepsactiviteit op de bouwplaats uitoefenen, eveneens de in artikel 50bis bedoelde basisveiligheidsopleiding en"
  },
  {
   "id": "e11",
   "sourceId": "royal-decree-2001-01-25",
   "sourceSha256": "0422bc92c04697260a63d5e362af5851ea841252673e5058b25db0b424cb3c93",
   "passageId": "p-e5fae1dd03b7a050504d5ff7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "is elke aannemer ertoe gehouden aan zijn werknemers een"
  },
  {
   "id": "e12",
   "sourceId": "royal-decree-2001-01-25",
   "sourceSha256": "0422bc92c04697260a63d5e362af5851ea841252673e5058b25db0b424cb3c93",
   "passageId": "p-e5fae1dd03b7a050504d5ff7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Deze opleiding heeft een totale duur van tenminste acht uur."
  },
  {
   "id": "e13",
   "sourceId": "constructiv-basic-safety-training-faq",
   "sourceSha256": "1c333f775ad2b2c479d2fcfc9aa71bc741f4bcb43a057bd398464600f19f6bea",
   "passageId": "p-e8b4a8341c0e538ea8017548",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Un chantier temporaire ou mobile est un lieu où s'effectuent les travaux du bâtiment ou de génie civil tels que repris dans l'article 2 de l'AR du 25 janvier 2001 concernant les chantiers temporaires ou mobiles."
  },
  {
   "id": "e14",
   "sourceId": "constructiv-basic-safety-training-faq",
   "sourceSha256": "1c333f775ad2b2c479d2fcfc9aa71bc741f4bcb43a057bd398464600f19f6bea",
   "passageId": "p-e8b4a8341c0e538ea8017548",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Donc, si la centrale à béton temporaire se trouve sur un chantier"
  },
  {
   "id": "e15",
   "sourceId": "royal-decree-2001-01-25",
   "sourceSha256": "0422bc92c04697260a63d5e362af5851ea841252673e5058b25db0b424cb3c93",
   "passageId": "p-7aa60028a47ea8f1f503c0e7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 50septies. [1 De verplichtingen met betrekking tot de basisveiligheidsopleiding bedoeld in artikel 50bis, § 1"
  },
  {
   "id": "e16",
   "sourceId": "royal-decree-2001-01-25",
   "sourceSha256": "0422bc92c04697260a63d5e362af5851ea841252673e5058b25db0b424cb3c93",
   "passageId": "p-7aa60028a47ea8f1f503c0e7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voldaan aan vergelijkbare voorwaarden inzake de basisveiligheidsopleiding voor veilig en gezond werken op"
  },
  {
   "id": "e17",
   "sourceId": "royal-decree-2001-01-25",
   "sourceSha256": "0422bc92c04697260a63d5e362af5851ea841252673e5058b25db0b424cb3c93",
   "passageId": "p-7aa60028a47ea8f1f503c0e7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie ten aanzien van hun"
  },
  {
   "id": "e18",
   "sourceId": "royal-decree-2001-01-25",
   "sourceSha256": "0422bc92c04697260a63d5e362af5851ea841252673e5058b25db0b424cb3c93",
   "passageId": "p-7aa60028a47ea8f1f503c0e7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3° de zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie."
  },
  {
   "id": "e19",
   "sourceId": "royal-decree-2001-01-25",
   "sourceSha256": "0422bc92c04697260a63d5e362af5851ea841252673e5058b25db0b424cb3c93",
   "passageId": "p-b9ec8569322046c04afae798",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "volgen de zelfstandigen en de werkgevers, die zelf een"
  }
 ],
 "actor": {
  "text": "Every contractor for its workers (art. 50bis, § 1), and self-employed persons and employers who themselves work on a temporary or mobile site (art. 50sexies); per the FAQ, this includes foreign workers, trainees, non-PC 124 workers, delivery drivers and working pensioners, but the royal decree excludes employers and self-employed persons established in another EU member state who show comparable conditions (art. 50septies).",
  "evidenceIds": [
   "e1",
   "e2",
   "e8",
   "e10",
   "e11",
   "e15",
   "e18"
  ]
 },
 "action": {
  "text": "Each contractor gives its workers basic safety training of at least eight hours (art. 50bis, § 1), unless a presumption or exemption applies; self-employed persons and employers working on the site themselves follow that training (art. 50sexies). Neither text makes a contractor ensure the training of every other person on the site.",
  "evidenceIds": [
   "e5",
   "e9",
   "e10",
   "e11",
   "e12",
   "e19"
  ]
 },
 "conditions": [
  {
   "text": "Per the FAQ, a temporary or mobile site is any place where the building or civil-engineering works of art. 2 of the royal decree are carried out; location and kind of work do not matter, and the duty also applies to small jobs for private clients and to sites without a mandatory declaration of works.",
   "evidenceIds": [
    "e6",
    "e7",
    "e13"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Royal decree, art. 50septies (binding): the training duties of art. 50bis, §§ 1 to 3 and art. 50sexies do not apply to employers established in another EU member state, for their workers and when they work on the site themselves, nor to self-employed persons established in another EU member state, if they can show that comparable basic-safety-training conditions set in another member state are met. If they choose training by a sector training body, they are treated like Belgian employers, workers and self-employed persons under the sector agreement. The FAQ's mention of foreign workers is read subject to this exception.",
   "evidenceIds": [
    "e15",
    "e16",
    "e17",
    "e18"
   ]
  },
  {
   "text": "Per the FAQ, staff not employed on a site (workshop staff, concrete-plant operators) are outside the duty as long as they do not work on a site, but fall under it as soon as they do, for example at a temporary concrete plant on a site.",
   "evidenceIds": [
    "e3",
    "e14"
   ]
  },
  {
   "text": "Per the FAQ (the fund's reading): delivery drivers fall outside the PC 124 agreement but under the royal decree, unless an exemption applies. Art. 50bis, § 1 covers works relating to the realisation of the structure; whether delivery-only drivers are covered is not stated in the decree's text.",
   "evidenceIds": [
    "e4",
    "e5",
    "e11"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "General minimum duration of the basic training: 8 hours, subject to a presumption or exemption.",
   "evidenceIds": [
    "e5",
    "e9",
    "e10",
    "e11"
   ]
  }
 ],
 "limitations": [
  "Guidance, not law: FAQ of Constructiv, the construction sector's training fund (constructiv-basic-safety-training-faq, authority INSTRUCTION, French text as archived). It interprets the royal decree of 25 January 2001 on temporary or mobile sites (arts. 50bis to 50septies, inserted by the royal decree of 7 April 2023, in force 15 April 2023) and the PC 124 collective agreement of 12 May 2022 as amended on 14 September 2023 and 19 March 2026. Where the FAQ goes beyond the quoted legal text, treat it as the fund's reading only. The page date and later changes were not verified.",
  "Context source: royal decree of 25 January 2001 on temporary or mobile construction sites (royal-decree-2001-01-25), archived consolidated text; only the quoted parts of arts. 50bis to 50septies were read and force on the research date was not verified.",
  "The PC 124 collective-agreement rules (equivalences, 8-hour sector training, one-month deadline, 10-year refresher with the 31 December 2035 transition) are already covered by propositions on the PC 124 agreements (for example lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73 and lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209); this proposition does not repeat them as its claim.",
  "The FAQ's statements on delivery drivers and pensioners are the fund's reading; the royal decree's scope provisions (arts. 2 and 3) were not read for this proposition.",
  "Relevance for Flie: a training or exemption record per person (employees and subcontractor staff) could support the company's own check before site assignment; the worker check-in must not be blocked on it.",
  "LR5 improvement 2026-12-11: the binding exception of art. 50septies of the royal decree (EU-established employers and self-employed persons with comparable training conditions, e15 to e18) added and the title and actor qualified, after both reviews and the trial review raised it; the action now separates the contractor's duty to its workers (art. 50bis) from the duty of self-employed persons and working employers (art. 50sexies, e19); the delivery-driver exception is marked as the FAQ's reading.",
  "Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.",
  "External improvement 2026-12-11: an unavailable training or equivalence document is an unknown evidence state, not proof of non-compliance. Keep statutory presumptions, the Article 50septies comparable-training exception and sector-specific equivalences distinct. Delivery-only coverage remains the fund's interpretation."
 ],
 "applicability": {
  "status": "PARTIAL",
  "jurisdiction": "BE",
  "actors": [
   "Contractor for its workers",
   "Self-employed person",
   "Employer personally working on site"
  ],
  "activities": [
   "Temporary or mobile construction site"
  ],
  "evidenceIds": [
   "e5",
   "e10",
   "e11",
   "e15",
   "e16",
   "e17",
   "e18"
  ],
  "limits": "Application to delivery-only drivers is a guidance interpretation; training presumptions and EU comparable-training evidence need individual assessment."
 },
 "coverage": {
  "exceptions": {
   "status": "PARTIAL",
   "justification": "EU exception identified; cross-referenced presumptions and sector equivalences require review of their own propositions."
  }
 }
}
```

### constructiv-basic-safety-training-faq p-002ba483f57e70266a91118a (context)

```text
Contactez-nous
MyConstructiv
Avis important!
Incident de cybersécurité Constructiv
Meer info
Home
Bien-être
FAQ bien-être
FAQ Formation de base en ...
```

### constructiv-basic-safety-training-faq p-e8b4a8341c0e538ea8017548 (cited)

```text
FAQ Formation de base en sécurité
Plus à propos: Bien-être Formation
Champ d'Application
Qu'est-ce qu'un chantier temporaire ou mobile?
Un chantier temporaire ou mobile est un lieu où s'effectuent les travaux du bâtiment ou de génie civil tels que repris dans l'article 2 de l'AR du 25 janvier 2001 concernant les chantiers temporaires ou mobiles. Il s'agit de : 1° travaux d’excavation; 2° travaux de terrassement; 3° travaux de fondation et de renforcement; 4° travaux hydrauliques; 5° travaux de voirie; 6° pose de conduits utilitaires, notamment, des égouts, des conduits de gaz, des câbles électriques, et interventions sur ces conduits, précédées par d’autres travaux visés au présent paragraphe; 7° travaux de construction; 8° travaux de montage et démontage, notamment, d’éléments préfabriqués, de poutres et de colonnes; 9° travaux d’aménagement ou d’équipement; 10°travaux de transformation; 11°travaux de rénovation; 12°travaux de réparation; 13°travaux de démantèlement; 14°travaux de démolition; 15°travaux de maintenance; 16°travaux d’entretien, de peinture et de nettoyage; 17°travaux d’assainissement; 18°travaux de finition se rapportant à un ou plusieurs travaux visés aux points 1° à 17°.
Les indépendants, ouvriers étrangers, stagiaires, ... qui n’appartiennent pas à la CP 124 doivent-ils également répondre à cette obligation de formation ?
Ceux-ci ne relèvent pas du champ d’application de la CCT du 12 mai 2022 (+ modification CCT du 14 septembre 2023 et du 19 mars 2026), mais relèvent bien du champ d’application de l’AR du 25 janvier 2001 concernant les chantiers temporaires ou mobiles. Ces statuts sont donc également soumis à cette obligation.
Des ouvriers qui ne sont pas occupés sur des chantiers (p.ex. collaborateurs en atelier, opérateurs d’une centrale à béton, ...) doivent-ils également répondre à l’obligation de formation de base ?
Aussi longtemps qu’il n’est pas question d’occupation sur le chantier, l’obligation de formation telle que définie dans l’AR chantiers temporaires ou mobiles ou dans la CCT du 12/05/2022 (+ modification CCT du 14 septembre 2023 et du 19 mars 2026) n’est pas d’application pour eux. Mais dès que cela change, ce n’est plus le cas. Donc, si la centrale à béton temporaire se trouve sur un chantier, qu’un collaborateur d’entrepôt est engagé pour des bricolages sur un chantier ou qu’une aide-ménagère vient aussi nettoyer des installations sanitaires sur un chantier, l’obligation est alors d’application.
NB Les chauffeurs qui livrent des matériaux sur les chantiers temporaires ou mobiles ne doivent pas répondre à la CCT du 12 mai 2022 (+ modification CCT du 14 septembre 2023 et du 19 mars 2026) mais bien à l’AR du 25 janvier 2001 concernant les chantiers temporaires ou mobiles, ils doivent donc suivre la formation de base en sécurité (à moins qu’ils puissent recourir à l’une ou l’autre dispense).
L’obligation de formation et de recyclage vaut-elle également si l’on effectue uniquement des travaux (petits) chez des particuliers ?
Oui - L’emplacement du chantier et la nature des travaux n’ont aucune importance. L’AR Chantiers temporaires ou mobiles et la CCT du 12 mai 2022 (+ modification CCT du 14 septembre 2023 et du 19 mars 2026) valent pour tous les chantiers, également ceux pour lesquels aucune déclaration de travaux n’est obligatoire.
Le fait que la coordination est obligatoire sur un chantier a un impact sur le type de formation qui est possible mais l’obligation de formation et de recyclage est maintenue.
Quelle est la différence dans les possibilités de formation entre des chantiers avec coordination de la sécurité et des chantiers sans coordination de la sécurité?
La CCT du 12/05/2022 (+ modification CCT du 14 septembre 2023 et du 19 mars 2026) prévoit une possibilité de suivre la formation en entreprise spécifiquement pour ceux qui effectuent des travaux sur des chantiers sans coordination de la sécurité (Constructiv - Coordination de la sécurité et de la santé). Etant donné que l’AR du 25 janvier 2001 ne prévoit pas cette possibilité et impose que les entrepreneurs veillent à ce que la formation et le recyclage soient suivis auprès d’organisateurs qui appliquent un système de contrôle de la qualité, il est préférable de suivre la formation et le recyclage en externe dans un centre de formation avec des instructeurs expérimentés ou il faut prévoir que les formations données en interne soient reconnues par Constructiv (Formations en entreprise FEE).
Dans ce cas, il faut utiliser le contenu de la formation développée par le secteur et celle-ci peut être donnée par une personne interne compétente (p.ex. le conseiller en prévention interne lorsque cela est possible). Contactez votre conseiller en formation régional (Constructiv - Régions) de Constructiv si vous souhaitez programmer une telle formation et un tel recyclage en entreprise.
NB Pour des entreprises qui ne veulent pas ou ne le peuvent pas, il existe toujours la possibilité (plus simple) de suivre la formation et le recyclage en externe qui appliquent un système de contrôle de la qualité dans un centre de formation avec des instructeurs expérimentés. Pour les personnes occupées sur les deux types de chantiers, il est nécessaire de suivre la formation et le recyclage en externe.
Un employeur qui collabore sur le chantier doit-il aussi être formé ?
Oui. Afin de préserver leur propre bien-être au travail ainsi que celui des autres personnes présentes sur le chantier temporaire ou mobile, les indépendants et les employeurs exerçant personnellement une activité manuelle professionnelle sur le chantier, suivent également la formation de base en sécurité et ils peuvent démontrer à tout moment que la formation qu’ils ont suivie répond aux objectifs visés à l’article 50bis, § 1er, alinéa 3. Les présomptions visées à l’article 50bis, § 2 s’appliquent également aux indépendants.
Les personnes pensionnées qui travaillent un nombre limité d’heures sur un chantier temporaire ou mobile doivent-elles suivre la formation de base en sécurité ?
```

### constructiv-basic-safety-training-faq p-7c11a246032ae44f2024424d (context)

```text
Oui, à moins qu’elles ne puissent recourir à l’une ou l’autre dispense.
Quelle formation doit être suivie ?
Pour les ouvriers de la construction, il y a plusieurs formations qui entrent en ligne de compte. En premier lieu, il y a la formation sectorielle développée par Constructiv. En complément, les formations suivantes ont été reconnues comme équivalentes par le Comité de gestion de Constructiv Building on People.
B-VCA (VCA(*) Sécurité de base) / VOL-VCA / VIL-VCU
‘Sécurité pour les entrants dans le secteur’ / ‘Sécurité pour les nouveaux entrants’ (Constructiv)
Atelier Sécurité (en collaboration avec Construtec / ConstruFutur)
Module de sensibilisation à la sécurité sur chantier temporaire et mobile - Ateliers "Construction" (le FOREM)
Formation Opérateur fondations profondes (uniquement dans le cadre de la certification sectorielle de personnes)
Formation Monteur d’échafaudages - Aide-monteur (dans le cadre de la certification sectorielle de personnes)
Chauffeur de camion malaxeur & Opérateur de pompe à béton (dans le cadre de la certification sectorielle de personnes)
Conseiller en prévention - Niveau 1 / 2 / 3
Formations coordinateur de sécurité - Niveau A & B
Preuve d’attitude à la sécurité (VDAB)
Désamiantage base (32h) (Embuild Antwerpen / Tecnobouw)
“Klassewerk, veilig werk” (Act Now)
“Basis bouw - De bouwwereld, verleidelijk veilig” (ORA MANAGEMENT / ACADEMY)
Basisveiligheid in de bouw (NOA Trainings)
Basisveiligheid (i-Diverso)
Sécurité de base pour les ouvriers occupés aux travaux ferroviaires (NL) (Embuild)
CONSEIL: assurez-vous tout d’abord auprès de votre conseiller en formation (Constructiv - Régions) de Constructiv si la formation que vous souhaitez suivre entre en ligne de compte.
```

### constructiv-basic-safety-training-faq p-9639a5ea357a8d096b707564 (context)

```text
(*) Voir l’interprétation concernant le VCA dans les FAQ du SPF Emploi, Travail et Concertation Sociale (chapitre ‘Formations équivalentes’) :
En résumé :
Formation VCA (8h) suivie et examen réussi (avec certificat): valable
Formation VCA (8h) suivie mais examen non réussi : pas valable (sauf si antérieur au 15.4.2023)
Examen réussi sans formation VCA : pas valable (sauf si antérieur au 15.4.2023)
Un recyclage doit êtrre suivi tous les 10 ans. Un nouveau diplôme VCA est également valable (voir plus bas)
Une formation ‘Travailler en hauteur en toute sécurité’ est-elle équivalente ?
Non, les modules connus dans le secteur pour (personne compétente) utilisateurs d’échafaudages et (personne compétente) monteurs d’échafaudages ‘Travailler en hauteur en toute sécurité modules 1, 2 ou 3’, n’entrent en aucun cas en ligne de compte.
Les travailleurs de la construction sont-ils soumis à l’obligation de suivre une formation de sécurité de base et un recyclage ?
Certains travailleurs y sont soumis, par exemple les entrants dans le secteur, les travailleurs ayant une expérience de moins de 5 ans dans le secteur de la construction dans les 10 dernières années ou encore les travailleurs qui n’ont pas suivi une formation de sécurité validée par Constructiv.
Lisez les détails de cette obligation repris dans la CCT du 12 mai 2022 ‘Formations à la sécurité de base’ (+ modification de la convention collective du 14 septembre 2023 et du 19 mars 2026) ou sur constructiv.be/fr/bien-etre/reglementation/cct-formation-de-base-a-la-securite/
Exemptions et équivalences, exceptions et comment les prouver/demander ?
Quelles formations, attestations et expérience précédentes peut-on invoquer pour être dispensé?
L’arrêté royal du 25 janvier 2001 concernant les chantiers temporaires ou mobiles prévoit 2 conditions qui permettent aux travailleurs d’être dispensés de la formation de base en sécurité :
Soit ils disposent d’une attestation qu’ils ont les connaissances requises en ayant suivi une autre formation
Soit ils peuvent démontrer qu’ils ont acquis une expérience relative à l’exécution des activités sur un chantier temporaire ou mobile d’au moins 5 ans dans les 10 dernières années
La CCT du 12/05/2022 (+ modification CCT du 14 septembre 2023) prévoit quelques possibilités pour les travailleurs de la CP 124:
Être en possession d’un certificat VCA en cours de validité et avoir suivi une formation de 8h;
Avoir suivi dans le passé une des formations équivalentes ;
Avoir suivi la formation à la sécurité de base du travail intérimaire dans la construction (16 h).
```

### royal-decree-2001-01-25 p-b2a40388aa5d26d62593c74e (context)

```text
Art. 50quinquies. [1 De inhoud en de nadere regels betreffende de in artikel 50bis bedoelde
basisveiligheidsopleiding kunnen vastgesteld worden in een collectieve arbeidsovereenkomst die gesloten wordt
in elk paritair comité dat bevoegd is voor de werkgevers en werknemers die activiteiten uitvoeren op de
bouwplaats, waardoor zij vallen onder het ressort van dat paritair comité.
Zonder afbreuk te doen aan de bepaling van artikel 50bis, § 2, kan de in het eerste lid bedoelde collectieve
arbeidsovereenkomst de voorwaarden bepalen waaronder werknemers kunnen worden vrijgesteld van het
volgen van de basisveiligheidsopleiding, voor zover deze werknemers kunnen aantonen dat zij de door de
basisveiligheidsopleiding bedoelde kennis en vaardigheden op een andere wijze hebben verworven.
Indien de in het eerste lid bedoelde paritaire comités beschikken over een sectorale vormingsinstelling, kan
deze instelling belast worden met het organiseren en geven van deze basisveiligheidsopleiding
De vormingsinstellingen bedoeld in het derde lid zijn verplicht om ook zelfstandigen toe te laten tot de
basisveiligheidsopleiding die zij verstrekken.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-b9ec8569322046c04afae798 (cited)

```text
Art. 50sexies. [1 Teneinde hun eigen welzijn op het werk alsook dat van de andere op de tijdelijke of mobiele
bouwplaats aanwezige personen te vrijwaren, volgen de zelfstandigen en de werkgevers, die zelf een
beroepsactiviteit op de bouwplaats uitoefenen, eveneens de in artikel 50bis bedoelde basisveiligheidsopleiding en
kunnen zij op elk ogenblik aantonen dat de door hen gevolgde opleiding beantwoordt aan de in artikel 50bis, § 1,
derde lid, beoogde doelstellingen.
De vermoedens bedoeld in artikel 50bis, § 2 zijn eveneens van toepassing op de zelfstandigen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-7aa60028a47ea8f1f503c0e7 (context)

```text
Art. 50septies. [1 De verplichtingen met betrekking tot de basisveiligheidsopleiding bedoeld in artikel 50bis, § 1
tot § 3 en artikel 50sexies zijn niet van toepassing op de volgende personen die kunnen aantonen dat er wordt
voldaan aan vergelijkbare voorwaarden inzake de basisveiligheidsopleiding voor veilig en gezond werken op
tijdelijke of mobiele bouwplaatsen vastgesteld in een andere lidstaat van de Europese Unie:
1° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie ten aanzien van hun
werknemers;
2° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie en die zelf een
beroepsactiviteit op de bouwplaats uitoefenen;
3° de zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie.
Indien werkgevers die zelf een beroepsactiviteit op de bouwplaats uitoefenen, werknemers van werkgevers of
zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie er voor kiezen, geheel of gedeeltelijk,
Pagina 17 van 37 Copyright Belgisch S taatsblad 18-04-2023
een basisveiligheidsopleiding te volgen die georganiseerd wordt door een in artikel 50quinquies, derde lid
bedoelde vormingsinstelling worden zij bij de toepassing van de bepalingen vastgesteld in een collectieve
arbeidsovereenkomst, zoals bedoeld in artikel 50quinquies, op dezelfde wijze behandeld als de Belgische
werkgever, werknemers en zelfstandigen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-fa36f16447307b86d6f1f33a (context)

```text
Art. 50. Onverminderd de verplichtingen die zij hebben ingevolge andere bepalingen inzake het welzijn van de
werknemers bij de uitvoering van hun werk, passen de aannemers de algemene preventiebeginselen toe bedoeld
in artikel 5 van de wet, inzonderheid wat betreft :
1° het in goede orde en met voldoende bescherming van de gezondheid in stand houden van de bouwplaats;
2° de keuze van de plaatsing van de werkplekken rekening houdend met de toegangsmogelijkheden tot de
werkplekken, en de vaststelling van verplaatsings- of verkeerswegen of -zones;
3° de voorwaarden van intern transport en interne behandeling van de materialen en het materieel;
4° het onderhoud, de controle vóór inbedrijfstelling en de periodieke controle van de installaties en toestellen,
ten einde gebreken te voorkomen die de veiligheid en gezondheid van werknemers in gevaar kunnen brengen;
5° de afbakening en inrichting van zones voor definitieve en tussenopslag van verschillende materialen, in het
bijzonder wanneer het gaat om gevaarlijke materialen of stoffen;
6° de voorwaarden voor de verwijdering van gevaarlijke materialen;
7° de opslag en de verwijdering of afvoer van afval en puin;
8° de aanpassing van de daadwerkelijke duur van de verschillende soorten werken of werkfasen, afhankelijk
van de evolutie van de bouwplaats;
9° de samenwerking tussen de aannemers;
10° de wederzijdse inwerkingen met exploitatie- of andere activiteiten ter plaatse op, of in de nabijheid van, de
bouwplaats.
Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere
bepalingen zijn die zijn vastgesteld in uitvoering van de wet.
```

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (cited)

```text
Art. 50bis. [1 § 1. Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot
het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een
basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken.
Deze basisveiligheidsopleiding heeft tot doel de werknemers bewust te maken van de risico's die aanwezig
kunnen zijn op een tijdelijke of mobiele bouwplaats, ongeacht of deze risico's voortvloeien uit hun eigen
activiteiten of uit de activiteiten van andere aannemers die aanwezig zijn of zullen zijn op de bouwplaats.
Zonder afbreuk te doen aan de eventuele wettelijke verplichting tot het volgen van een specifieke opleiding,
beoogt deze basisveiligheidsopleiding ten minste de volgende doelstellingen:
1° beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele
bouwplaatsen;
2° beschikken over een basiskennis betreffende de organisatie van een efficiënte samenwerking op een
tijdelijke of mobiele bouwplaats, met het oog op de veiligheid en gezondheid op de bouwplaats en het welzijn op
het werk;
3° beschikken over een basiskennis van de algemene preventiebeginselen bedoeld in artikel 5 van de wet;
4° kennis hebben van de toepassing van de passende preventiemaatregelen;
5° inzicht hebben in en toepassen van veilig en gezond gedrag op een tijdelijke of mobiele bouwplaats.
De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers
hebben gevolgd, beantwoordt aan de in het derde lid beoogde doelstellingen.
Deze opleiding heeft een totale duur van tenminste acht uur.
```

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (context)

```text
§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te
beschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is
vervuld:
1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het
volgen van een andere opleiding;
2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven
Pagina 16 van 37 Copyright Belgisch S taatsblad 18-04-2023
door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats.
```

### royal-decree-2001-01-25 p-690f0c25662182ebc683aafa (context)

```text
Art. 51. In geval van gelijktijdige of achtereenvolgende aanwezigheid op eenzelfde bouwplaats van minstens
twee aannemers, met inbegrip van de zelfstandigen, moeten deze samenwerken bij de uitvoering van de
maatregelen inzake het welzijn van de werknemers bij de uitvoering van hun werk.
Rekening houdend met de aard van de activiteiten, coördineren de aannemers hun optreden met het oog op de
voorkoming van en de bescherming tegen beroepsrisico's.
Wanneer het gaat om werkgevers moeten deze hun respectievelijke werknemers en hun vertegenwoordigers
over deze risico's en de preventiemaatregelen inlichten.
```

## lk-63a50c8e-cc4d-4c27-b668-1915feb58224

- inputSha256: `d97638cd326f0aaee8caf9e14ef133a18f9b5e29fdb5a3c7ddb1ac724943a690`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-63a50c8e-cc4d-4c27-b668-1915feb58224",
 "kind": "obligation",
 "title": "Distributors must not supply products they know, or should professionally have concluded from the information available to them, do not meet the applicable safety requirements, and must take part in monitoring product safety by passing on risk information, keeping and providing documentation to trace product origin and cooperating with the measures of producers and authorities (Code of Economic Law art. IX.8 § 3)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-dd329d209ce47abc3168075b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de persoon die beroepshalve betrokken is bij de verhandelingsketen of de dienstverlening en wiens activiteit geen invloed heeft op de veiligheidskenmerken van de producten;"
  },
  {
   "id": "e2",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a2558c21d2d67dfdad41813b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De distributeurs dragen bij tot de naleving van de toepasselijke veiligheidseisen, met name door geen producten te leveren waarvan zij weten"
  },
  {
   "id": "e3",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a2558c21d2d67dfdad41813b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "of op grond van de hun ter beschikking staande gegevens beroepshalve hadden moeten concluderen, dat deze niet aan die eisen voldoen"
  },
  {
   "id": "e4",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a2558c21d2d67dfdad41813b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "nemen zij binnen het bestek van hun activiteiten deel aan de bewaking van de veiligheid van de op de markt gebrachte producten"
  },
  {
   "id": "e5",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a2558c21d2d67dfdad41813b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "vooral door informatie over de risico's van de producten door te geven"
  },
  {
   "id": "e6",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a2558c21d2d67dfdad41813b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de nodige documentatie bij te houden en te verstrekken om de oorsprong van producten op te sporen"
  },
  {
   "id": "e7",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a2558c21d2d67dfdad41813b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "medewerking te verlenen aan de door de producenten en de bevoegde autoriteiten genomen maatregelen om de risico's te vermijden"
  },
  {
   "id": "e8",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a30738163014614f6839f9d0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering."
  },
  {
   "id": "e9",
   "sourceId": "eu-gpsr-regulation-2023-988",
   "sourceSha256": "993e90ddf0db87eccb6230882b3fc6a0355e73be0f9df9560be5d3a0a6235243",
   "passageId": "p-3da133a76294cf5c57e173ae",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "ook in het kader van een dienstverrichting, en dat bestemd is voor consumenten of waarvan redelijkerwijs mag worden verwacht dat het door consumenten kan worden gebruikt, ook al is het niet voor hen bestemd;"
  }
 ],
 "actor": {
  "text": "Distributors within Book IX: professionals in the marketing chain or in service provision whose activity does not affect the safety characteristics of the products (art. I.10).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Contribute to compliance with the applicable safety requirements, in particular by not supplying products they know, or should professionally have concluded on the basis of the information in their possession, do not meet those requirements; and, within the scope of their activities, take part in monitoring the safety of products placed on the market, in particular by passing on information on product risks, keeping and providing the documentation needed to trace the origin of products, and cooperating in the measures that producers and the competent authorities take to avoid the risks.",
  "evidenceIds": [
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7"
  ]
 },
 "conditions": [
  {
   "text": "Book IX applies only to risks not regulated by specific safety rules for the product or service (art. IX.1).",
   "evidenceIds": [
    "e8"
   ]
  },
  {
   "text": "Scope qualification, not an additional Book IX duty: GPSR Article 3(1) includes items supplied or made available even in the context of a service if intended for consumers or reasonably foreseeably usable by consumers even if not intended for them. A worker-only or professional label is not sufficient to establish exclusion. This definition alone does not determine whether this Belgian duty applies or coexists with EU duties.",
   "evidenceIds": [
    "e9"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-9aea75221d6e055c2e0c00226b8b9723 (art. IX.8 § 3). Definition of distributor from art. I.10 (p-dd329d209ce47abc3168075b).",
  "For products within Regulation (EU) 2023/988 (applicable from 13 December 2024), assess GPSR Articles 2 and 3(1), the applicable sector-specific requirements and operator duties. Services as such are not products, but products supplied with a service and products reasonably foreseeably used by consumers may meet Article 3(1). A professional-only label does not alone establish exclusion. How EU duties combine with this Book IX duty for the same product and whether Book IX was amended to align were not verified (the archived Code still cites Directive 2001/95/EC). Do not infer universal coexistence or automatic Book IX coverage of worker-only products.",
  "Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Art. IX.8 was inserted by the Act of 25 April 2013 (in force 12 December 2013). Current force not certified (research date 11 December 2026).",
  "For Flie: a construction company that resells products may be a distributor; Flie offers no traceability register and must not present a record as fulfilling this duty.",
  "LR5 improvement 2026-12-11 (Opus): split from the compound record lk-0002198c-1858-4b39-aae4-e1b225b203d6, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.",
  "Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.",
  "Residual QA follow-up to PR #233: archived GPSR Article 3(1) supports the scope qualification; original split-parent history and Belgian obligation retained. No independent approval."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-0002198c-1858-4b39-aae4-e1b225b203d6",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6",
    "e7",
    "e8"
   ],
   "note": "Atomic successor of the compound original, from the same archived texts."
  }
 ]
}
```

### economic-law-code-2013 p-b20ddfa76729baac29d8b7df (context)

```text
8� hulptechnologie: onderdelen, uitrusting, diensten- of productsystemen, met inbegrip van software waarmee de functionele mogelijkheden van personen met een handicap of andere beperkingen worden verhoogd, in stand gehouden, vervangen of verbeterd, of waarmee stoornissen, beperkingen of participatiebeperkingen worden verlicht of gecompenseerd;
9� marktdeelnemer: fabrikant, gemachtigde, importeur, distributeur of dienstverlener;]1
[2 10� product: door middel van een productieproces vervaardigde stof, preparaat of goed, uitgezonderd levensmiddelen, diervoeder, levende planten en dieren, producten van menselijke oorsprong en rechtstreeks met hun toekomstige reproductie verband houdende producten van planten en dieren.]2
----------
(1)<Ingevoegd bij W 2023-11-05/06, art. 3, 141; Inwerkingtreding : 28-06-2025>
(2)<W 2026-04-20/10, art. 2, 145; Inwerkingtreding : 17-05-2026>
HOOFDSTUK 7. [1 Definities eigen aan boek IX]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 2, 004; Inwerkingtreding : 12-12-2013 par KB 2013-12-08/01, art. 2>
```

### economic-law-code-2013 p-dd329d209ce47abc3168075b (cited)

```text
Art. I.10.[1 Voor de toepassing van boek IX gelden de volgende definities :
1� " product " : elk lichamelijk goed dat ongeacht of het nieuw, tweedehands of opnieuw in goede staat gebracht is, tegen betaling of gratis, in het kader van een handelsactiviteit of in het kader van een dienst aan een gebruiker wordt geleverd of ter beschikking gesteld, evenals elk lichamelijk goed dat door een werkgever in gebruik wordt gesteld of vervaardigd om ter beschikking gesteld te worden van een werknemer voor de uitvoering van zijn werk.
Worden eveneens beoogd de installaties, met andere woorden de gezamenlijke constructie van producten, zodanig opgesteld dat zij in samenhang functioneren. Worden echter niet beoogd de tweedehands producten die als antiek worden geleverd of de producten die voor gebruik moeten worden gerepareerd of opnieuw in goede staat moeten worden gebracht, op voorwaarde dat de leverancier de persoon aan wie hij het product levert hiervan duidelijk op de hoogte stelt;
2� " veilig product " : een product dat bij normale of redelijkerwijs te verwachten gebruiksomstandigheden, ook wat gebruiksduur en eventuele indienststelling, installatie en onderhoudseisen betreft, geen enkel risico oplevert, dan wel slechts beperkte risico's die verenigbaar zijn met het gebruik van het product en vanuit het oogpunt van een hoog beschermingsniveau voor de gezondheid en de veiligheid van personen, aanvaardbaar worden geacht. De mogelijkheid een hoger veiligheidsniveau te bereiken of andere producten met een kleiner risico aan te schaffen, volstaat niet om een product als " gevaarlijk " te beschouwen. Tijdens de evaluatie wordt wel rekening gehouden met :
a)de kenmerken van het product, met name de samenstelling, de verpakking, de voorschriften voor assemblage en, in voorkomend geval, voor installatie en onderhoud;
b) het effect ervan op andere producten, ingeval redelijkerwijs kan worden verwacht dat het product in combinatie met die andere producten zal worden gebruikt;
c) de aanbiedingsvorm van het product, de etikettering, eventuele waarschuwingen en aanwijzingen voor het gebruik en de verwijdering ervan, alsmede iedere andere aanwijzing of informatie over het product;
d) de categorie�n gebruikers die bij het gebruik van het product een groot risico lopen, in het bijzonder kinderen en ouderen;
3� " gevaarlijk product " : een product dat niet beantwoordt aan de definitie van " veilig product ";
4� " product bestemd voor consumenten " : elk product dat voor een consument bestemd is of waarvan redelijk te verwachten is dat het door consumenten zal gebruikt worden, ook als het niet specifiek voor hun bedoeld is. De enige uitzondering hierop zijn de voor de professionele doeleinden bestemde producten waarvan de etikettering dat professioneel gebruik aangeeft en die normaal niet in de distributie ter beschikking zijn van de consumenten;
5� " dienst " : elke terbeschikkingstelling van een product aan [2 gebruikers]2 en elk gebruik door een dienstverlener van een product dat risico's inhoudt voor een [2 gebruiker]2, voor zover het een product betreft dat rechtstreeks verband houdt met de dienstverlening;
6� " veilige dienst " : een dienst waarbij enkel veilige producten aan worden geboden en waarbij de dienstverlening geen risico's inhoudt voor de gebruiker dan wel beperkte risico's die verenigbaar zijn met de dienstverlening en vanuit het oogpunt van een hoog beschermingsniveau voor de gezondheid en de veiligheid aanvaardbaar worden geacht;
7� " gevaarlijke dienst " : een dienst die niet beantwoordt aan de definitie van " veilige dienst " ;
8� " producent " :
a) de fabrikant van het product of de dienstverlener, indien deze in een lidstaat gevestigd is, en eenieder die zich als fabrikant aandient door op het product zijn naam, merk of ander kenteken aan te brengen, of degene die het product opnieuw in goede staat brengt en een ieder die zich als dienstverlener aandient;
b) de vertegenwoordiger van de fabrikant of van de dienstverlener, indien deze niet in een lidstaat gevestigd zijn, of, indien er geen in een lidstaat gevestigde vertegenwoordiger is, de importeur van het product of de distributeur van de dienst;
c) de andere personen die beroepshalve betrokken zijn bij de verhandelingsketen of de dienstverlening, voor zover hun activiteiten van invloed kunnen zijn op de veiligheidskenmerken van de producten die op de markt worden gebracht;
d) de werkgever die producten vervaardigt voor gebruik op de arbeidsplaats in het eigen bedrijf;
9� " distributeur " : de persoon die beroepshalve betrokken is bij de verhandelingsketen of de dienstverlening en wiens activiteit geen invloed heeft op de veiligheidskenmerken van de producten;
10� " werknemer " : de werknemer zoals bepaald in artikel 2, � 1, 1�, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
```

### economic-law-code-2013 p-ba3fe9634502f75f91ab8344 (context)

```text
11� " werkgever " : de werkgever zoals bepaald in artikel 2, � 1, 2�, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
12� " gebruiker " : naar gelang het geval de consument, de werkgever of de werknemer;
13� " tussenkomend organisme " :
a) elk organisme dat in het kader van boek IX of zijn uitvoeringsbesluiten optreedt bij het opstellen van een risicoanalyse, het bepalen van preventiemaatregelen, het uitvoeren van opstellingsinspecties, het uitvoeren van onderhoudsinspecties, het opstellen van inspectie- of onderhoudsschema's, het uitvoeren van periodieke controles of het uitvoeren van periodiek nazicht;
b) elk organisme dat in het kader van boek IX of zijn uitvoeringsbesluiten wordt aangesteld als aangemelde of erkende instantie bij het uitvoeren van conformiteitsbeoordelingsprocedures;
c) elk organisme dat in het kader van boek IX of zijn uitvoeringsbesluiten optreedt om op een andere wijze de veiligheid van een product of dienst te controleren;
14� " risico " : de kans dat er schade ontstaat door het gebruik of de aanwezigheid van een gevaarlijk product. De risicofactoren zijn de omgevingsfactoren en de individugebonden factoren die de kans op het ontstaan of de ernst van de schade be�nvloeden;
15� " ernstig risico " : een risico dat snel ingrijpen van de overheid vereist, met inbegrip van risico's waarvan de gevolgen zich niet onmiddellijk voordoen;
16� " de minister " : de minister tot wiens bevoegdheden de bescherming van de veiligheid van de consumenten behoort;
17� " terugroepen " : alle maatregelen om een gevaarlijk product dat een producent of distributeur al aan de gebruiker heeft geleverd of beschikbaar gesteld, terug te nemen;
18� " uit de handel nemen " : alle maatregelen om uitstalling of distributie en aanbieding van een gevaarlijk product, en de aanbieding van een gevaarlijke dienst, te verhinderen;
19� " geharmoniseerde norm " : een niet-bindende nationale norm van een lidstaat, die een omzetting is van een Europese norm die het voorwerp heeft uitgemaakt van een mandaat van de Europese Commissie aan een Europese normalisatie-instelling en waarvan de referentie in het Publicatieblad van de Europese Unie is gepubliceerd. De referenties van de Belgische normen die voldoen aan deze bepaling worden bekendgemaakt in het Belgisch Staatsblad;
20� " lidstaat " : lidstaat van de Europese Unie, Turkije of een lidstaat van de Europese Vrijhandelsassociatie die partij is bij de overeenkomst betreffende de Europese Economische Ruimte.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 2, 004; Inwerkingtreding : 12-12-2013 par KB 2013-12-08/01, art. 2>
(2)<W 2016-06-29/01, art. 5, 036; Inwerkingtreding : 16-07-2016>
HOOFDSTUK 8. [1 - Definities eigen aan boek X.]1
----------
(1)<Ingevoegd bij W 2014-04-02/21, art. 2, 014; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-079af55e27f611c7eedc1011 (context)

```text
Art. IX.7.[1 De minister of zijn gemachtigde kan :
1� aan de producenten een waarschuwing richten en hun vragen de producten en diensten die zij aan de gebruiker aanbieden, in overeenstemming te brengen met artikel IX.2 of met de besluiten genomen ter uitvoering van artikel IX.4, �� 1 tot 3, of artikel IX.5, �� 1 en 2;
2� de betrokken producenten gelasten de producten of diensten die zij [2 aan de gebruiker]2 aanbieden, binnen een bepaalde termijn en op hun kosten, te onderwerpen aan de ontleding of aan de controle door een onafhankelijk laboratorium indien er, voor een reeds op de markt zijnde product of dienst, voldoende aanwijzingen bestaan dat ze gevaarlijk zijn of indien de kenmerken van een nieuw product of een nieuwe dienst deze voorzorgsmaatregel rechtvaardigen.
De Koning bepaalt bij besluit de voorwaarden voor de terugbetaling, in voorkomend geval, van de kosten die de producenten voor deze ontleding of deze controle hebben gemaakt.
Zolang een product of een dienst niet werd onderworpen aan de met toepassing van dit artikel voorgeschreven ontleding of controle, wordt het geacht niet te beantwoorden aan de vereisten van artikel IX.2, tenzij het bewijs van het tegendeel geleverd wordt.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
(2)<W 2015-10-26/06, art. 45, 028; Inwerkingtreding : 09-11-2015>
```

### economic-law-code-2013 p-a2558c21d2d67dfdad41813b (cited)

```text
Art. IX.8. [1 � 1. De producenten verstrekken binnen het bestek van hun activiteiten de gebruiker de informatie die hem in staat stelt zich een oordeel te vormen over de aan een product inherente risico's gedurende de normale of redelijkerwijs te verwachten gebruiksduur, indien deze risico's zonder passende waarschuwing niet onmiddellijk herkenbaar zijn, en zich tegen deze risico's te beschermen.
Een dergelijke waarschuwing ontslaat de betrokkenen evenwel niet van de verplichting de andere bij dit boek gestelde eisen na te komen.
� 2. De producenten nemen binnen het bestek van hun activiteiten, maatregelen die zijn afgestemd op de kenmerken van de door hen geleverde producten en diensten om :
1� op de hoogte te kunnen blijven van de risico's van deze producten en diensten;
2� de passende acties te kunnen ondernemen om deze risico's te voorkomen, waaronder het uit de handel nemen, het aangepast en doeltreffend waarschuwen van de gebruikers en het terugroepen. Deze acties kunnen door de Koning, respectievelijk de minister of zijn gemachtigde in toepassing van de artikelen IX.4 en IX.5 verplicht worden.
Tot deze maatregelen behoren onder andere :
1� de vermelding, op het product of op de verpakking ervan, van de identiteit en de contactinformatie van de producent alsmede de referentie van het product of, in voorkomend geval, van de partij waartoe het product behoort, tenzij weglating van die vermelding gerechtvaardigd is;
2� in alle gevallen waarin dat toepasselijk is, het uitvoeren van steekproeven op de in de handel gebrachte producten, het onderzoek van de klachten en, in voorkomend geval, het bijhouden van een klachtenregister en het inlichten van de distributeurs door de producent over de bewaking van de producten.
� 3. De distributeurs dragen bij tot de naleving van de toepasselijke veiligheidseisen, met name door geen producten te leveren waarvan zij weten, of op grond van de hun ter beschikking staande gegevens beroepshalve hadden moeten concluderen, dat deze niet aan die eisen voldoen. Bovendien nemen zij binnen het bestek van hun activiteiten deel aan de bewaking van de veiligheid van de op de markt gebrachte producten, vooral door informatie over de risico's van de producten door te geven, de nodige documentatie bij te houden en te verstrekken om de oorsprong van producten op te sporen en medewerking te verlenen aan de door de producenten en de bevoegde autoriteiten genomen maatregelen om de risico's te vermijden.
� 4. De producenten en distributeurs stellen het Centraal Meldpunt voor producten onmiddellijk in kennis wanneer zij weten, of op grond van de hun ter beschikking staande gegevens beroepshalve behoren te weten, dat een product of dienst, door hen op de markt gebracht, voor de gebruiker risico's met zich brengt die onverenigbaar zijn met de algemene veiligheidsverplichting of niet in overeenstemming is met een besluit genomen ter uitvoering van artikel IX.4, �� 1 en 3, of artikel IX.5, �� 1 en 2. Zij verstrekken ten minste volgende informatie :
1� gegevens aan de hand waarvan het product of de bewuste partij producten exact kan worden ge�dentificeerd;
2� een volledige beschrijving van het aan de betrokken producten verbonden risico;
3� alle beschikbare informatie aan de hand waarvan het product kan worden getraceerd;
4� een beschrijving van de ondernomen stappen om risico's voor de gebruikers te voorkomen.
De Koning kan de inhoud en de vorm van het aangifteformulier vaststellen.
� 5. De producenten en distributeurs verlenen de bevoegde autoriteiten desgevraagd, en binnen het bestek van hun activiteiten, samenwerking bij de acties die ondernomen zijn om de risico's, verbonden aan producten die zij leveren of geleverd hebben, te vermijden.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-6a477824d9305f5fd7385fb1 (context)

```text
Art. IX.9. [1 Voor de producten bestemd voor consumenten zijn de etikettering en de informatie die dwingend voorgeschreven zijn bij dit boek en bij zijn uitvoeringsbesluiten, de gebruiksaanwijzingen en de garantiebewijzen minstens gesteld in een voor de gemiddelde consument begrijpelijke taal, gelet op het taalgebied waar de producten of diensten op de markt worden gebracht. Ten aanzien van de andere producten geldt dezelfde verplichting behalve indien de besluiten die ter uitvoering van de artikelen IX.4 en IX.5 genomen worden, in afwijkende voorwaarden voorzien.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-19a2c80065603be6ebfb10e5 (context)

```text
Art. VIII.66. [1 Uiterlijk tegen 28 juni 2030, en vervolgens om de vijf jaar, bereiden de ministers bevoegd voor Economie en Maatschappelijke Integratie, na consultatie van de betrokken belangengroepen en na evaluatie van de realiteit op het terrein, een verslag voor ter attentie van de Kamer van volksvertegenwoordigers. In dit verslag wordt de toepassing van de toegankelijkheidsvoorschriften in de praktijk beschreven en wordt aangeduid of het toepassingsgebied zou kunnen uitgebreid worden tot andere diensten.]1
----------
(1)<Ingevoegd bij W 2023-11-05/06, art. 22, 141; Inwerkingtreding : 28-06-2025>
Bijlagen. [1 Bijlagen 1-4 boek VIII]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 28-11-2023, p. 110587)
----------
(1)<Ingevoegd bij W 2023-11-05/06, art. 23, 141; Inwerkingtreding : 28-06-2025>
Boek IX. [1 Veiligheid van producten en diensten]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
HOOFDSTUK 1. - [1 Algemene veiligheidsverplichting]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-a30738163014614f6839f9d0 (cited)

```text
Art. IX.1. [1 Dit boek beoogt voornamelijk de bescherming van de veiligheid van de gebruiker en de omzetting van de Richtlijn 2001/95/EG van 3 december 2001 van het Europees Parlement en de Raad inzake de algemene productveiligheid.
Ten aanzien van producten en diensten waarvoor specifieke reglementering inzake veiligheid geldt, is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-badc45cbcb7b8c73777959cb (context)

```text
Art. IX.2. [1 De producenten zijn gehouden uitsluitend veilige producten op de markt te brengen en veilige diensten aan te bieden.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### eu-gpsr-regulation-2023-988 p-2d077e3cb43427a1da88fd13 (context)

```text
f)
gewasbeschermingsmiddelen;
g)
uitrusting waarmee consumenten zich voortbewegen of reizen indien die uitrusting rechtstreeks door een dienstverlener wordt bediend in de context van de verlening van een vervoersdienst aan consumenten en die niet door de consumenten zelf wordt bediend;
h)
de in artikel 2, lid 3, punt d), van Verordening (EU) 2018/1139 bedoelde luchtvaartuigen;
i)
antiquiteiten.
3. Deze verordening is van toepassing op producten die in de handel worden gebracht of op de markt worden aangeboden, ongeacht of zij nieuw, tweedehands, gerepareerd of gereviseerd zijn. De verordening is niet van toepassing op producten die vóór gebruik gerepareerd moeten worden of gereviseerd moeten worden, indien deze producten duidelijk als zodanig gemarkeerd in de handel worden gebracht of op de markt worden aangeboden.
4. Deze verordening doet geen afbreuk aan de Unierechtelijke voorschriften inzake consumentenbescherming.
5. Deze verordening wordt uitgevoerd met inachtneming van het voorzorgsbeginsel.
```

### eu-gpsr-regulation-2023-988 p-3da133a76294cf5c57e173ae (cited)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“product”: een item dat, ongeacht of het met andere artikelen verbonden is, tegen betaling of gratis wordt geleverd of beschikbaar gesteld, ook in het kader van een dienstverrichting, en dat bestemd is voor consumenten of waarvan redelijkerwijs mag worden verwacht dat het door consumenten kan worden gebruikt, ook al is het niet voor hen bestemd;
2)
“veilig product”: een product dat bij normale of redelijkerwijs voorzienbare gebruiksomstandigheden, waaronder de daadwerkelijke gebruiksduur, geen enkel risico oplevert dan wel slechts minimale risico’s die verenigbaar zijn met het gebruik van het product en die worden geacht aanvaardbaar en in overeenstemming te zijn met een hoog beschermingsniveau voor de gezondheid en de veiligheid van consumenten;
3)
“gevaarlijk product”: een product dat geen “veilig product” is;
4)
“risico”: de combinatie van de waarschijnlijkheid dat zich een gevaar voordoet dat schade veroorzaakt en de ernst van die schade;
5)
“ernstig risico”: een risico waarvoor, op basis van een risicobeoordeling en rekening houdend met het normale en voorzienbare gebruik van het product, een snel ingrijpen van de markttoezichtautoriteiten noodzakelijk wordt geacht, met inbegrip van gevallen waarin de gevolgen van het risico zich niet onmiddellijk voordoen;
6)
“op de markt aanbieden”: het in het kader van een handelsactiviteit al dan niet tegen betaling verstrekken van een product met het oog op distributie, consumptie of gebruik op de markt van de Unie;
7)
“in de handel brengen”: een product voor het eerst in de Unie op de markt aanbieden;
8)
“fabrikant”: een natuurlijke persoon of rechtspersoon die een product vervaardigt of laat ontwerpen of vervaardigen en het onder de naam of het handelsmerk van die persoon verhandelt;
9)
```

### eu-gpsr-regulation-2023-988 p-c816bb0317cddeb29dab9c1a (context)

```text
“gemachtigde”: een in de Unie gevestigde natuurlijke persoon of rechtspersoon die schriftelijk door een fabrikant is gemachtigd om namens die fabrikant nader omschreven taken te vervullen in verband met de verplichtingen van de fabrikant uit hoofde van deze verordening;
10)
“importeur”: een in de Unie gevestigde natuurlijke persoon of rechtspersoon die een product uit een derde land in de Unie in de handel brengt;
11)
“distributeur”: een andere natuurlijke persoon of rechtspersoon in de toeleveringsketen dan de fabrikant of de importeur, die een product op de markt aanbiedt;
12)
“fulfilmentdienstverlener”: een natuurlijke persoon of rechtspersoon die in het kader van een handelsactiviteit ten minste twee van de volgende diensten aanbiedt: opslag, verpakking, adressering en verzending zonder eigenaar te zijn van de betrokken producten, met uitzondering van postdiensten zoals gedefinieerd in artikel 2, punt 1, van Richtlijn 97/67/EG van het Europees Parlement en de Raad (27), pakketbezorgdiensten zoals gedefinieerd in artikel 2, punt 2, van Verordening (EU) 2018/644 van het Europees Parlement en de Raad (28) en andere postdiensten of vrachtvervoersdiensten;
13)
“marktdeelnemer”: de fabrikant, de gemachtigde, de importeur, de distributeur, de fulfilmentdienstverlener of een andere natuurlijke persoon of rechtspersoon voor wie verplichtingen gelden ten aanzien van de vervaardiging van producten of het op de markt aanbieden ervan overeenkomstig deze verordening;
14)
“aanbieder van een onlinemarktplaats”: een aanbieder van een intermediaire dienst die gebruikmaakt van een online-interface die consumenten de mogelijkheid biedt om overeenkomsten op afstand te sluiten met handelaren voor de verkoop van producten;
15)
“online-interface”: software, waaronder een website, een deel van een website of een applicatie, met inbegrip van mobiele applicaties;
16)
“overeenkomst op afstand”: een overeenkomst zoals gedefinieerd in artikel 2, punt 7), van Richtlijn 2011/83/EU;
17)
“consument”: een natuurlijke persoon die handelt voor doeleinden die geen verband houden met de handels-, bedrijfs-, ambachts- of beroepsactiviteit van die persoon;
18)
“handelaar”: iedere natuurlijke persoon of rechtspersoon, ongeacht of deze privaat of publiek is, die handelt voor doeleinden die verband houden met de handels-, bedrijfs-, ambachts- of beroepsactiviteit van die natuurlijke persoon of rechtspersoon, ook via een persoon die namens die natuurlijke persoon of rechtspersoon of voor rekening van die natuurlijke persoon of rechtspersoon optreedt;
19)
```

## lk-683792ff-44cf-446d-baca-24f1f24535e7

- inputSha256: `6e5b5ecdb3ca84289b07d05608acfa1bec28f7f183f46cddb785b5e6e8edbb5a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-683792ff-44cf-446d-baca-24f1f24535e7",
 "kind": "obligation",
 "title": "Producers must give users the information they need to assess the risks of a product over its normal or reasonably foreseeable life that are not immediately recognisable without a suitable warning, and to protect themselves against them; a warning does not release them from the other requirements of Book IX (Code of Economic Law art. IX.8 § 1)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-dd329d209ce47abc3168075b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de fabrikant van het product of de dienstverlener, indien deze in een lidstaat gevestigd is"
  },
  {
   "id": "e2",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-dd329d209ce47abc3168075b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de werkgever die producten vervaardigt voor gebruik op de arbeidsplaats in het eigen bedrijf;"
  },
  {
   "id": "e3",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a2558c21d2d67dfdad41813b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De producenten verstrekken binnen het bestek van hun activiteiten de gebruiker de informatie die hem in staat stelt zich een oordeel te vormen over de aan een product inherente risico's"
  },
  {
   "id": "e4",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a2558c21d2d67dfdad41813b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "gedurende de normale of redelijkerwijs te verwachten gebruiksduur"
  },
  {
   "id": "e5",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a2558c21d2d67dfdad41813b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "en zich tegen deze risico's te beschermen."
  },
  {
   "id": "e6",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a2558c21d2d67dfdad41813b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "indien deze risico's zonder passende waarschuwing niet onmiddellijk herkenbaar zijn"
  },
  {
   "id": "e7",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a30738163014614f6839f9d0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering."
  },
  {
   "id": "e8",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a2558c21d2d67dfdad41813b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Een dergelijke waarschuwing ontslaat de betrokkenen evenwel niet van de verplichting de andere bij dit boek gestelde eisen na te komen."
  },
  {
   "id": "e9",
   "sourceId": "eu-gpsr-regulation-2023-988",
   "sourceSha256": "993e90ddf0db87eccb6230882b3fc6a0355e73be0f9df9560be5d3a0a6235243",
   "passageId": "p-3da133a76294cf5c57e173ae",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "ook in het kader van een dienstverrichting, en dat bestemd is voor consumenten of waarvan redelijkerwijs mag worden verwacht dat het door consumenten kan worden gebruikt, ook al is het niet voor hen bestemd;"
  }
 ],
 "actor": {
  "text": "Producers within Book IX: the manufacturer of the product or the service provider established in a Member State, and the employer that makes products for use at its own workplace, among the other persons of art. I.10.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Within the scope of their activities, give the user the information that lets the user assess the risks inherent in a product during its normal or reasonably foreseeable period of use and protect against those risks. A warning does not release the producer from the other requirements of Book IX.",
  "evidenceIds": [
   "e3",
   "e4",
   "e5",
   "e8"
  ]
 },
 "conditions": [
  {
   "text": "Applies where those risks are not immediately recognisable without a suitable warning.",
   "evidenceIds": [
    "e6"
   ]
  },
  {
   "text": "Book IX applies only to risks not regulated by specific safety rules for the product or service (art. IX.1).",
   "evidenceIds": [
    "e7"
   ]
  },
  {
   "text": "Scope qualification, not an additional Book IX duty: GPSR Article 3(1) includes items supplied or made available even in the context of a service if intended for consumers or reasonably foreseeably usable by consumers even if not intended for them. A worker-only or professional label is not sufficient to establish exclusion. This definition alone does not determine whether this Belgian duty applies or coexists with EU duties.",
   "evidenceIds": [
    "e9"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-9aea75221d6e055c2e0c00226b8b9723 (art. IX.8 § 1). Definition of producer from art. I.10 (p-dd329d209ce47abc3168075b).",
  "A warning does not release the producer from the other requirements of Book IX (art. IX.8 § 1, second paragraph); this is stated as a qualification of the action, not an exception to it.",
  "For products within Regulation (EU) 2023/988 (applicable from 13 December 2024), assess GPSR Articles 2 and 3(1), the applicable sector-specific requirements and operator duties. Services as such are not products, but products supplied with a service and products reasonably foreseeably used by consumers may meet Article 3(1). A professional-only label does not alone establish exclusion. How EU duties combine with this Book IX duty for the same product and whether Book IX was amended to align were not verified (the archived Code still cites Directive 2001/95/EC). Do not infer universal coexistence or automatic Book IX coverage of worker-only products.",
  "Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Art. IX.8 was inserted by the Act of 25 April 2013 (in force 12 December 2013). Current force not certified (research date 11 December 2026).",
  "For Flie: no product-information feature exists; Flie must not present any record as fulfilling this duty.",
  "LR5 improvement 2026-12-11 (Opus): split from the compound record lk-0002198c-1858-4b39-aae4-e1b225b203d6, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.",
  "Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.",
  "Residual QA follow-up to PR #233: archived GPSR Article 3(1) supports the scope qualification; original split-parent history and Belgian obligation retained. No independent approval."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-0002198c-1858-4b39-aae4-e1b225b203d6",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6",
    "e7",
    "e8"
   ],
   "note": "Atomic successor of the compound original, from the same archived texts."
  }
 ]
}
```

### economic-law-code-2013 p-b20ddfa76729baac29d8b7df (context)

```text
8� hulptechnologie: onderdelen, uitrusting, diensten- of productsystemen, met inbegrip van software waarmee de functionele mogelijkheden van personen met een handicap of andere beperkingen worden verhoogd, in stand gehouden, vervangen of verbeterd, of waarmee stoornissen, beperkingen of participatiebeperkingen worden verlicht of gecompenseerd;
9� marktdeelnemer: fabrikant, gemachtigde, importeur, distributeur of dienstverlener;]1
[2 10� product: door middel van een productieproces vervaardigde stof, preparaat of goed, uitgezonderd levensmiddelen, diervoeder, levende planten en dieren, producten van menselijke oorsprong en rechtstreeks met hun toekomstige reproductie verband houdende producten van planten en dieren.]2
----------
(1)<Ingevoegd bij W 2023-11-05/06, art. 3, 141; Inwerkingtreding : 28-06-2025>
(2)<W 2026-04-20/10, art. 2, 145; Inwerkingtreding : 17-05-2026>
HOOFDSTUK 7. [1 Definities eigen aan boek IX]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 2, 004; Inwerkingtreding : 12-12-2013 par KB 2013-12-08/01, art. 2>
```

### economic-law-code-2013 p-dd329d209ce47abc3168075b (cited)

```text
Art. I.10.[1 Voor de toepassing van boek IX gelden de volgende definities :
1� " product " : elk lichamelijk goed dat ongeacht of het nieuw, tweedehands of opnieuw in goede staat gebracht is, tegen betaling of gratis, in het kader van een handelsactiviteit of in het kader van een dienst aan een gebruiker wordt geleverd of ter beschikking gesteld, evenals elk lichamelijk goed dat door een werkgever in gebruik wordt gesteld of vervaardigd om ter beschikking gesteld te worden van een werknemer voor de uitvoering van zijn werk.
Worden eveneens beoogd de installaties, met andere woorden de gezamenlijke constructie van producten, zodanig opgesteld dat zij in samenhang functioneren. Worden echter niet beoogd de tweedehands producten die als antiek worden geleverd of de producten die voor gebruik moeten worden gerepareerd of opnieuw in goede staat moeten worden gebracht, op voorwaarde dat de leverancier de persoon aan wie hij het product levert hiervan duidelijk op de hoogte stelt;
2� " veilig product " : een product dat bij normale of redelijkerwijs te verwachten gebruiksomstandigheden, ook wat gebruiksduur en eventuele indienststelling, installatie en onderhoudseisen betreft, geen enkel risico oplevert, dan wel slechts beperkte risico's die verenigbaar zijn met het gebruik van het product en vanuit het oogpunt van een hoog beschermingsniveau voor de gezondheid en de veiligheid van personen, aanvaardbaar worden geacht. De mogelijkheid een hoger veiligheidsniveau te bereiken of andere producten met een kleiner risico aan te schaffen, volstaat niet om een product als " gevaarlijk " te beschouwen. Tijdens de evaluatie wordt wel rekening gehouden met :
a)de kenmerken van het product, met name de samenstelling, de verpakking, de voorschriften voor assemblage en, in voorkomend geval, voor installatie en onderhoud;
b) het effect ervan op andere producten, ingeval redelijkerwijs kan worden verwacht dat het product in combinatie met die andere producten zal worden gebruikt;
c) de aanbiedingsvorm van het product, de etikettering, eventuele waarschuwingen en aanwijzingen voor het gebruik en de verwijdering ervan, alsmede iedere andere aanwijzing of informatie over het product;
d) de categorie�n gebruikers die bij het gebruik van het product een groot risico lopen, in het bijzonder kinderen en ouderen;
3� " gevaarlijk product " : een product dat niet beantwoordt aan de definitie van " veilig product ";
4� " product bestemd voor consumenten " : elk product dat voor een consument bestemd is of waarvan redelijk te verwachten is dat het door consumenten zal gebruikt worden, ook als het niet specifiek voor hun bedoeld is. De enige uitzondering hierop zijn de voor de professionele doeleinden bestemde producten waarvan de etikettering dat professioneel gebruik aangeeft en die normaal niet in de distributie ter beschikking zijn van de consumenten;
5� " dienst " : elke terbeschikkingstelling van een product aan [2 gebruikers]2 en elk gebruik door een dienstverlener van een product dat risico's inhoudt voor een [2 gebruiker]2, voor zover het een product betreft dat rechtstreeks verband houdt met de dienstverlening;
6� " veilige dienst " : een dienst waarbij enkel veilige producten aan worden geboden en waarbij de dienstverlening geen risico's inhoudt voor de gebruiker dan wel beperkte risico's die verenigbaar zijn met de dienstverlening en vanuit het oogpunt van een hoog beschermingsniveau voor de gezondheid en de veiligheid aanvaardbaar worden geacht;
7� " gevaarlijke dienst " : een dienst die niet beantwoordt aan de definitie van " veilige dienst " ;
8� " producent " :
a) de fabrikant van het product of de dienstverlener, indien deze in een lidstaat gevestigd is, en eenieder die zich als fabrikant aandient door op het product zijn naam, merk of ander kenteken aan te brengen, of degene die het product opnieuw in goede staat brengt en een ieder die zich als dienstverlener aandient;
b) de vertegenwoordiger van de fabrikant of van de dienstverlener, indien deze niet in een lidstaat gevestigd zijn, of, indien er geen in een lidstaat gevestigde vertegenwoordiger is, de importeur van het product of de distributeur van de dienst;
c) de andere personen die beroepshalve betrokken zijn bij de verhandelingsketen of de dienstverlening, voor zover hun activiteiten van invloed kunnen zijn op de veiligheidskenmerken van de producten die op de markt worden gebracht;
d) de werkgever die producten vervaardigt voor gebruik op de arbeidsplaats in het eigen bedrijf;
9� " distributeur " : de persoon die beroepshalve betrokken is bij de verhandelingsketen of de dienstverlening en wiens activiteit geen invloed heeft op de veiligheidskenmerken van de producten;
10� " werknemer " : de werknemer zoals bepaald in artikel 2, � 1, 1�, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
```

### economic-law-code-2013 p-ba3fe9634502f75f91ab8344 (context)

```text
11� " werkgever " : de werkgever zoals bepaald in artikel 2, � 1, 2�, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
12� " gebruiker " : naar gelang het geval de consument, de werkgever of de werknemer;
13� " tussenkomend organisme " :
a) elk organisme dat in het kader van boek IX of zijn uitvoeringsbesluiten optreedt bij het opstellen van een risicoanalyse, het bepalen van preventiemaatregelen, het uitvoeren van opstellingsinspecties, het uitvoeren van onderhoudsinspecties, het opstellen van inspectie- of onderhoudsschema's, het uitvoeren van periodieke controles of het uitvoeren van periodiek nazicht;
b) elk organisme dat in het kader van boek IX of zijn uitvoeringsbesluiten wordt aangesteld als aangemelde of erkende instantie bij het uitvoeren van conformiteitsbeoordelingsprocedures;
c) elk organisme dat in het kader van boek IX of zijn uitvoeringsbesluiten optreedt om op een andere wijze de veiligheid van een product of dienst te controleren;
14� " risico " : de kans dat er schade ontstaat door het gebruik of de aanwezigheid van een gevaarlijk product. De risicofactoren zijn de omgevingsfactoren en de individugebonden factoren die de kans op het ontstaan of de ernst van de schade be�nvloeden;
15� " ernstig risico " : een risico dat snel ingrijpen van de overheid vereist, met inbegrip van risico's waarvan de gevolgen zich niet onmiddellijk voordoen;
16� " de minister " : de minister tot wiens bevoegdheden de bescherming van de veiligheid van de consumenten behoort;
17� " terugroepen " : alle maatregelen om een gevaarlijk product dat een producent of distributeur al aan de gebruiker heeft geleverd of beschikbaar gesteld, terug te nemen;
18� " uit de handel nemen " : alle maatregelen om uitstalling of distributie en aanbieding van een gevaarlijk product, en de aanbieding van een gevaarlijke dienst, te verhinderen;
19� " geharmoniseerde norm " : een niet-bindende nationale norm van een lidstaat, die een omzetting is van een Europese norm die het voorwerp heeft uitgemaakt van een mandaat van de Europese Commissie aan een Europese normalisatie-instelling en waarvan de referentie in het Publicatieblad van de Europese Unie is gepubliceerd. De referenties van de Belgische normen die voldoen aan deze bepaling worden bekendgemaakt in het Belgisch Staatsblad;
20� " lidstaat " : lidstaat van de Europese Unie, Turkije of een lidstaat van de Europese Vrijhandelsassociatie die partij is bij de overeenkomst betreffende de Europese Economische Ruimte.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 2, 004; Inwerkingtreding : 12-12-2013 par KB 2013-12-08/01, art. 2>
(2)<W 2016-06-29/01, art. 5, 036; Inwerkingtreding : 16-07-2016>
HOOFDSTUK 8. [1 - Definities eigen aan boek X.]1
----------
(1)<Ingevoegd bij W 2014-04-02/21, art. 2, 014; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-079af55e27f611c7eedc1011 (context)

```text
Art. IX.7.[1 De minister of zijn gemachtigde kan :
1� aan de producenten een waarschuwing richten en hun vragen de producten en diensten die zij aan de gebruiker aanbieden, in overeenstemming te brengen met artikel IX.2 of met de besluiten genomen ter uitvoering van artikel IX.4, �� 1 tot 3, of artikel IX.5, �� 1 en 2;
2� de betrokken producenten gelasten de producten of diensten die zij [2 aan de gebruiker]2 aanbieden, binnen een bepaalde termijn en op hun kosten, te onderwerpen aan de ontleding of aan de controle door een onafhankelijk laboratorium indien er, voor een reeds op de markt zijnde product of dienst, voldoende aanwijzingen bestaan dat ze gevaarlijk zijn of indien de kenmerken van een nieuw product of een nieuwe dienst deze voorzorgsmaatregel rechtvaardigen.
De Koning bepaalt bij besluit de voorwaarden voor de terugbetaling, in voorkomend geval, van de kosten die de producenten voor deze ontleding of deze controle hebben gemaakt.
Zolang een product of een dienst niet werd onderworpen aan de met toepassing van dit artikel voorgeschreven ontleding of controle, wordt het geacht niet te beantwoorden aan de vereisten van artikel IX.2, tenzij het bewijs van het tegendeel geleverd wordt.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
(2)<W 2015-10-26/06, art. 45, 028; Inwerkingtreding : 09-11-2015>
```

### economic-law-code-2013 p-a2558c21d2d67dfdad41813b (cited)

```text
Art. IX.8. [1 � 1. De producenten verstrekken binnen het bestek van hun activiteiten de gebruiker de informatie die hem in staat stelt zich een oordeel te vormen over de aan een product inherente risico's gedurende de normale of redelijkerwijs te verwachten gebruiksduur, indien deze risico's zonder passende waarschuwing niet onmiddellijk herkenbaar zijn, en zich tegen deze risico's te beschermen.
Een dergelijke waarschuwing ontslaat de betrokkenen evenwel niet van de verplichting de andere bij dit boek gestelde eisen na te komen.
� 2. De producenten nemen binnen het bestek van hun activiteiten, maatregelen die zijn afgestemd op de kenmerken van de door hen geleverde producten en diensten om :
1� op de hoogte te kunnen blijven van de risico's van deze producten en diensten;
2� de passende acties te kunnen ondernemen om deze risico's te voorkomen, waaronder het uit de handel nemen, het aangepast en doeltreffend waarschuwen van de gebruikers en het terugroepen. Deze acties kunnen door de Koning, respectievelijk de minister of zijn gemachtigde in toepassing van de artikelen IX.4 en IX.5 verplicht worden.
Tot deze maatregelen behoren onder andere :
1� de vermelding, op het product of op de verpakking ervan, van de identiteit en de contactinformatie van de producent alsmede de referentie van het product of, in voorkomend geval, van de partij waartoe het product behoort, tenzij weglating van die vermelding gerechtvaardigd is;
2� in alle gevallen waarin dat toepasselijk is, het uitvoeren van steekproeven op de in de handel gebrachte producten, het onderzoek van de klachten en, in voorkomend geval, het bijhouden van een klachtenregister en het inlichten van de distributeurs door de producent over de bewaking van de producten.
� 3. De distributeurs dragen bij tot de naleving van de toepasselijke veiligheidseisen, met name door geen producten te leveren waarvan zij weten, of op grond van de hun ter beschikking staande gegevens beroepshalve hadden moeten concluderen, dat deze niet aan die eisen voldoen. Bovendien nemen zij binnen het bestek van hun activiteiten deel aan de bewaking van de veiligheid van de op de markt gebrachte producten, vooral door informatie over de risico's van de producten door te geven, de nodige documentatie bij te houden en te verstrekken om de oorsprong van producten op te sporen en medewerking te verlenen aan de door de producenten en de bevoegde autoriteiten genomen maatregelen om de risico's te vermijden.
� 4. De producenten en distributeurs stellen het Centraal Meldpunt voor producten onmiddellijk in kennis wanneer zij weten, of op grond van de hun ter beschikking staande gegevens beroepshalve behoren te weten, dat een product of dienst, door hen op de markt gebracht, voor de gebruiker risico's met zich brengt die onverenigbaar zijn met de algemene veiligheidsverplichting of niet in overeenstemming is met een besluit genomen ter uitvoering van artikel IX.4, �� 1 en 3, of artikel IX.5, �� 1 en 2. Zij verstrekken ten minste volgende informatie :
1� gegevens aan de hand waarvan het product of de bewuste partij producten exact kan worden ge�dentificeerd;
2� een volledige beschrijving van het aan de betrokken producten verbonden risico;
3� alle beschikbare informatie aan de hand waarvan het product kan worden getraceerd;
4� een beschrijving van de ondernomen stappen om risico's voor de gebruikers te voorkomen.
De Koning kan de inhoud en de vorm van het aangifteformulier vaststellen.
� 5. De producenten en distributeurs verlenen de bevoegde autoriteiten desgevraagd, en binnen het bestek van hun activiteiten, samenwerking bij de acties die ondernomen zijn om de risico's, verbonden aan producten die zij leveren of geleverd hebben, te vermijden.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-6a477824d9305f5fd7385fb1 (context)

```text
Art. IX.9. [1 Voor de producten bestemd voor consumenten zijn de etikettering en de informatie die dwingend voorgeschreven zijn bij dit boek en bij zijn uitvoeringsbesluiten, de gebruiksaanwijzingen en de garantiebewijzen minstens gesteld in een voor de gemiddelde consument begrijpelijke taal, gelet op het taalgebied waar de producten of diensten op de markt worden gebracht. Ten aanzien van de andere producten geldt dezelfde verplichting behalve indien de besluiten die ter uitvoering van de artikelen IX.4 en IX.5 genomen worden, in afwijkende voorwaarden voorzien.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-19a2c80065603be6ebfb10e5 (context)

```text
Art. VIII.66. [1 Uiterlijk tegen 28 juni 2030, en vervolgens om de vijf jaar, bereiden de ministers bevoegd voor Economie en Maatschappelijke Integratie, na consultatie van de betrokken belangengroepen en na evaluatie van de realiteit op het terrein, een verslag voor ter attentie van de Kamer van volksvertegenwoordigers. In dit verslag wordt de toepassing van de toegankelijkheidsvoorschriften in de praktijk beschreven en wordt aangeduid of het toepassingsgebied zou kunnen uitgebreid worden tot andere diensten.]1
----------
(1)<Ingevoegd bij W 2023-11-05/06, art. 22, 141; Inwerkingtreding : 28-06-2025>
Bijlagen. [1 Bijlagen 1-4 boek VIII]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 28-11-2023, p. 110587)
----------
(1)<Ingevoegd bij W 2023-11-05/06, art. 23, 141; Inwerkingtreding : 28-06-2025>
Boek IX. [1 Veiligheid van producten en diensten]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
HOOFDSTUK 1. - [1 Algemene veiligheidsverplichting]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-a30738163014614f6839f9d0 (cited)

```text
Art. IX.1. [1 Dit boek beoogt voornamelijk de bescherming van de veiligheid van de gebruiker en de omzetting van de Richtlijn 2001/95/EG van 3 december 2001 van het Europees Parlement en de Raad inzake de algemene productveiligheid.
Ten aanzien van producten en diensten waarvoor specifieke reglementering inzake veiligheid geldt, is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-badc45cbcb7b8c73777959cb (context)

```text
Art. IX.2. [1 De producenten zijn gehouden uitsluitend veilige producten op de markt te brengen en veilige diensten aan te bieden.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### eu-gpsr-regulation-2023-988 p-2d077e3cb43427a1da88fd13 (context)

```text
f)
gewasbeschermingsmiddelen;
g)
uitrusting waarmee consumenten zich voortbewegen of reizen indien die uitrusting rechtstreeks door een dienstverlener wordt bediend in de context van de verlening van een vervoersdienst aan consumenten en die niet door de consumenten zelf wordt bediend;
h)
de in artikel 2, lid 3, punt d), van Verordening (EU) 2018/1139 bedoelde luchtvaartuigen;
i)
antiquiteiten.
3. Deze verordening is van toepassing op producten die in de handel worden gebracht of op de markt worden aangeboden, ongeacht of zij nieuw, tweedehands, gerepareerd of gereviseerd zijn. De verordening is niet van toepassing op producten die vóór gebruik gerepareerd moeten worden of gereviseerd moeten worden, indien deze producten duidelijk als zodanig gemarkeerd in de handel worden gebracht of op de markt worden aangeboden.
4. Deze verordening doet geen afbreuk aan de Unierechtelijke voorschriften inzake consumentenbescherming.
5. Deze verordening wordt uitgevoerd met inachtneming van het voorzorgsbeginsel.
```

### eu-gpsr-regulation-2023-988 p-3da133a76294cf5c57e173ae (cited)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“product”: een item dat, ongeacht of het met andere artikelen verbonden is, tegen betaling of gratis wordt geleverd of beschikbaar gesteld, ook in het kader van een dienstverrichting, en dat bestemd is voor consumenten of waarvan redelijkerwijs mag worden verwacht dat het door consumenten kan worden gebruikt, ook al is het niet voor hen bestemd;
2)
“veilig product”: een product dat bij normale of redelijkerwijs voorzienbare gebruiksomstandigheden, waaronder de daadwerkelijke gebruiksduur, geen enkel risico oplevert dan wel slechts minimale risico’s die verenigbaar zijn met het gebruik van het product en die worden geacht aanvaardbaar en in overeenstemming te zijn met een hoog beschermingsniveau voor de gezondheid en de veiligheid van consumenten;
3)
“gevaarlijk product”: een product dat geen “veilig product” is;
4)
“risico”: de combinatie van de waarschijnlijkheid dat zich een gevaar voordoet dat schade veroorzaakt en de ernst van die schade;
5)
“ernstig risico”: een risico waarvoor, op basis van een risicobeoordeling en rekening houdend met het normale en voorzienbare gebruik van het product, een snel ingrijpen van de markttoezichtautoriteiten noodzakelijk wordt geacht, met inbegrip van gevallen waarin de gevolgen van het risico zich niet onmiddellijk voordoen;
6)
“op de markt aanbieden”: het in het kader van een handelsactiviteit al dan niet tegen betaling verstrekken van een product met het oog op distributie, consumptie of gebruik op de markt van de Unie;
7)
“in de handel brengen”: een product voor het eerst in de Unie op de markt aanbieden;
8)
“fabrikant”: een natuurlijke persoon of rechtspersoon die een product vervaardigt of laat ontwerpen of vervaardigen en het onder de naam of het handelsmerk van die persoon verhandelt;
9)
```

### eu-gpsr-regulation-2023-988 p-c816bb0317cddeb29dab9c1a (context)

```text
“gemachtigde”: een in de Unie gevestigde natuurlijke persoon of rechtspersoon die schriftelijk door een fabrikant is gemachtigd om namens die fabrikant nader omschreven taken te vervullen in verband met de verplichtingen van de fabrikant uit hoofde van deze verordening;
10)
“importeur”: een in de Unie gevestigde natuurlijke persoon of rechtspersoon die een product uit een derde land in de Unie in de handel brengt;
11)
“distributeur”: een andere natuurlijke persoon of rechtspersoon in de toeleveringsketen dan de fabrikant of de importeur, die een product op de markt aanbiedt;
12)
“fulfilmentdienstverlener”: een natuurlijke persoon of rechtspersoon die in het kader van een handelsactiviteit ten minste twee van de volgende diensten aanbiedt: opslag, verpakking, adressering en verzending zonder eigenaar te zijn van de betrokken producten, met uitzondering van postdiensten zoals gedefinieerd in artikel 2, punt 1, van Richtlijn 97/67/EG van het Europees Parlement en de Raad (27), pakketbezorgdiensten zoals gedefinieerd in artikel 2, punt 2, van Verordening (EU) 2018/644 van het Europees Parlement en de Raad (28) en andere postdiensten of vrachtvervoersdiensten;
13)
“marktdeelnemer”: de fabrikant, de gemachtigde, de importeur, de distributeur, de fulfilmentdienstverlener of een andere natuurlijke persoon of rechtspersoon voor wie verplichtingen gelden ten aanzien van de vervaardiging van producten of het op de markt aanbieden ervan overeenkomstig deze verordening;
14)
“aanbieder van een onlinemarktplaats”: een aanbieder van een intermediaire dienst die gebruikmaakt van een online-interface die consumenten de mogelijkheid biedt om overeenkomsten op afstand te sluiten met handelaren voor de verkoop van producten;
15)
“online-interface”: software, waaronder een website, een deel van een website of een applicatie, met inbegrip van mobiele applicaties;
16)
“overeenkomst op afstand”: een overeenkomst zoals gedefinieerd in artikel 2, punt 7), van Richtlijn 2011/83/EU;
17)
“consument”: een natuurlijke persoon die handelt voor doeleinden die geen verband houden met de handels-, bedrijfs-, ambachts- of beroepsactiviteit van die persoon;
18)
“handelaar”: iedere natuurlijke persoon of rechtspersoon, ongeacht of deze privaat of publiek is, die handelt voor doeleinden die verband houden met de handels-, bedrijfs-, ambachts- of beroepsactiviteit van die natuurlijke persoon of rechtspersoon, ook via een persoon die namens die natuurlijke persoon of rechtspersoon of voor rekening van die natuurlijke persoon of rechtspersoon optreedt;
19)
```

## lk-7628c901-a4fc-45d2-9b44-5be09e802fd4

- inputSha256: `5dd9c899155e66a14985e2cdbaef687d039270c7b083c8cc1fc25fd670bf6cee`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-7628c901-a4fc-45d2-9b44-5be09e802fd4",
 "kind": "prohibition",
 "title": "Brussels pesticides ordinance art. 6: public-space pesticide ban",
 "jurisdiction": "BE-BRU",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-a6209e93d625d5422b09899d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het is verboden om pesticiden te gebruiken in openbare ruimten."
  },
  {
   "id": "e2",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-a6209e93d625d5422b09899d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De beheerder van openbare ruimten dient andere technieken te gebruiken dan pesticiden."
  },
  {
   "id": "e3",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-a6209e93d625d5422b09899d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "is het gebruik van pesticiden toegestaan tot uiterlijk 31 december 2018"
  },
  {
   "id": "e4",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-0a1f19539edb0305a8de14f4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "elke overheidsdienst belast met het onderhoud en de bescherming van planten die zich in de openbare ruimten bevinden of elke natuurlijke of rechtspersoon die dergelijke diensten uitvoert voor rekening van overheidsdiensten;"
  },
  {
   "id": "e5",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-0a1f19539edb0305a8de14f4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de parken en plantsoenen;"
  },
  {
   "id": "e6",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-0a1f19539edb0305a8de14f4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de wegranden, bermen en andere terreinen van het openbaar domein die deel uitmaken van de weg of erbij horen, autosnelwegen, spoorwegen, tramsporen en busbanen inbegrepen;"
  },
  {
   "id": "e7",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-0a1f19539edb0305a8de14f4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de terreinen die al dan niet tot het openbaar domein behoren waarvan een overheid eigenaar, vruchtgebruiker, pachter, opstalhouder of huurder is en die voor openbaar nut worden gebruikt of horen bij een gebouw dat voor openbaar nut wordt gebruikt"
  },
  {
   "id": "e11",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mogen bepaalde pesticiden gebruikt worden omwille van de volksgezondheid of de openbare veiligheid, het natuurbehoud of de bescherming van het plantaardige erfgoed"
  },
  {
   "id": "e12",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "in laatste instantie, voor de beperkte en lokale behandeling met een sproeislang of een rugsproeier op de volgende soorten :"
  },
  {
   "id": "e13",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8"
  },
  {
   "id": "e19",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-a6209e93d625d5422b09899d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het plan beschrijft ook de overwogen maatregelen om het verbod op het gebruik van pesticiden in openbare ruimten na te leven uiterlijk 1 januari 2019"
  },
  {
   "id": "e33",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In afwijking op de artikelen 6, "
  },
  {
   "id": "e34",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "met naleving van de beginselen van ge"
  },
  {
   "id": "e35",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De gebruikte pesticiden mogen geen symbool T of C dragen"
  },
  {
   "id": "e36",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "of geen pictogram(men) SGH05, SGH06 of SGH08 dragen"
  },
  {
   "id": "e60",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-0a1f19539edb0305a8de14f4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de goederen bedoeld in artikel 1 van de wet van 19 december 1854 houdende het Boswetboek, en dit ongeacht hun oppervlakte;"
  },
  {
   "id": "e61",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-0a1f19539edb0305a8de14f4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de oevers van waterlopen, vijvers, moerassen of alle andere wateren die tot het openbaar domein behoren;"
  },
  {
   "id": "e62",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-0a1f19539edb0305a8de14f4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "met uitzondering van boomkwekerijen en tuinbouwinstallaties die uitsluitend voor openbare diensten zijn bestemd, de instellingen gelegen in het openbaar domein en die productie, onderzoek en onderwijs in land- en tuinbouw tot doel hebben, net als de plaatsen en gebouwen opgesomd in bijlage IV bij deze ordonnantie;"
  }
 ],
 "actor": {
  "text": "User of plant protection products in public spaces; manager of public spaces, which (art. 3, 13°) means any public service charged with maintaining and protecting plants in public spaces or any natural or legal person performing such services on behalf of public services, so including contractors maintaining public-space plants for public services.",
  "evidenceIds": [
   "e1",
   "e4"
  ]
 },
 "action": {
  "text": "Does not use pesticides in public spaces; managers use other techniques.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Public spaces (art. 3, 14°) are: a) parks and public gardens; b) the property referred to in art. 1 of the Forest Code of 19 December 1854, regardless of area; c) verges, banks and other public-domain land forming part of or belonging to the road, motorways, railways, tram tracks and bus lanes included; d) banks of watercourses, ponds, marshes or any other waters belonging to the public domain; e) land, public domain or not, of which an authority is owner, usufructuary, lessee, holder of a building right (opstalhouder) or tenant and which is used for public purposes or belongs to a building used for public purposes.",
   "evidenceIds": [
    "e5",
    "e60",
    "e6",
    "e61",
    "e7"
   ]
  },
  {
   "text": "Excluded from point e): tree nurseries and horticultural installations intended exclusively for public services, public-domain institutions whose purpose is agricultural or horticultural production, research and teaching, and the places and buildings listed in annex IV of the ordinance (annex IV places are governed by art. 7 instead; annex IV itself was not reviewed).",
   "evidenceIds": [
    "e62"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "By derogation from art. 6, § 1, art. 7, § 1 and art. 8, § 1, a) to c) only, certain pesticides may be used for public health or safety, nature conservation or plant heritage, respecting the principles of integrated pest management, as a last resort, for limited and local treatment with a spray lance or knapsack sprayer of the listed species (certain thistles and docks, invasive species, harmful organisms). The products may not bear the T or C symbol or the SGH05, SGH06 or SGH08 pictograms. No derogation is allowed in the buffer zones of art. 8, § 2. The art. 9 derogation also requires the cumulative art. 9, § 4 conditions and, since the decree of 6 June 2024 (art. 5), prior notice to Leefmilieu Brussel; see lk-85eaf370-389b-474a-8ec2-2b7c8c49e016.",
   "evidenceIds": [
    "e33",
    "e11",
    "e34",
    "e12",
    "e35",
    "e36",
    "e13"
   ]
  }
 ],
 "timing": [
  {
   "text": "The transitional use in public spaces was allowed until 31 December 2018 at the latest; the ban applies fully from 1 January 2019.",
   "evidenceIds": [
    "e3",
    "e19"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "GPT-6.2 draft correction 2026-12-11: Article 3, 14° checked against archived Dutch text and French published-text reproduction (NUMAC 2013031469). Verify the referenced Forest Code and current Annex IV; exclusions from this definition do not imply permission to apply pesticides. Acceptance probes: public-domain bank, forest property of any area, exclusively public-service nursery, Annex IV site. Independent final-digest review required.",
  "Brussels ordinance of 20 June 2013; archived consolidation updated to 18 June 2014, later amendments not exhaustively excluded. Annex IV and implementing decrees not fully reviewed. Concerns plant protection products, not all biocides.",
  "Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.",
  "Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule.",
  "LR5 improvement 2026-12-11: reproduced the full definition of public spaces (art. 3, 14°, a) to e)) including the point e) exclusions; stated that contractors working for public services are managers of public spaces (art. 3, 13°); pointed the art. 9 derogation to its § 4 and 2024 notice conditions."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378",
   "evidenceIds": [
    "e1",
    "e4",
    "e2",
    "e5",
    "e6",
    "e7",
    "e33",
    "e11",
    "e34",
    "e12",
    "e35",
    "e36",
    "e13",
    "e3",
    "e19"
   ],
   "note": "Independently applicable research claim retaining original version-bound evidence."
  }
 ]
}
```

### brussels-pesticides-ordinance-2013-06-20 p-fda1fd6b42cd36682f3d954f (context)

```text
Art. 5. � 1. De Regering legt het gewestelijk reductieprogramma voor pesticiden vast en publiceert het in het Belgisch Staatsblad.
� 2. De Regering herbekijkt het gewestelijk reductieprogramma om de vijf jaar. De wijzigingen aangebracht aan het gewestelijk reductieprogramma worden in het Belgisch Staatsblad gepubliceerd.
� 3. De bepalingen met betrekking tot de procedure van het openbaar onderzoek zoals vermeld in de ordonnantie van 18 maart 2004 betreffende de milieueffectenbeoordeling van bepaalde plannen en programma's zijn van toepassing bij de aanneming en herziening van het gewestelijk reductieprogramma.
Samen met het openbaar onderzoek legt de Regering het ontwerpprogramma ter advies voor aan de instanties die zij aanduidt.
De adviezen worden binnen de dertig dagen na het verzoek van het Instituut meegedeeld. Het ontbreken van een advies staat gelijk met een gunstig advies. Minstens de helft van de termijn van dertig dagen valt buiten de schoolvakantieperiodes.
HOOFDSTUK 3. - Principes van toepassing op het gebruik van pesticiden
Afdeling 1. - In openbare ruimten
```

### brussels-pesticides-ordinance-2013-06-20 p-a6209e93d625d5422b09899d (cited)

```text
Art. 6. � 1. Het is verboden om pesticiden te gebruiken in openbare ruimten.
De beheerder van openbare ruimten dient andere technieken te gebruiken dan pesticiden.
� 2. In afwijking op paragraaf 1, en zonder afbreuk te doen aan de bijzondere verbodsbepalingen die vastgelegd zijn in artikel 8, is het gebruik van pesticiden toegestaan tot uiterlijk 31 december 2018, mits de volgende voorwaarden in acht genomen worden :
1� uiterlijk 31 december 2014 de opstelling van een plan betreffende het gebruik van pesticiden in openbare ruimten. Het plan geeft een opsomming van de maatregelen vereist om een progressieve vermindering van het gebruik van pesticiden in openbare ruimten in de praktijk te brengen tot uiterlijk 31 december 2018. Het plan beschrijft ook de overwogen maatregelen om het verbod op het gebruik van pesticiden in openbare ruimten na te leven uiterlijk 1 januari 2019, onder voorbehoud van de afwijkingen die bepaald zijn in artikel 9 van deze ordonnantie. De minimale inhoud van het plan en de procedure voor de aanvraag van een afwijking worden door de Regering vastgelegd;
2� de naleving van de beginselen van ge�ntegreerde gewasbescherming bedoeld in bijlage I;
3� het gebruik van pesticiden blijft beperkt tot de volgende toepassingen :
a) de bescherming en de verzorging, d.m.v. plaatselijke behandeling, van sierplanten;
b) het onderhoud van terreinen met een andere bedekking dan een plantenbedekking die niet verbonden zijn met een regenwaterverzamelleiding en niet grenzen aan oppervlaktewater of waterpartijen (vijver, poel, gracht, afwateringskanaal,...);
4� het gebruik van pesticiden die niet ingedeeld zijn bij de classificaties " giftig of zeer giftig " (symbool T of T+) ", " corrosief (symbool C) " en/of " schadelijk, irriterend en/of sensibiliserend (symbool X) " zoals gedefinieerd in het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu en het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan of geen pictogram(men) SGH05 tot en met SGH08 dragen zoals opgelegd door de verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van verordening (EG) nr. 1907/2006.
Zijn er geen effici�nte producten op de markt anders dan deze bedoeld in lid 1, dan mogen de insecticiden gebruikt conform paragraaf 2, 3�, a) en b) voor de bescherming van sierplanten toch tot de classificatie " schadelijk of irriterend (symbool X) " behoren zoals gedefinieerd in het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu en het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan of een of meer pictogrammen SGH05 of SG07 dragen zoals opgelegd in verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van verordening (EG) nr. 1907/2006;
5� de verpakking of het etiket van de gebruikte pesticiden bevat geen :
a) verwijzing naar een van de risicozinnen bedoeld in bijlage III, deel A van deze ordonnantie;
b) verwijzing naar een van de risicozinnen bedoeld in bijlage III, deel B van deze ordonnantie, geen vermelding " Niet gebruiken in de omgeving van waterpartijen en waterlopen " noch het symbool N (of SGH09) " gevaarlijk voor het leefmilieu ", tenzij het product :
i) een insecticide is dat conform � 2, 3�, a) en b), gebruikt wordt voor de bescherming van sierplanten;
ii) een herbicide is dat conform � 2, 3�, b), gebruikt wordt voor het onderhoud van terreinen met een andere bedekking dan een plantenbedekking;
6� de aanstelling door de beheerder van openbare ruimten van ten minste ��n natuurlijke persoon verantwoordelijk voor de aankopen, het beheer van het pesticidelokaal, het toepassingsmateriaal en voor de ontwikkeling van alternatieven voor pesticiden die minstens beschikt over een fytolicentie type P2 (Professioneel gebruik) conform het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen.
� 3. De Regering mag de gebruiksvoorwaarden bedoeld in paragraaf 2 aanvullen.
Afdeling 2. - In kwetsbare gebieden met een verhoogd risico
```

### brussels-pesticides-ordinance-2013-06-20 p-38f9e4b2d42d8eac05223ce0 (context)

```text
Art. 7. � 1. Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel A, van deze ordonnantie en op minder dan 50 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen.
Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel B, van deze ordonnantie en op minder dan 10 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen.
Het gebruik van pesticiden is verboden op minder dan 50 meter van onthaal- of verblijfsgebouwen van kwetsbare groepen gelegen in een van de inrichtingen vermeld in bijlage IV, deel C, van deze ordonnantie zonder dat dit verbod van toepassing is over de perceelgrens heen.
� 2. De eigenaar en/of beheerder van de ruimten en gebouwen bedoeld in bijlage IV treffen de geschikte maatregelen opdat de pesticiden die zij gebruiken niet kunnen verwaaien en deze plaatsen en gebouwen bereiken.
De Regering mag de geschikte maatregelen bepalen om de in het vorige lid bedoelde verwaaiing tegen te gaan.
```

### brussels-pesticides-ordinance-2013-06-20 p-bf2dd94b6642619e7a4bf07d (context)

```text
Art. 3. Voor de toepassing van deze ordonnantie wordt verstaan onder :
1� " verordening nr. 1107/2009/EG " : verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
2� " Regering " : de Brusselse Hoofdstedelijke Regering;
3� " Instituut " : het Brussels Instituut voor Milieubeheer;
4� " pesticiden " :
a) de gewasbeschermingsmiddelen gedefinieerd in 5� van dit artikel;
b) de biociden gedefinieerd in 6� van dit artikel;
5� " gewasbeschermingsmiddelen " : de gewasbeschermingsmiddelen in de zin van verordening nr. 1107/2009/EG, namelijk : de middelen, in de vorm waarin ze aan de gebruiker geleverd worden, die geheel of gedeeltelijk bestaan uit werkzame stoffen, beschermstoffen of synergisten, en die bestemd zijn voor een van de volgende toepassingen :
a) de bescherming van planten of plantaardige producten tegen alle schadelijke organismen of het verhinderen van de werking van dergelijke organismen, tenzij deze middelen worden beschouwd als middelen die vooral om hygi�nische redenen worden gebruikt veeleer dan ter bescherming van planten of plantaardige producten;
b) het be�nvloeden van de levensprocessen van planten, zoals het be�nvloeden van hun groei, voor zover het niet gaat om nutritieve stoffen;
c) de bewaring van plantaardige producten, voor zover die stoffen of middelen niet onder bijzondere communautaire bepalingen inzake bewaarmiddelen vallen;
d) de vernietiging van ongewenste planten of delen van planten, met uitzondering van algen tenzij de producten op de bodem of in water worden gebruikt ter bescherming van planten;
e) de beperking of voorkoming van de ongewenste groei van planten, met uitzondering van algen tenzij de producten op de bodem of in water worden gebruikt ter bescherming van planten;
6� " biociden " : de biociden zoals gedefinieerd in Richtlijn 98/8/EG van het Europees Parlement en de Raad van 16 februari 1998 betreffende het op de markt brengen van biociden, namelijk : werkzame stoffen en preparaten die, in de vorm waarin ze aan de gebruiker worden geleverd, een of meer werkzame stoffen bevatten en bestemd zijn om een schadelijk organisme te vernietigen, af te schrikken, onschadelijk te maken, de effecten daarvan te voorkomen of het op andere wijze langs chemische of biologische weg te bestrijden;
7� " pesticiden voor professioneel gebruik " : pesticiden goedgekeurd voor professioneel gebruik;
8� " pesticiden voor niet-professioneel gebruik " : pesticiden goedgekeurd voor amateurgebruik;
9� " professioneel gebruiker " : iedereen die pesticiden gebruikt bij de uitoefening van zijn beroepsactiviteit, en onder anderen de operatoren, technici, werkgevers en zelfstandigen en hun respectieve onderaannemers, zowel in de landbouwsector als in andere sectoren. De beheerders van openbare ruimten worden als professionele gebruikers beschouwd;
10� " niet-professioneel gebruiker " : iedereen die pesticiden gebruikt maar niet onder de definitie van 9� valt;
11� " distributeur " : iedere natuurlijke persoon of rechtspersoon die een pesticide op de markt brengt, onder anderen groothandelaars, kleinhandelaars, verkopers en leveranciers;
12� " voorlichter " : iedereen die voldoende kennis heeft verworven en advies verstrekt over de plaagbestrijding en het gebruik van pesticiden in alle veiligheid, ofwel in hoofde van zijn beroep, ofwel in het kader van een commerci�le dienstverlening, onder anderen zelfstandige private adviesdiensten en openbare adviesdiensten, commerci�le medewerkers, producenten van levensmiddelen en kleinhandelaars, indien van toepassing;
```

### brussels-pesticides-ordinance-2013-06-20 p-0a1f19539edb0305a8de14f4 (cited)

```text
13� " beheerders van openbare ruimten " : elke overheidsdienst belast met het onderhoud en de bescherming van planten die zich in de openbare ruimten bevinden of elke natuurlijke of rechtspersoon die dergelijke diensten uitvoert voor rekening van overheidsdiensten;
14� " openbare ruimten " :
a) de parken en plantsoenen;
b) de goederen bedoeld in artikel 1 van de wet van 19 december 1854 houdende het Boswetboek, en dit ongeacht hun oppervlakte;
c) de wegranden, bermen en andere terreinen van het openbaar domein die deel uitmaken van de weg of erbij horen, autosnelwegen, spoorwegen, tramsporen en busbanen inbegrepen;
d) de oevers van waterlopen, vijvers, moerassen of alle andere wateren die tot het openbaar domein behoren;
e) de terreinen die al dan niet tot het openbaar domein behoren waarvan een overheid eigenaar, vruchtgebruiker, pachter, opstalhouder of huurder is en die voor openbaar nut worden gebruikt of horen bij een gebouw dat voor openbaar nut wordt gebruikt, met uitzondering van boomkwekerijen en tuinbouwinstallaties die uitsluitend voor openbare diensten zijn bestemd, de instellingen gelegen in het openbaar domein en die productie, onderzoek en onderwijs in land- en tuinbouw tot doel hebben, net als de plaatsen en gebouwen opgesomd in bijlage IV bij deze ordonnantie;
15� " plan voor het gebruik van pesticiden in openbare ruimten " : een programma uitgewerkt door een beheerder van openbare ruimten die pesticiden wenst te gebruiken conform de bepalingen van deze ordonnantie;
16� " gewasbedreigende organismen " : organismen die schadelijk zijn voor de planten en culturen en bestreden worden met pesticiden;
17� " ge�ntegreerde gewasbescherming " : de zorgvuldige afweging van alle beschikbare gewasbeschermingsmethoden, gevolgd door de integratie van passende maatregelen die de ontwikkeling van populaties van schadelijke organismen tegengaan, het gebruik van gewasbeschermingsmiddelen en andere vormen van interventie tot economisch en ecologisch verantwoorde niveaus beperkt houden en het risico voor de gezondheid van de mens en voor het milieu tot een minimum beperken. Bij de ge�ntegreerde gewasbescherming ligt de nadruk op de groei van gezonde gewassen, waarbij de landbouwecosystemen zo weinig mogelijk worden verstoord en natuurlijke plaagbestrijding wordt aangemoedigd;
18� " niet-chemische alternatieve methoden " : alle methoden die een alternatief vormen voor chemische pesticiden voor gewasbescherming en plaagbestrijding, zoals onder meer fysische, mechanische of biologische bestrijdingsmethoden en elke preventiemethode die het gebruik van chemische pesticiden overbodig maken;
19� " invasieve soorten " : de soorten gedefinieerd in artikel 3, 45� van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
20� " apparatuur voor de toepassing van pesticiden " : apparaat dat specifiek is bestemd voor de toepassing van pesticiden, inclusief hulpstukken die essentieel zijn voor de doeltreffende werking daarvan, zoals spuitdoppen, manometers, filters, zeven en toebehoren voor het schoonmaken van tanks;
21� " bufferzone " : een zone met passende afmetingen waarin de opslag en toepassing van gewasbeschermingsmiddelen verboden is;
22� " onverbouwbare terreinen met bedekking " : oppervlakken bedekt met tegels, beton, gestabiliseerd zand, dolomiet, grind of ballast, zoals onder meer trottoirs, pleinen, bermen, spoorwegen, wegen;
23� " mulle terreinen die permanent onverbouwd blijven " : mulle oppervlakken die niet voor de landbouw bestemd zijn en die niet ingezaaid of beplant worden op korte termijn, dit is gedurende een periode van 6 tot 12 maanden;
24� de termen " oppervlaktewater " en " grondwater " hebben dezelfde betekenis als in de ordonnantie van 20 oktober 2006 tot opstelling van een kader voor het waterbeleid;
25� " kwetsbare groepen " : de personen gedefinieerd in artikel 3, 14) van verordening nr. 1107/2009/EG, namelijk : personen die specifieke aandacht behoeven als het gaat om de beoordeling van acute en chronische gevolgen van gewasbeschermingsmiddelen voor de gezondheid. Maken deel uit van deze groepen : zwangere en zogende vrouwen, ongeboren kinderen, zuigelingen en kinderen, senioren en werknemers en inwoners die sterk aan pesticiden blootgesteld worden op lange termijn;
26� " fytolicentie " : een certificaat uitgereikt door de federale autoriteit voor professioneel gebruik of distributie van of voorlichting over pesticiden, conform het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen;
27� " risico-indicatoren " : het resultaat van een berekeningsmethode gebruikt om na te gaan welke risico's pesticiden vertegenwoordigen voor de gezondheid van de mens en/of het leefmilieu.
```

### brussels-pesticides-ordinance-2013-06-20 p-25e3f72f67a680327647333f (context)

```text
HOOFDSTUK 2. - Gewestelijk reductieprogramma voor pesticiden
```

### brussels-pesticides-ordinance-2013-06-20 p-2a9724fa23b8b82b6541042a (context)

```text
Art. 8. � 1. Het gebruik van pesticiden is verboden in :
a) de beschermingsgebieden van type I en II bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002 houdende afbakening van een beschermingszone rondom grondwaterwinningen in het Ter Kamerenbos en onder de Lotharingendreef in het Zoni�nwoud;
b) de beschermingsgebieden van type III bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002 houdende afbakening van een beschermingszone rondom grondwaterwinningen in het Ter Kamerenbos en onder de Lotharingendreef in het Zoni�nwoud, vanaf 1 januari 2016;
c) de beschermingsgebieden van al dan niet in gebruik zijnde grondwaterwinningsgebieden, afgebakend door een kring met een diameter van 10 meter rond de waterwinningsinstallaties;
d) de natuurgebieden bedoeld in de artikelen 25, 26 en 32 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
e) de bosreservaten bedoeld in artikel 36 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
f) de Natura 2000-gebieden bedoeld in artikel 3, 27� van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud, onverminderd de verbodsbepalingen die genomen worden krachtens artikel 47, � 2 van deze ordonnantie.
� 2. De toepassing van pesticiden is verboden in de volgende bufferzones :
1� langs oppervlaktewater op een minimale breedte van zes meter vanaf de top van de oever die niet lager mag zijn dan de hoogte gedefinieerd in de erkenningsakte van elk pesticide krachtens het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik;
2� langs onverbouwbare terreinen met een bedekking die met een regenwaterverzamelleiding zijn verbonden, en dat tot een breedte van ��n meter;
3� stroomopwaarts van mulle terreinen die permanent onverbouwd blijven en waarnaar het water afvloeit vanwege een hellingshoek van meer dan of gelijk aan 10 % en die grenzen aan oppervlaktewater of een onverbouwbaar terrein met een bedekking die met een regenwaterverzamelleiding is verbonden, over een breedte van ��n meter vanaf de breuklijn van de helling.
� 3. De Regering kan de lijst van gebieden bedoeld in de paragrafen 1 en 2 aanvullen om de risico's te beperken voor de gezondheid van mens en dier, het leefmilieu en het specifieke gebruik van water bestemd voor menselijk gebruik gekoppeld aan het gebruik van pesticiden in specifieke gebieden.
Afdeling 3. - Gemeenschappelijke bepalingen voor openbare ruimten en kwetsbare gebieden met een verhoogd risico
```

### brussels-pesticides-ordinance-2013-06-20 p-530588b0b53446604caf5345 (cited)

```text
Art. 9. � 1. In afwijking op de artikelen 6, � 1, 7, � 1 en 8, � 1, a), tot en met c), mogen bepaalde pesticiden gebruikt worden omwille van de volksgezondheid of de openbare veiligheid, het natuurbehoud of de bescherming van het plantaardige erfgoed met naleving van de beginselen van ge�ntegreerde gewasbescherming, in laatste instantie, voor de beperkte en lokale behandeling met een sproeislang of een rugsproeier op de volgende soorten :
1� Carduus crispus, Cirsium palustre, Cirsium lanceolatum, Cirsium arvense en Rumex;
2� invasieve soorten;
3� schadelijke organismen zoals gedefinieerd in het koninklijk besluit van 10 augustus 2005 betreffende de bestrijding van voor planten en plantaardige producten schadelijke organismen.
De gebruikte pesticiden mogen geen symbool T of C dragen zoals gedefinieerd in het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu en het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan of geen pictogram(men) SGH05, SGH06 of SGH08 dragen zoals opgelegd door de verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van verordening (EG) nr. 1907/2006.
De Regering kan andere soorten identificeren waarop een behandeling met pesticiden is toegestaan in overeenstemming met deze paragraaf. Ze kan ook de lijst met symbolen, risicozinnen en werkzame stoffen in pesticiden die niet gebruikt mogen worden krachtens deze paragraaf, aanvullen en wijzigen.
� 2. De afwijkingsregeling die van toepassing is op artikel 8, � 1, d) tot en met f) is de regeling die van toepassing is op de artikelen 27, 38 en 47 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud.
� 3. Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8, � 2.
� 4. In de gevallen bedoeld in � 1 vergewist de eigenaar en/of beheerder van het te behandelen gebied zich ervan dat de persoon die de pesticiden toepast :
1� slechts pesticiden gebruikt wanneer de beschikbare niet-chemische methoden ondoeltreffend blijken;
2� minstens beschikt over een fytolicentie type P2 (Professioneel gebruik) conform het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen;
3� de beginselen van ge�ntegreerde gewasbescherming bedoeld in bijlage I naleeft en de voorkeur geeft aan niet-chemische alternatieve methoden;
4� geschikt materiaal gebruikt dat verwaaiing beperkt, dat goed afgesteld is en in goede staat is;
5� zich richt naar de aanbevelingen vermeld op het etiket en de verpakking van de gebruikte producten;
6� de in artikel 8, � 2 bepaalde bufferzones respecteert;
7� alle andere geschikte maatregelen treft om te vermijden dat schade wordt toegebracht aan het leefmilieu.
De Regering kan de in deze paragraaf bedoelde gebruiksvoorwaarden aanvullen.
```

### brussels-pesticides-ordinance-2013-06-20 p-e02b8e1a163ac751fedb2a9c (context)

```text
Art. 10. � 1. Voor elk gebruik van pesticiden toegestaan conform de artikelen 6, � 2 en 9, � 1 is de toegang tot het deel van de in de artikelen 6 tot en met 8 ge�dentificeerde plaatsen die door het grote publiek bezocht worden, verboden voor andere personen dan deze belast met de toepassing van de producten, en dat voor de duur van de behandeling tot het verstrijken van de heropeningstermijn zoals, desgevallend, gedefinieerd in de erkenningsakte van het product conform het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik.
� 2. Voorafgaand aan de behandeling met pesticiden, worden de te behandelen gebieden gelegen op de in de artikelen 6 tot en met 8 ge�dentificeerde en door het grote publiek bezochte plaatsen afgeschermd met een afbakening en wordt er door middel van aanplakking aan het publiek aangekondigd dat de toegang tot deze gebieden verboden is.
Die informatieve aanplakking wordt ten minste vierentwintig uur v��r het gebruik van het product opgehangen bij de ingang van de plaatsen waar de te behandelen gebieden gelegen zijn of in de nabijheid van deze gebieden. Deze aankondiging vermeldt de datum van de behandeling, het gebruikte product en de geplande duur van het toegangsverbod voor het publiek.
De aankondigingen en afbakeningen blijven aanwezig tot de termijn van het toegangsverbod voor het publiek verstreken is.
� 3. De Regering kan de modaliteiten voor de aanplakking en afbakening, bedoeld in dit artikel, bepalen.
```

## lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1

- inputSha256: `4140b41be6cf7b064551e9e69c16021a55466c03578b0781e64c200092cc5775`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1",
 "kind": "obligation",
 "title": "Producers must take measures suited to their products and services to stay informed of their risks and to be able to act on them, including withdrawal, warnings and recall; the measures include marking the producer's identity and the product or batch reference, unless omission is justified, and, where applicable, sample testing, complaint investigation, a complaints register and informing distributors of product monitoring (Code of Economic Law art. IX.8 § 2)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-dd329d209ce47abc3168075b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de fabrikant van het product of de dienstverlener, indien deze in een lidstaat gevestigd is"
  },
  {
   "id": "e2",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-dd329d209ce47abc3168075b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de werkgever die producten vervaardigt voor gebruik op de arbeidsplaats in het eigen bedrijf;"
  },
  {
   "id": "e3",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a2558c21d2d67dfdad41813b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "maatregelen die zijn afgestemd op de kenmerken van de door hen geleverde producten en diensten"
  },
  {
   "id": "e4",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a2558c21d2d67dfdad41813b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "op de hoogte te kunnen blijven van de risico's van deze producten en diensten;"
  },
  {
   "id": "e5",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a2558c21d2d67dfdad41813b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de passende acties te kunnen ondernemen om deze risico's te voorkomen, waaronder het uit de handel nemen, het aangepast en doeltreffend waarschuwen van de gebruikers en het terugroepen."
  },
  {
   "id": "e6",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a2558c21d2d67dfdad41813b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de vermelding, op het product of op de verpakking ervan, van de identiteit en de contactinformatie van de producent alsmede de referentie van het product of, in voorkomend geval, van de partij waartoe het product behoort, tenzij weglating van die vermelding gerechtvaardigd is"
  },
  {
   "id": "e7",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a2558c21d2d67dfdad41813b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het uitvoeren van steekproeven op de in de handel gebrachte producten, het onderzoek van de klachten en, in voorkomend geval, het bijhouden van een klachtenregister"
  },
  {
   "id": "e8",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a2558c21d2d67dfdad41813b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het inlichten van de distributeurs door de producent over de bewaking van de producten"
  },
  {
   "id": "e9",
   "sourceId": "economic-law-code-2013",
   "sourceSha256": "1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349",
   "passageId": "p-a30738163014614f6839f9d0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering."
  },
  {
   "id": "e10",
   "sourceId": "eu-gpsr-regulation-2023-988",
   "sourceSha256": "993e90ddf0db87eccb6230882b3fc6a0355e73be0f9df9560be5d3a0a6235243",
   "passageId": "p-3da133a76294cf5c57e173ae",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "ook in het kader van een dienstverrichting, en dat bestemd is voor consumenten of waarvan redelijkerwijs mag worden verwacht dat het door consumenten kan worden gebruikt, ook al is het niet voor hen bestemd;"
  }
 ],
 "actor": {
  "text": "Producers within Book IX: the manufacturer of the product or the service provider established in a Member State, and the employer that makes products for use at its own workplace, among the other persons of art. I.10.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Within the scope of their activities, take measures suited to the characteristics of the products and services they supply so that they can stay informed of the risks of those products and services and take appropriate action to prevent them, including withdrawal from the market, adequate and effective warnings to users and recall. The measures include marking the producer's identity and contact details and the product reference or, where relevant, its batch on the product or its packaging, unless omission is justified; and, in all cases where appropriate, sample testing of marketed products, investigating complaints, where relevant keeping a complaints register, and informing distributors of the monitoring of the products.",
  "evidenceIds": [
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8"
  ]
 },
 "conditions": [
  {
   "text": "Book IX applies only to risks not regulated by specific safety rules for the product or service (art. IX.1).",
   "evidenceIds": [
    "e9"
   ]
  },
  {
   "text": "Scope qualification, not an additional Book IX duty: GPSR Article 3(1) includes items supplied or made available even in the context of a service if intended for consumers or reasonably foreseeably usable by consumers even if not intended for them. A worker-only or professional label is not sufficient to establish exclusion. This definition alone does not determine whether this Belgian duty applies or coexists with EU duties.",
   "evidenceIds": [
    "e10"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-9aea75221d6e055c2e0c00226b8b9723 (art. IX.8 § 2). The actions can be made compulsory by the King or by the minister or the minister's delegate under arts. IX.4 and IX.5, which were not read.",
  "For products within Regulation (EU) 2023/988 (applicable from 13 December 2024), assess GPSR Articles 2 and 3(1), the applicable sector-specific requirements and operator duties. Services as such are not products, but products supplied with a service and products reasonably foreseeably used by consumers may meet Article 3(1). A professional-only label does not alone establish exclusion. How EU duties combine with this Book IX duty for the same product and whether Book IX was amended to align were not verified (the archived Code still cites Directive 2001/95/EC). Do not infer universal coexistence or automatic Book IX coverage of worker-only products.",
  "Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Art. IX.8 was inserted by the Act of 25 April 2013 (in force 12 December 2013). Current force not certified (research date 11 December 2026).",
  "For Flie: a construction company acting as service provider might keep complaint and incident records; Flie offers no product-safety register and must not present a record as fulfilling this duty.",
  "LR5 improvement 2026-12-11 (Opus): split from the compound record lk-0002198c-1858-4b39-aae4-e1b225b203d6, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.",
  "Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.",
  "Residual QA follow-up to PR #233: archived GPSR Article 3(1) supports the scope qualification; original split-parent history and Belgian obligation retained. No independent approval."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-0002198c-1858-4b39-aae4-e1b225b203d6",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6",
    "e7",
    "e8",
    "e9"
   ],
   "note": "Atomic successor of the compound original, from the same archived texts."
  }
 ]
}
```

### economic-law-code-2013 p-b20ddfa76729baac29d8b7df (context)

```text
8� hulptechnologie: onderdelen, uitrusting, diensten- of productsystemen, met inbegrip van software waarmee de functionele mogelijkheden van personen met een handicap of andere beperkingen worden verhoogd, in stand gehouden, vervangen of verbeterd, of waarmee stoornissen, beperkingen of participatiebeperkingen worden verlicht of gecompenseerd;
9� marktdeelnemer: fabrikant, gemachtigde, importeur, distributeur of dienstverlener;]1
[2 10� product: door middel van een productieproces vervaardigde stof, preparaat of goed, uitgezonderd levensmiddelen, diervoeder, levende planten en dieren, producten van menselijke oorsprong en rechtstreeks met hun toekomstige reproductie verband houdende producten van planten en dieren.]2
----------
(1)<Ingevoegd bij W 2023-11-05/06, art. 3, 141; Inwerkingtreding : 28-06-2025>
(2)<W 2026-04-20/10, art. 2, 145; Inwerkingtreding : 17-05-2026>
HOOFDSTUK 7. [1 Definities eigen aan boek IX]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 2, 004; Inwerkingtreding : 12-12-2013 par KB 2013-12-08/01, art. 2>
```

### economic-law-code-2013 p-dd329d209ce47abc3168075b (cited)

```text
Art. I.10.[1 Voor de toepassing van boek IX gelden de volgende definities :
1� " product " : elk lichamelijk goed dat ongeacht of het nieuw, tweedehands of opnieuw in goede staat gebracht is, tegen betaling of gratis, in het kader van een handelsactiviteit of in het kader van een dienst aan een gebruiker wordt geleverd of ter beschikking gesteld, evenals elk lichamelijk goed dat door een werkgever in gebruik wordt gesteld of vervaardigd om ter beschikking gesteld te worden van een werknemer voor de uitvoering van zijn werk.
Worden eveneens beoogd de installaties, met andere woorden de gezamenlijke constructie van producten, zodanig opgesteld dat zij in samenhang functioneren. Worden echter niet beoogd de tweedehands producten die als antiek worden geleverd of de producten die voor gebruik moeten worden gerepareerd of opnieuw in goede staat moeten worden gebracht, op voorwaarde dat de leverancier de persoon aan wie hij het product levert hiervan duidelijk op de hoogte stelt;
2� " veilig product " : een product dat bij normale of redelijkerwijs te verwachten gebruiksomstandigheden, ook wat gebruiksduur en eventuele indienststelling, installatie en onderhoudseisen betreft, geen enkel risico oplevert, dan wel slechts beperkte risico's die verenigbaar zijn met het gebruik van het product en vanuit het oogpunt van een hoog beschermingsniveau voor de gezondheid en de veiligheid van personen, aanvaardbaar worden geacht. De mogelijkheid een hoger veiligheidsniveau te bereiken of andere producten met een kleiner risico aan te schaffen, volstaat niet om een product als " gevaarlijk " te beschouwen. Tijdens de evaluatie wordt wel rekening gehouden met :
a)de kenmerken van het product, met name de samenstelling, de verpakking, de voorschriften voor assemblage en, in voorkomend geval, voor installatie en onderhoud;
b) het effect ervan op andere producten, ingeval redelijkerwijs kan worden verwacht dat het product in combinatie met die andere producten zal worden gebruikt;
c) de aanbiedingsvorm van het product, de etikettering, eventuele waarschuwingen en aanwijzingen voor het gebruik en de verwijdering ervan, alsmede iedere andere aanwijzing of informatie over het product;
d) de categorie�n gebruikers die bij het gebruik van het product een groot risico lopen, in het bijzonder kinderen en ouderen;
3� " gevaarlijk product " : een product dat niet beantwoordt aan de definitie van " veilig product ";
4� " product bestemd voor consumenten " : elk product dat voor een consument bestemd is of waarvan redelijk te verwachten is dat het door consumenten zal gebruikt worden, ook als het niet specifiek voor hun bedoeld is. De enige uitzondering hierop zijn de voor de professionele doeleinden bestemde producten waarvan de etikettering dat professioneel gebruik aangeeft en die normaal niet in de distributie ter beschikking zijn van de consumenten;
5� " dienst " : elke terbeschikkingstelling van een product aan [2 gebruikers]2 en elk gebruik door een dienstverlener van een product dat risico's inhoudt voor een [2 gebruiker]2, voor zover het een product betreft dat rechtstreeks verband houdt met de dienstverlening;
6� " veilige dienst " : een dienst waarbij enkel veilige producten aan worden geboden en waarbij de dienstverlening geen risico's inhoudt voor de gebruiker dan wel beperkte risico's die verenigbaar zijn met de dienstverlening en vanuit het oogpunt van een hoog beschermingsniveau voor de gezondheid en de veiligheid aanvaardbaar worden geacht;
7� " gevaarlijke dienst " : een dienst die niet beantwoordt aan de definitie van " veilige dienst " ;
8� " producent " :
a) de fabrikant van het product of de dienstverlener, indien deze in een lidstaat gevestigd is, en eenieder die zich als fabrikant aandient door op het product zijn naam, merk of ander kenteken aan te brengen, of degene die het product opnieuw in goede staat brengt en een ieder die zich als dienstverlener aandient;
b) de vertegenwoordiger van de fabrikant of van de dienstverlener, indien deze niet in een lidstaat gevestigd zijn, of, indien er geen in een lidstaat gevestigde vertegenwoordiger is, de importeur van het product of de distributeur van de dienst;
c) de andere personen die beroepshalve betrokken zijn bij de verhandelingsketen of de dienstverlening, voor zover hun activiteiten van invloed kunnen zijn op de veiligheidskenmerken van de producten die op de markt worden gebracht;
d) de werkgever die producten vervaardigt voor gebruik op de arbeidsplaats in het eigen bedrijf;
9� " distributeur " : de persoon die beroepshalve betrokken is bij de verhandelingsketen of de dienstverlening en wiens activiteit geen invloed heeft op de veiligheidskenmerken van de producten;
10� " werknemer " : de werknemer zoals bepaald in artikel 2, � 1, 1�, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
```

### economic-law-code-2013 p-ba3fe9634502f75f91ab8344 (context)

```text
11� " werkgever " : de werkgever zoals bepaald in artikel 2, � 1, 2�, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
12� " gebruiker " : naar gelang het geval de consument, de werkgever of de werknemer;
13� " tussenkomend organisme " :
a) elk organisme dat in het kader van boek IX of zijn uitvoeringsbesluiten optreedt bij het opstellen van een risicoanalyse, het bepalen van preventiemaatregelen, het uitvoeren van opstellingsinspecties, het uitvoeren van onderhoudsinspecties, het opstellen van inspectie- of onderhoudsschema's, het uitvoeren van periodieke controles of het uitvoeren van periodiek nazicht;
b) elk organisme dat in het kader van boek IX of zijn uitvoeringsbesluiten wordt aangesteld als aangemelde of erkende instantie bij het uitvoeren van conformiteitsbeoordelingsprocedures;
c) elk organisme dat in het kader van boek IX of zijn uitvoeringsbesluiten optreedt om op een andere wijze de veiligheid van een product of dienst te controleren;
14� " risico " : de kans dat er schade ontstaat door het gebruik of de aanwezigheid van een gevaarlijk product. De risicofactoren zijn de omgevingsfactoren en de individugebonden factoren die de kans op het ontstaan of de ernst van de schade be�nvloeden;
15� " ernstig risico " : een risico dat snel ingrijpen van de overheid vereist, met inbegrip van risico's waarvan de gevolgen zich niet onmiddellijk voordoen;
16� " de minister " : de minister tot wiens bevoegdheden de bescherming van de veiligheid van de consumenten behoort;
17� " terugroepen " : alle maatregelen om een gevaarlijk product dat een producent of distributeur al aan de gebruiker heeft geleverd of beschikbaar gesteld, terug te nemen;
18� " uit de handel nemen " : alle maatregelen om uitstalling of distributie en aanbieding van een gevaarlijk product, en de aanbieding van een gevaarlijke dienst, te verhinderen;
19� " geharmoniseerde norm " : een niet-bindende nationale norm van een lidstaat, die een omzetting is van een Europese norm die het voorwerp heeft uitgemaakt van een mandaat van de Europese Commissie aan een Europese normalisatie-instelling en waarvan de referentie in het Publicatieblad van de Europese Unie is gepubliceerd. De referenties van de Belgische normen die voldoen aan deze bepaling worden bekendgemaakt in het Belgisch Staatsblad;
20� " lidstaat " : lidstaat van de Europese Unie, Turkije of een lidstaat van de Europese Vrijhandelsassociatie die partij is bij de overeenkomst betreffende de Europese Economische Ruimte.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 2, 004; Inwerkingtreding : 12-12-2013 par KB 2013-12-08/01, art. 2>
(2)<W 2016-06-29/01, art. 5, 036; Inwerkingtreding : 16-07-2016>
HOOFDSTUK 8. [1 - Definities eigen aan boek X.]1
----------
(1)<Ingevoegd bij W 2014-04-02/21, art. 2, 014; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-079af55e27f611c7eedc1011 (context)

```text
Art. IX.7.[1 De minister of zijn gemachtigde kan :
1� aan de producenten een waarschuwing richten en hun vragen de producten en diensten die zij aan de gebruiker aanbieden, in overeenstemming te brengen met artikel IX.2 of met de besluiten genomen ter uitvoering van artikel IX.4, �� 1 tot 3, of artikel IX.5, �� 1 en 2;
2� de betrokken producenten gelasten de producten of diensten die zij [2 aan de gebruiker]2 aanbieden, binnen een bepaalde termijn en op hun kosten, te onderwerpen aan de ontleding of aan de controle door een onafhankelijk laboratorium indien er, voor een reeds op de markt zijnde product of dienst, voldoende aanwijzingen bestaan dat ze gevaarlijk zijn of indien de kenmerken van een nieuw product of een nieuwe dienst deze voorzorgsmaatregel rechtvaardigen.
De Koning bepaalt bij besluit de voorwaarden voor de terugbetaling, in voorkomend geval, van de kosten die de producenten voor deze ontleding of deze controle hebben gemaakt.
Zolang een product of een dienst niet werd onderworpen aan de met toepassing van dit artikel voorgeschreven ontleding of controle, wordt het geacht niet te beantwoorden aan de vereisten van artikel IX.2, tenzij het bewijs van het tegendeel geleverd wordt.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
(2)<W 2015-10-26/06, art. 45, 028; Inwerkingtreding : 09-11-2015>
```

### economic-law-code-2013 p-a2558c21d2d67dfdad41813b (cited)

```text
Art. IX.8. [1 � 1. De producenten verstrekken binnen het bestek van hun activiteiten de gebruiker de informatie die hem in staat stelt zich een oordeel te vormen over de aan een product inherente risico's gedurende de normale of redelijkerwijs te verwachten gebruiksduur, indien deze risico's zonder passende waarschuwing niet onmiddellijk herkenbaar zijn, en zich tegen deze risico's te beschermen.
Een dergelijke waarschuwing ontslaat de betrokkenen evenwel niet van de verplichting de andere bij dit boek gestelde eisen na te komen.
� 2. De producenten nemen binnen het bestek van hun activiteiten, maatregelen die zijn afgestemd op de kenmerken van de door hen geleverde producten en diensten om :
1� op de hoogte te kunnen blijven van de risico's van deze producten en diensten;
2� de passende acties te kunnen ondernemen om deze risico's te voorkomen, waaronder het uit de handel nemen, het aangepast en doeltreffend waarschuwen van de gebruikers en het terugroepen. Deze acties kunnen door de Koning, respectievelijk de minister of zijn gemachtigde in toepassing van de artikelen IX.4 en IX.5 verplicht worden.
Tot deze maatregelen behoren onder andere :
1� de vermelding, op het product of op de verpakking ervan, van de identiteit en de contactinformatie van de producent alsmede de referentie van het product of, in voorkomend geval, van de partij waartoe het product behoort, tenzij weglating van die vermelding gerechtvaardigd is;
2� in alle gevallen waarin dat toepasselijk is, het uitvoeren van steekproeven op de in de handel gebrachte producten, het onderzoek van de klachten en, in voorkomend geval, het bijhouden van een klachtenregister en het inlichten van de distributeurs door de producent over de bewaking van de producten.
� 3. De distributeurs dragen bij tot de naleving van de toepasselijke veiligheidseisen, met name door geen producten te leveren waarvan zij weten, of op grond van de hun ter beschikking staande gegevens beroepshalve hadden moeten concluderen, dat deze niet aan die eisen voldoen. Bovendien nemen zij binnen het bestek van hun activiteiten deel aan de bewaking van de veiligheid van de op de markt gebrachte producten, vooral door informatie over de risico's van de producten door te geven, de nodige documentatie bij te houden en te verstrekken om de oorsprong van producten op te sporen en medewerking te verlenen aan de door de producenten en de bevoegde autoriteiten genomen maatregelen om de risico's te vermijden.
� 4. De producenten en distributeurs stellen het Centraal Meldpunt voor producten onmiddellijk in kennis wanneer zij weten, of op grond van de hun ter beschikking staande gegevens beroepshalve behoren te weten, dat een product of dienst, door hen op de markt gebracht, voor de gebruiker risico's met zich brengt die onverenigbaar zijn met de algemene veiligheidsverplichting of niet in overeenstemming is met een besluit genomen ter uitvoering van artikel IX.4, �� 1 en 3, of artikel IX.5, �� 1 en 2. Zij verstrekken ten minste volgende informatie :
1� gegevens aan de hand waarvan het product of de bewuste partij producten exact kan worden ge�dentificeerd;
2� een volledige beschrijving van het aan de betrokken producten verbonden risico;
3� alle beschikbare informatie aan de hand waarvan het product kan worden getraceerd;
4� een beschrijving van de ondernomen stappen om risico's voor de gebruikers te voorkomen.
De Koning kan de inhoud en de vorm van het aangifteformulier vaststellen.
� 5. De producenten en distributeurs verlenen de bevoegde autoriteiten desgevraagd, en binnen het bestek van hun activiteiten, samenwerking bij de acties die ondernomen zijn om de risico's, verbonden aan producten die zij leveren of geleverd hebben, te vermijden.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-6a477824d9305f5fd7385fb1 (context)

```text
Art. IX.9. [1 Voor de producten bestemd voor consumenten zijn de etikettering en de informatie die dwingend voorgeschreven zijn bij dit boek en bij zijn uitvoeringsbesluiten, de gebruiksaanwijzingen en de garantiebewijzen minstens gesteld in een voor de gemiddelde consument begrijpelijke taal, gelet op het taalgebied waar de producten of diensten op de markt worden gebracht. Ten aanzien van de andere producten geldt dezelfde verplichting behalve indien de besluiten die ter uitvoering van de artikelen IX.4 en IX.5 genomen worden, in afwijkende voorwaarden voorzien.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-19a2c80065603be6ebfb10e5 (context)

```text
Art. VIII.66. [1 Uiterlijk tegen 28 juni 2030, en vervolgens om de vijf jaar, bereiden de ministers bevoegd voor Economie en Maatschappelijke Integratie, na consultatie van de betrokken belangengroepen en na evaluatie van de realiteit op het terrein, een verslag voor ter attentie van de Kamer van volksvertegenwoordigers. In dit verslag wordt de toepassing van de toegankelijkheidsvoorschriften in de praktijk beschreven en wordt aangeduid of het toepassingsgebied zou kunnen uitgebreid worden tot andere diensten.]1
----------
(1)<Ingevoegd bij W 2023-11-05/06, art. 22, 141; Inwerkingtreding : 28-06-2025>
Bijlagen. [1 Bijlagen 1-4 boek VIII]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 28-11-2023, p. 110587)
----------
(1)<Ingevoegd bij W 2023-11-05/06, art. 23, 141; Inwerkingtreding : 28-06-2025>
Boek IX. [1 Veiligheid van producten en diensten]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
HOOFDSTUK 1. - [1 Algemene veiligheidsverplichting]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-a30738163014614f6839f9d0 (cited)

```text
Art. IX.1. [1 Dit boek beoogt voornamelijk de bescherming van de veiligheid van de gebruiker en de omzetting van de Richtlijn 2001/95/EG van 3 december 2001 van het Europees Parlement en de Raad inzake de algemene productveiligheid.
Ten aanzien van producten en diensten waarvoor specifieke reglementering inzake veiligheid geldt, is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-badc45cbcb7b8c73777959cb (context)

```text
Art. IX.2. [1 De producenten zijn gehouden uitsluitend veilige producten op de markt te brengen en veilige diensten aan te bieden.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### eu-gpsr-regulation-2023-988 p-2d077e3cb43427a1da88fd13 (context)

```text
f)
gewasbeschermingsmiddelen;
g)
uitrusting waarmee consumenten zich voortbewegen of reizen indien die uitrusting rechtstreeks door een dienstverlener wordt bediend in de context van de verlening van een vervoersdienst aan consumenten en die niet door de consumenten zelf wordt bediend;
h)
de in artikel 2, lid 3, punt d), van Verordening (EU) 2018/1139 bedoelde luchtvaartuigen;
i)
antiquiteiten.
3. Deze verordening is van toepassing op producten die in de handel worden gebracht of op de markt worden aangeboden, ongeacht of zij nieuw, tweedehands, gerepareerd of gereviseerd zijn. De verordening is niet van toepassing op producten die vóór gebruik gerepareerd moeten worden of gereviseerd moeten worden, indien deze producten duidelijk als zodanig gemarkeerd in de handel worden gebracht of op de markt worden aangeboden.
4. Deze verordening doet geen afbreuk aan de Unierechtelijke voorschriften inzake consumentenbescherming.
5. Deze verordening wordt uitgevoerd met inachtneming van het voorzorgsbeginsel.
```

### eu-gpsr-regulation-2023-988 p-3da133a76294cf5c57e173ae (cited)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“product”: een item dat, ongeacht of het met andere artikelen verbonden is, tegen betaling of gratis wordt geleverd of beschikbaar gesteld, ook in het kader van een dienstverrichting, en dat bestemd is voor consumenten of waarvan redelijkerwijs mag worden verwacht dat het door consumenten kan worden gebruikt, ook al is het niet voor hen bestemd;
2)
“veilig product”: een product dat bij normale of redelijkerwijs voorzienbare gebruiksomstandigheden, waaronder de daadwerkelijke gebruiksduur, geen enkel risico oplevert dan wel slechts minimale risico’s die verenigbaar zijn met het gebruik van het product en die worden geacht aanvaardbaar en in overeenstemming te zijn met een hoog beschermingsniveau voor de gezondheid en de veiligheid van consumenten;
3)
“gevaarlijk product”: een product dat geen “veilig product” is;
4)
“risico”: de combinatie van de waarschijnlijkheid dat zich een gevaar voordoet dat schade veroorzaakt en de ernst van die schade;
5)
“ernstig risico”: een risico waarvoor, op basis van een risicobeoordeling en rekening houdend met het normale en voorzienbare gebruik van het product, een snel ingrijpen van de markttoezichtautoriteiten noodzakelijk wordt geacht, met inbegrip van gevallen waarin de gevolgen van het risico zich niet onmiddellijk voordoen;
6)
“op de markt aanbieden”: het in het kader van een handelsactiviteit al dan niet tegen betaling verstrekken van een product met het oog op distributie, consumptie of gebruik op de markt van de Unie;
7)
“in de handel brengen”: een product voor het eerst in de Unie op de markt aanbieden;
8)
“fabrikant”: een natuurlijke persoon of rechtspersoon die een product vervaardigt of laat ontwerpen of vervaardigen en het onder de naam of het handelsmerk van die persoon verhandelt;
9)
```

### eu-gpsr-regulation-2023-988 p-c816bb0317cddeb29dab9c1a (context)

```text
“gemachtigde”: een in de Unie gevestigde natuurlijke persoon of rechtspersoon die schriftelijk door een fabrikant is gemachtigd om namens die fabrikant nader omschreven taken te vervullen in verband met de verplichtingen van de fabrikant uit hoofde van deze verordening;
10)
“importeur”: een in de Unie gevestigde natuurlijke persoon of rechtspersoon die een product uit een derde land in de Unie in de handel brengt;
11)
“distributeur”: een andere natuurlijke persoon of rechtspersoon in de toeleveringsketen dan de fabrikant of de importeur, die een product op de markt aanbiedt;
12)
“fulfilmentdienstverlener”: een natuurlijke persoon of rechtspersoon die in het kader van een handelsactiviteit ten minste twee van de volgende diensten aanbiedt: opslag, verpakking, adressering en verzending zonder eigenaar te zijn van de betrokken producten, met uitzondering van postdiensten zoals gedefinieerd in artikel 2, punt 1, van Richtlijn 97/67/EG van het Europees Parlement en de Raad (27), pakketbezorgdiensten zoals gedefinieerd in artikel 2, punt 2, van Verordening (EU) 2018/644 van het Europees Parlement en de Raad (28) en andere postdiensten of vrachtvervoersdiensten;
13)
“marktdeelnemer”: de fabrikant, de gemachtigde, de importeur, de distributeur, de fulfilmentdienstverlener of een andere natuurlijke persoon of rechtspersoon voor wie verplichtingen gelden ten aanzien van de vervaardiging van producten of het op de markt aanbieden ervan overeenkomstig deze verordening;
14)
“aanbieder van een onlinemarktplaats”: een aanbieder van een intermediaire dienst die gebruikmaakt van een online-interface die consumenten de mogelijkheid biedt om overeenkomsten op afstand te sluiten met handelaren voor de verkoop van producten;
15)
“online-interface”: software, waaronder een website, een deel van een website of een applicatie, met inbegrip van mobiele applicaties;
16)
“overeenkomst op afstand”: een overeenkomst zoals gedefinieerd in artikel 2, punt 7), van Richtlijn 2011/83/EU;
17)
“consument”: een natuurlijke persoon die handelt voor doeleinden die geen verband houden met de handels-, bedrijfs-, ambachts- of beroepsactiviteit van die persoon;
18)
“handelaar”: iedere natuurlijke persoon of rechtspersoon, ongeacht of deze privaat of publiek is, die handelt voor doeleinden die verband houden met de handels-, bedrijfs-, ambachts- of beroepsactiviteit van die natuurlijke persoon of rechtspersoon, ook via een persoon die namens die natuurlijke persoon of rechtspersoon of voor rekening van die natuurlijke persoon of rechtspersoon optreedt;
19)
```

## lk-d6c72927-5930-4b4f-b2dc-adca9f1383ef

- inputSha256: `ea5af8d9244704e4741989415f97b8e3ce9029025edf4b9a4f1a31369732f88c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-d6c72927-5930-4b4f-b2dc-adca9f1383ef",
 "kind": "obligation",
 "title": "Airborne asbestos at the workplace is measured by NBN ISO 14966:2021 or another alternative method giving equivalent or more precise results, with normal sampling of at least 4 hours (shorter when work duration requires it and increased flow is used) and a quantification limit of 1,000 fibres/m3; until 20 December 2027 the optical method NBN T96-102 may still be used (for art. VI.3-19 also any method giving equivalent results); the FPS reads this as electron microscopy only from 21 December 2027 (Codex arts. VI.3-19 and VI.3-25, replaced or amended by royal decree of 19 December 2025 arts. 14, 16, 61 and 62)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2",
  "REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "asbestos-codex-amendment-royal-decree-2025-12-19",
   "sourceSha256": "16469ed4c72dbd3d99f6ce59b566ecd591094608830937a43bcf49bb072c30d2",
   "passageId": "p-1d6e007c77b9d4ce3a49fc49",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De meting van het asbestgehalte in de lucht op de arbeidsplaats wordt verricht volgens de norm NBN ISO 14966:2021 of een andere alternatieve methode die gelijkwaardige of nauwkeurigere resultaten oplevert."
  },
  {
   "id": "e2",
   "sourceId": "asbestos-codex-amendment-royal-decree-2025-12-19",
   "sourceSha256": "16469ed4c72dbd3d99f6ce59b566ecd591094608830937a43bcf49bb072c30d2",
   "passageId": "p-1d6e007c77b9d4ce3a49fc49",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De monsternemingsduur bedraagt minstens 4 uur en is eveneens voldoende om een bepaalbaarheidsgrens van 1000 vezels/m3 te garanderen."
  },
  {
   "id": "e3",
   "sourceId": "asbestos-codex-amendment-royal-decree-2025-12-19",
   "sourceSha256": "16469ed4c72dbd3d99f6ce59b566ecd591094608830937a43bcf49bb072c30d2",
   "passageId": "p-1d6e007c77b9d4ce3a49fc49",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "is een kortere monsternemingsduur toegestaan, op voorwaarde dat een verhoogd monsternemingsdebiet wordt gebruikt."
  },
  {
   "id": "e4",
   "sourceId": "asbestos-codex-amendment-royal-decree-2025-12-19",
   "sourceSha256": "16469ed4c72dbd3d99f6ce59b566ecd591094608830937a43bcf49bb072c30d2",
   "passageId": "p-1d6e007c77b9d4ce3a49fc49",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "tot en met 20 december 2027 worden verricht volgens de norm NBN T96-102"
  },
  {
   "id": "e5",
   "sourceId": "asbestos-codex-amendment-royal-decree-2025-12-19",
   "sourceSha256": "16469ed4c72dbd3d99f6ce59b566ecd591094608830937a43bcf49bb072c30d2",
   "passageId": "p-521d555cba5c97866f08f22b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wordt het vierde lid opgeheven met ingang van 21 december 2027."
  },
  {
   "id": "e6",
   "sourceId": "asbestos-codex-amendment-royal-decree-2025-12-19",
   "sourceSha256": "16469ed4c72dbd3d99f6ce59b566ecd591094608830937a43bcf49bb072c30d2",
   "passageId": "p-c033d484843fbeb0de0a350c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mag de meting tot en met 20 december 2027 worden verricht volgens de norm NBN T96-102."
  },
  {
   "id": "e7",
   "sourceId": "fps-asbestos-amendment-guidance",
   "sourceSha256": "9fa6f3a2b35e0314ac9dfa878d762756a6b822575baaa2e83c6aa280a569342a",
   "passageId": "p-709125ebd270c58bde7f4280",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Vanaf 21 december 2027 worden metingen uitsluitend uitgevoerd aan de hand van elektronenmicroscopie, een meer performante techniek dan de momenteel gebruikte lichtmicroscopie."
  },
  {
   "id": "e8",
   "sourceId": "asbestos-codex-amendment-royal-decree-2025-12-19",
   "sourceSha256": "16469ed4c72dbd3d99f6ce59b566ecd591094608830937a43bcf49bb072c30d2",
   "passageId": "p-c033d484843fbeb0de0a350c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "7.2 van de norm NBN ISO 14966:2021"
  },
  {
   "id": "e9",
   "sourceId": "asbestos-codex-amendment-royal-decree-2025-12-19",
   "sourceSha256": "16469ed4c72dbd3d99f6ce59b566ecd591094608830937a43bcf49bb072c30d2",
   "passageId": "p-045c78685d1a0fd3205db4b9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit besluit treedt in werking op 22 december 2025."
  },
  {
   "id": "e10",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-2e65a4932c593fd34a3007b8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De metingen worden uitgevoerd door laboratoria die, in toepassing van de bepalingen van boek II, titel 6, erkend zijn voor de bepaling van de asbestvezelconcentratie in de lucht overeenkomstig de in artikel VI.3-19 vermelde methode."
  },
  {
   "id": "e11",
   "sourceId": "asbestos-codex-amendment-royal-decree-2025-12-19",
   "sourceSha256": "16469ed4c72dbd3d99f6ce59b566ecd591094608830937a43bcf49bb072c30d2",
   "passageId": "p-2ff7f308878bf1748fbdc56b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Deze laboratoria zijn tevens voor de methode bedoeld in het eerste lid, geaccrediteerd overeenkomstig de norm NBN EN ISO/IEC 17025, en dit uiterlijk op 20 december 2029."
  },
  {
   "id": "e12",
   "sourceId": "asbestos-codex-amendment-royal-decree-2025-12-19",
   "sourceSha256": "16469ed4c72dbd3d99f6ce59b566ecd591094608830937a43bcf49bb072c30d2",
   "passageId": "p-44e17037c1a653c7cacf7409",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "worden de woorden \", en dit uiterlijk op 20 december 2029\" opgeheven met ingang van 21 december 2029."
  }
 ],
 "actor": {
  "text": "Employer having airborne asbestos measured at the workplace, through the laboratory referred to in art. VI.3-18.",
  "evidenceIds": [
   "e1",
   "e10"
  ]
 },
 "action": {
  "text": "Has the measurement performed according to NBN ISO 14966:2021 or an alternative method with equivalent or more precise results, with a normal sampling time of at least 4 hours sufficient for a quantification limit of 1,000 fibres/m3, subject to the shorter-work exception in art. VI.3-19.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "The measurements are carried out by laboratories recognised under book II, title 6 of the Codex for this method; these laboratories must also be accredited under NBN EN ISO/IEC 17025 for it by 20 December 2029 at the latest (art. VI.3-18); from 21 December 2029 the words setting that date are repealed (art. 60 of the decree), leaving the accreditation requirement itself.",
   "evidenceIds": [
    "e10",
    "e11",
    "e12"
   ]
  },
  {
   "text": "The sampling duration of individual samples under art. VI.3-25 now refers to point 7.2 of NBN ISO 14966:2021.",
   "evidenceIds": [
    "e8"
   ]
  },
  {
   "text": "FPS guidance, not law: the FPS news item says that from 21 December 2027 measurements are carried out exclusively by electron microscopy. The binding rule after 20 December 2027 is art. VI.3-19, first paragraph: NBN ISO 14966:2021 or another alternative method giving equivalent or more precise results.",
   "evidenceIds": [
    "e1",
    "e7"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "A shorter sampling time is allowed when the work is too short for 4 hours, provided an increased sampling flow rate is used.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [
  {
   "text": "Until 20 December 2027 measurements may still follow NBN T96-102 (membrane filter, phase-contrast optical microscopy): for art. VI.3-19 also any other method giving equivalent results, for the individual samples of art. VI.3-25 only NBN T96-102 (with the sampling duration of its point 4.4); the transitional paragraphs are repealed from 21 December 2027. The decree is in force from 22 December 2025.",
   "evidenceIds": [
    "e4",
    "e5",
    "e6",
    "e9"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Normal sampling duration at least 4 hours; quantification limit 1,000 fibres/m3. Shorter duration is permitted when work is too short and sampling flow is increased.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  },
  {
   "text": "Optical measurement transition ends after 20 December 2027; accreditation deadline 20 December 2029, with repeal of the deadline wording on 21 December 2029.",
   "evidenceIds": [
    "e4",
    "e5",
    "e6",
    "e11",
    "e12"
   ]
  }
 ],
 "limitations": [
  "Source: royal decree of 19 December 2025 amending the Codex on well-being at work with regard to asbestos (asbestos-codex-amendment-royal-decree-2025-12-19), archived Justel text of the amending decree. Its art. 64 sets entry into force on 22 December 2025; the FPS guidance states it was published in the Belgian Official Gazette on 30 December 2025. The Justel consolidated Codex is also archived (wellbeing-at-work-code-2017) and shows book VI, titles 3 and 4, and annexes VI.3-4 and VI.4-2 as amended by this decree; annex VI.3-2 is not reproduced there (image not included). Unamended surrounding provisions not named in this proposition were not read. Later amendments were not verified.",
  "The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.",
  "Also cites the FPS Employment news item of 30 December 2025 (fps-asbestos-amendment-guidance), guidance, not law.",
  "Art. VI.3-18, first paragraph, is quoted from the archived consolidated Codex (wellbeing-at-work-code-2017); the laboratory recognition rules of book II, title 6, and the standards themselves were not read.",
  "Relevance for Flie: low; measurement reports are documents the company may attach to a site, not data Flie computes.",
  "Flie does not plan or supervise asbestos removal; the relevance is records the company may keep in Flie (site, people present, training, notifications). Asbestos removal needs a recognised or listed company and a specialist prevention set-up that Flie does not replace.",
  "LR5 improvement 2026-12-11: the FPS statement on 'only electron microscopy' from 21 December 2027 is now marked as guidance, next to the binding art. VI.3-19 rule (NBN ISO 14966:2021 or an equivalent or more precise alternative), in the title and condition; the timing limits 'or an equivalent method' to art. VI.3-19, since the new art. VI.3-25 paragraph names only NBN T96-102; art. 60 of the decree (repeal of the 2029 deadline words from 21 December 2029, e12) noted (trial follow-ups from run-trial-opus-size-h2 and run-trial-sonnet-lean-8f70). The optional ATOMICITY split of the laboratory accreditation was not made.",
  "Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.",
  "External improvement 2026-12-11: the title and action now explicitly qualify the four-hour default by the short-work exception. The two transition dates remain separate from any application rule. Laboratory accreditation is a separate actor/trigger; consider extracting or linking an existing proposition before factory promotion."
 ],
 "applicability": {
  "status": "PARTIAL",
  "jurisdiction": "BE",
  "actors": [
   "Employer",
   "Recognised laboratory"
  ],
  "activities": [
   "Airborne asbestos measurement"
  ],
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e6",
   "e10",
   "e11"
  ],
  "limits": "No independent verification of laboratory-recognition rules, technical standards or later amendments; specialist measurements are not decided by Flie."
 },
 "coverage": {
  "dependencies": {
   "status": "PARTIAL",
   "justification": "The recognition requirements and referenced technical standards were not read in full."
  }
 }
}
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-2ff7f308878bf1748fbdc56b (context)

```text
Art. 13. In artikel VI.3-18 van dezelfde codex wordt het tweede lid vervangen als volgt:
"Deze laboratoria zijn tevens voor de methode bedoeld in het eerste lid, geaccrediteerd overeenkomstig de norm NBN EN ISO/IEC 17025, en dit uiterlijk op 20 december 2029.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-1d6e007c77b9d4ce3a49fc49 (cited)

```text
Art. 14. Artikel VI.3-19 van dezelfde codex wordt vervangen als volgt:
"Art. VI.3-19.- De meting van het asbestgehalte in de lucht op de arbeidsplaats wordt verricht volgens de norm NBN ISO 14966:2021 of een andere alternatieve methode die gelijkwaardige of nauwkeurigere resultaten oplevert.
De gebruikte debieten en de monsternemingsduur zijn afhankelijk van monsternemingsstrategie. De monsternemingsduur bedraagt minstens 4 uur en is eveneens voldoende om een bepaalbaarheidsgrens van 1000 vezels/m3 te garanderen.
Wanneer een monsternemingsduur van 4 uur niet mogelijk is wegens de beperkte duur van de werkzaamheden is een kortere monsternemingsduur toegestaan, op voorwaarde dat een verhoogd monsternemingsdebiet wordt gebruikt.
In afwijking van het eerste lid mag de meting van het asbestgehalte in de lucht op de arbeidsplaats tot en met 20 december 2027 worden verricht volgens de norm NBN T96-102* "Werkplaatsatmosferen - Bepaling van de asbestvezelconcentratie - Membraanfiltermethode met optische fasecontrastmicroscopie" of elke andere methode die gelijkwaardige resultaten oplevert.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-e88be04237c25be99914dc4b (context)

```text
Art. 15. In artikel VI.3-20, tweede lid, van dezelfde codex wordt het woord "ploeg" vervangen door het woord "ploegdienst".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-44e17037c1a653c7cacf7409 (context)

```text
Art. 60. In artikel VI.3-18, tweede lid van dezelfde codex, vervangen door dit besluit, worden de woorden ", en dit uiterlijk op 20 december 2029" opgeheven met ingang van 21 december 2029.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-521d555cba5c97866f08f22b (cited)

```text
Art. 61. In artikel VI.3-19 van dezelfde codex, vervangen door dit besluit, wordt het vierde lid opgeheven met ingang van 21 december 2027.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-76091c9e4c311b278c5bd5b0 (context)

```text
Art. 62. In artikel VI.3-25 van dezelfde codex, wordt het vierde lid, ingevoegd bij dit besluit, opgeheven met ingang van 21 december 2027.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-c033d484843fbeb0de0a350c (cited)

```text
Art. 16. In artikel VI.3-25 van dezelfde codex worden de volgende wijzigingen aangebracht:
1� in het tweede lid worden de woorden "4.4 van de norm NBN T96-102" vervangen door de woorden "7.2 van de norm NBN ISO 14966:2021";
2� het artikel wordt aangevuld met een lid, luidende:
"In afwijking van het tweede lid, mag de meting tot en met 20 december 2027 worden verricht volgens de norm NBN T96-102. In dat geval wordt de duur van de afzonderlijke monsternemingen eveneens bepaald door rekening te houden met de optimale filterbelasting, vermeld onder punt 4.4 van deze norm.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-9a723a8595af7de13e4cb034 (context)

```text
Art. 17. Artikel VI.3-27 van dezelfde codex wordt vervangen als volgt:
"Art. VI.3-27.- � 1. De werkgever die werkzaamheden uitvoert waarbij werknemers worden blootgesteld aan asbest, doet voor de aanvang van deze werkzaamheden een melding aan de plaatselijke directie TWW en aan zijn preventieadviseur-arbeidsarts.
Telkens wanneer een verandering in de arbeidsomstandigheden kan leiden tot een aanzienlijke toename van de blootstelling aan asbest, wordt een nieuwe melding gedaan.
� 2. Voor werken omschreven in hoofdstuk X, wordt, onder voorbehoud van de bepalingen van artikel 45 van het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, deze melding uiterlijk vijftien kalenderdagen voor de geplande aanvang van de werkzaamheden gedaan.
Wanneer de aanvangsdatum en/of de duur van de werkzaamheden wegens onvoorziene omstandigheden veranderen na de initi�le melding, wordt deze wijziging zo snel mogelijk aan de plaatselijke directie TWW gemeld en gemotiveerd.
In geval van hoogdringende werken kan in afwijking van het eerste lid een spoedmelding aan de plaatselijke directie TWW gedaan worden. Er is een schriftelijk akkoord van deze directie nodig om de werken met spoed uit te voeren.
� 3. Voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten volstaat een jaarlijkse melding. In deze gevallen houdt de werkgever een detailoverzicht bij dat ter beschikking wordt gehouden van de met het toezicht belaste ambtenaar.
� 4. Voor de meldingen bedoeld in � 1, � 2, eerste lid en � 3 wordt het formulier gebruikt dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.".
```

### fps-asbestos-amendment-guidance p-709125ebd270c58bde7f4280 (cited)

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

### fps-asbestos-amendment-guidance p-9bc77f7408d24f10ad4a7288 (context)

```text
De regelgevende teksten inzake asbest en de toelichting hierover op de website zullen zo snel mogelijk worden aangepast.
Om de implementering van deze regelgeving te faciliteren, heeft de Europese Commissie nieuwe richtsnoeren gepubliceerd. De tekst van de richtsnoeren kan geraadpleegd worden via de volgende link: Guidelines for managing asbestos related health and safety risks at work .
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-0cc1987e56eea22086438cbd (context)

```text
Art. 63. In de bijlage VI.3-4 van dezelfde codex, vervangen bij dit besluit, wordt de zin "Voor metingen uitgevoerd volgens de norm NBN T96-102 bedraagt de minimum monsternemingsduur vier uur en het minimaal aangezogen volume 0,48 kubieke meter." telkens opgeheven met ingang van 21 december 2027.
HOOFDSTUK VI. - Inwerkingtreding
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-045c78685d1a0fd3205db4b9 (cited)

```text
Art. 64. Dit besluit treedt in werking op 22 december 2025.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-1c0597f8381199cfb901d061 (context)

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

### wellbeing-at-work-code-2017 p-4e4f01eb526b1ad531c43eb0 (context)

```text
Art. VI.3-17.Afhankelijk van de resultaten van de risicoanalyse laat de werkgever, om de naleving van de grenswaarde te waarborgen, de concentratie aan asbestvezels in de lucht op de arbeidsplaats meten.
[1 Deze metingen worden vooraf gepland en regelmatig uitgevoerd tijdens elke specifieke operationele fase.]1
----------
(1)<KB 2025-12-19/29, art. 12, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-2e65a4932c593fd34a3007b8 (cited)

```text
Art. VI.3-18.De metingen worden uitgevoerd door laboratoria die, in toepassing van de bepalingen van boek II, titel 6, erkend zijn voor de bepaling van de asbestvezelconcentratie in de lucht overeenkomstig de in artikel VI.3-19 vermelde methode.
[2 Deze laboratoria zijn tevens voor de methode bedoeld in het eerste lid, geaccrediteerd overeenkomstig de norm NBN EN ISO/IEC 17025, en dit uiterlijk op 20 december 2029.]2
[1 Het laboratorium stelt voorafgaand aan de werken een monsternemingsstrategie op. Deze strategie bepaalt het minimum aantal te nemen monsters en de bemonsteringsvoorwaarden. Ze wordt opgesteld overeenkomstig de bepalingen in hoofdstuk 5.2 van de norm NBN EN 689: 2018+AC: 2019.]1
----------
(1)<KB 2023-02-12/02, art. 6, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 13, 033; Inwerkingtreding : 22-12-2025>
Art. VI_3-18.TOEKOMSTIG_RECHT.
De metingen worden uitgevoerd door laboratoria die, in toepassing van de bepalingen van boek II, titel 6, erkend zijn voor de bepaling van de asbestvezelconcentratie in de lucht overeenkomstig de in artikel VI.3-19 vermelde methode.
[2 Deze laboratoria zijn tevens voor de methode bedoeld in het eerste lid, geaccrediteerd overeenkomstig de norm NBN EN ISO/IEC 17025 [3 ...]3.]2
[1 Het laboratorium stelt voorafgaand aan de werken een monsternemingsstrategie op. Deze strategie bepaalt het minimum aantal te nemen monsters en de bemonsteringsvoorwaarden. Ze wordt opgesteld overeenkomstig de bepalingen in hoofdstuk 5.2 van de norm NBN EN 689: 2018+AC: 2019.]1
----------
(1)<KB 2023-02-12/02, art. 6, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 13, 033; Inwerkingtreding : 22-12-2025>
(3)<KB 2025-12-19/29, art. 60, 033; Inwerkingtreding : 21-12-2029>
```

### wellbeing-at-work-code-2017 p-02b0afdd69b184871f300396 (context)

```text
Art. VI.3-19.[1 De meting van het asbestgehalte in de lucht op de arbeidsplaats wordt verricht volgens de norm NBN ISO 14966:2021 of een andere alternatieve methode die gelijkwaardige of nauwkeurigere resultaten oplevert.
De gebruikte debieten en de monsternemingsduur zijn afhankelijk van monsternemingsstrategie. De monsternemingsduur bedraagt minstens 4 uur en is eveneens voldoende om een bepaalbaarheidsgrens van 1000 vezels/m3 te garanderen.
Wanneer een monsternemingsduur van 4 uur niet mogelijk is wegens de beperkte duur van de werkzaamheden is een kortere monsternemingsduur toegestaan, op voorwaarde dat een verhoogd monsternemingsdebiet wordt gebruikt.
In afwijking van het eerste lid mag de meting van het asbestgehalte in de lucht op de arbeidsplaats tot en met 20 december 2027 worden verricht volgens de norm NBN T96-102* "Werkplaatsatmosferen - Bepaling van de asbestvezelconcentratie - Membraanfiltermethode met optische fasecontrastmicroscopie" of elke andere methode die gelijkwaardige resultaten oplevert.]1
----------
(1)<KB 2025-12-19/29, art. 14, 033; Inwerkingtreding : 22-12-2025>
Art. VI_3-19.TOEKOMSTIG_RECHT.
[1 De meting van het asbestgehalte in de lucht op de arbeidsplaats wordt verricht volgens de norm NBN ISO 14966:2021 of een andere alternatieve methode die gelijkwaardige of nauwkeurigere resultaten oplevert.
De gebruikte debieten en de monsternemingsduur zijn afhankelijk van monsternemingsstrategie. De monsternemingsduur bedraagt minstens 4 uur en is eveneens voldoende om een bepaalbaarheidsgrens van 1000 vezels/m3 te garanderen.
Wanneer een monsternemingsduur van 4 uur niet mogelijk is wegens de beperkte duur van de werkzaamheden is een kortere monsternemingsduur toegestaan, op voorwaarde dat een verhoogd monsternemingsdebiet wordt gebruikt.
[2 ...]2]1
----------
(1)<KB 2025-12-19/29, art. 14, 033; Inwerkingtreding : 22-12-2025>
(2)<KB 2025-12-19/29, art. 61, 033; Inwerkingtreding : 21-12-2027>
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-2f41f5821c2721574073d81c (context)

```text
Art. 12. In artikel VI.3-17 van dezelfde codex wordt het tweede lid vervangen als volgt:
"Deze metingen worden vooraf gepland en regelmatig uitgevoerd tijdens elke specifieke operationele fase.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-270648b9b1fac96c59be320f (context)

```text
Art. 59. In artikel VI.3-2 van dezelfde codex, wordt de bepaling onder 4/1�, ingevoegd bij dit besluit, opgeheven met ingang van 21 december 2029.
```

## lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7

- inputSha256: `725765ba9b61e205c7708d59e580c28b9ff39aa355ace9bcd5755ffbbce60c3c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7",
 "kind": "prohibition",
 "title": "Brussels pesticides ordinance art. 8 § 1: protected groundwater and nature areas",
 "jurisdiction": "BE-BRU",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e11",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mogen bepaalde pesticiden gebruikt worden omwille van de volksgezondheid of de openbare veiligheid, het natuurbehoud of de bescherming van het plantaardige erfgoed"
  },
  {
   "id": "e12",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "in laatste instantie, voor de beperkte en lokale behandeling met een sproeislang of een rugsproeier op de volgende soorten :"
  },
  {
   "id": "e13",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8"
  },
  {
   "id": "e25",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "a) de beschermingsgebieden van type I en II bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002"
  },
  {
   "id": "e26",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "b) de beschermingsgebieden van type III bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002"
  },
  {
   "id": "e27",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "c) de beschermingsgebieden van al dan niet in gebruik zijnde grondwaterwinningsgebieden, afgebakend door een kring met een diameter van 10 meter rond de waterwinningsinstallaties;"
  },
  {
   "id": "e28",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "d) de natuurgebieden bedoeld in de artikelen 25, 26 en 32 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;"
  },
  {
   "id": "e29",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "e) de bosreservaten bedoeld in artikel 36 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;"
  },
  {
   "id": "e30",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "f) de Natura 2000-gebieden bedoeld in artikel 3, 27"
  },
  {
   "id": "e33",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In afwijking op de artikelen 6, "
  },
  {
   "id": "e34",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "met naleving van de beginselen van ge"
  },
  {
   "id": "e35",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De gebruikte pesticiden mogen geen symbool T of C dragen"
  },
  {
   "id": "e36",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "of geen pictogram(men) SGH05, SGH06 of SGH08 dragen"
  },
  {
   "id": "e37",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De afwijkingsregeling die van toepassing is op artikel 8, "
  },
  {
   "id": "e47",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "onverminderd de verbodsbepalingen die genomen worden krachtens artikel 47, � 2 van deze ordonnantie."
  },
  {
   "id": "e48",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Regering kan de lijst van gebieden bedoeld in de paragrafen 1 en 2 aanvullen"
  }
 ],
 "actor": {
  "text": "User of plant protection products within listed Brussels protection zones.",
  "evidenceIds": [
   "e25",
   "e26",
   "e27",
   "e28",
   "e29",
   "e30",
   "e47",
   "e48"
  ]
 },
 "action": {
  "text": "Does not apply pesticides in the zones expressly listed in Article 8, § 1, except where the applicable derogation regime permits it. The list is not exhaustive of all regional pesticide prohibitions.",
  "evidenceIds": [
   "e25",
   "e26",
   "e27",
   "e28",
   "e29",
   "e30"
  ]
 },
 "conditions": [
  {
   "text": "Zones of art. 8, § 1: the groundwater protection zones of types I and II, and from 1 January 2016 type III, of the Brussels decree of 19 September 2002; a circle 10 metres in diameter around groundwater catchment installations, in use or not; nature reserves (arts. 25, 26 and 32), forest reserves (art. 36) and Natura 2000 areas of the nature-conservation ordinance of 1 March 2012, without prejudice to prohibitions adopted under its Article 47, § 2. Article 8, § 3 permits the Government to add protected areas.",
   "evidenceIds": [
    "e25",
    "e26",
    "e27",
    "e28",
    "e29",
    "e30",
    "e47",
    "e48"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "By derogation from art. 6, § 1, art. 7, § 1 and art. 8, § 1, a) to c) only, certain pesticides may be used for public health or safety, nature conservation or plant heritage, respecting the principles of integrated pest management, as a last resort, for limited and local treatment with a spray lance or knapsack sprayer of the listed species (certain thistles and docks, invasive species, harmful organisms). The products may not bear the T or C symbol or the SGH05, SGH06 or SGH08 pictograms. No derogation is allowed in the buffer zones of art. 8, § 2.",
   "evidenceIds": [
    "e33",
    "e11",
    "e34",
    "e12",
    "e35",
    "e36",
    "e13"
   ]
  },
  {
   "text": "For the nature reserves, forest reserves and Natura 2000 areas of art. 8, § 1, d) to f), the derogation regime is that of arts. 27, 38 and 47 of the nature-conservation ordinance of 1 March 2012, not art. 9, § 1 of this ordinance.",
   "evidenceIds": [
    "e37"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "GPT-6.2 draft correction 2026-12-11: the 10 m catchment diameter is retained. The published-text reproduction of the Brussels Government decree of 23 November 2017 (NUMAC 2017031729), Article 1, adds aquatic risk zones under Article 8, § 1, including water/banks, specified connected hardstanding and qualifying contiguous runoff slopes. Obtain authenticated current text and version-bound archive evidence; search existing records for that decree before linking or adding claims. Do not infer Article 9 permission for added zones. Independent final-digest review required.",
  "Brussels ordinance of 20 June 2013; archived consolidation updated to 18 June 2014, later amendments not exhaustively excluded. Annex IV and implementing decrees not fully reviewed. Concerns plant protection products, not all biocides.",
  "Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.",
  "Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378",
   "evidenceIds": [
    "e25",
    "e26",
    "e27",
    "e28",
    "e29",
    "e30",
    "e33",
    "e11",
    "e34",
    "e12",
    "e35",
    "e36",
    "e13",
    "e37"
   ],
   "note": "Independently applicable research claim retaining original version-bound evidence."
  }
 ]
}
```

### brussels-pesticides-ordinance-2013-06-20 p-2a9724fa23b8b82b6541042a (context)

```text
Art. 8. � 1. Het gebruik van pesticiden is verboden in :
a) de beschermingsgebieden van type I en II bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002 houdende afbakening van een beschermingszone rondom grondwaterwinningen in het Ter Kamerenbos en onder de Lotharingendreef in het Zoni�nwoud;
b) de beschermingsgebieden van type III bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002 houdende afbakening van een beschermingszone rondom grondwaterwinningen in het Ter Kamerenbos en onder de Lotharingendreef in het Zoni�nwoud, vanaf 1 januari 2016;
c) de beschermingsgebieden van al dan niet in gebruik zijnde grondwaterwinningsgebieden, afgebakend door een kring met een diameter van 10 meter rond de waterwinningsinstallaties;
d) de natuurgebieden bedoeld in de artikelen 25, 26 en 32 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
e) de bosreservaten bedoeld in artikel 36 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
f) de Natura 2000-gebieden bedoeld in artikel 3, 27� van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud, onverminderd de verbodsbepalingen die genomen worden krachtens artikel 47, � 2 van deze ordonnantie.
� 2. De toepassing van pesticiden is verboden in de volgende bufferzones :
1� langs oppervlaktewater op een minimale breedte van zes meter vanaf de top van de oever die niet lager mag zijn dan de hoogte gedefinieerd in de erkenningsakte van elk pesticide krachtens het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik;
2� langs onverbouwbare terreinen met een bedekking die met een regenwaterverzamelleiding zijn verbonden, en dat tot een breedte van ��n meter;
3� stroomopwaarts van mulle terreinen die permanent onverbouwd blijven en waarnaar het water afvloeit vanwege een hellingshoek van meer dan of gelijk aan 10 % en die grenzen aan oppervlaktewater of een onverbouwbaar terrein met een bedekking die met een regenwaterverzamelleiding is verbonden, over een breedte van ��n meter vanaf de breuklijn van de helling.
� 3. De Regering kan de lijst van gebieden bedoeld in de paragrafen 1 en 2 aanvullen om de risico's te beperken voor de gezondheid van mens en dier, het leefmilieu en het specifieke gebruik van water bestemd voor menselijk gebruik gekoppeld aan het gebruik van pesticiden in specifieke gebieden.
Afdeling 3. - Gemeenschappelijke bepalingen voor openbare ruimten en kwetsbare gebieden met een verhoogd risico
```

### brussels-pesticides-ordinance-2013-06-20 p-530588b0b53446604caf5345 (cited)

```text
Art. 9. � 1. In afwijking op de artikelen 6, � 1, 7, � 1 en 8, � 1, a), tot en met c), mogen bepaalde pesticiden gebruikt worden omwille van de volksgezondheid of de openbare veiligheid, het natuurbehoud of de bescherming van het plantaardige erfgoed met naleving van de beginselen van ge�ntegreerde gewasbescherming, in laatste instantie, voor de beperkte en lokale behandeling met een sproeislang of een rugsproeier op de volgende soorten :
1� Carduus crispus, Cirsium palustre, Cirsium lanceolatum, Cirsium arvense en Rumex;
2� invasieve soorten;
3� schadelijke organismen zoals gedefinieerd in het koninklijk besluit van 10 augustus 2005 betreffende de bestrijding van voor planten en plantaardige producten schadelijke organismen.
De gebruikte pesticiden mogen geen symbool T of C dragen zoals gedefinieerd in het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu en het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan of geen pictogram(men) SGH05, SGH06 of SGH08 dragen zoals opgelegd door de verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van verordening (EG) nr. 1907/2006.
De Regering kan andere soorten identificeren waarop een behandeling met pesticiden is toegestaan in overeenstemming met deze paragraaf. Ze kan ook de lijst met symbolen, risicozinnen en werkzame stoffen in pesticiden die niet gebruikt mogen worden krachtens deze paragraaf, aanvullen en wijzigen.
� 2. De afwijkingsregeling die van toepassing is op artikel 8, � 1, d) tot en met f) is de regeling die van toepassing is op de artikelen 27, 38 en 47 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud.
� 3. Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8, � 2.
� 4. In de gevallen bedoeld in � 1 vergewist de eigenaar en/of beheerder van het te behandelen gebied zich ervan dat de persoon die de pesticiden toepast :
1� slechts pesticiden gebruikt wanneer de beschikbare niet-chemische methoden ondoeltreffend blijken;
2� minstens beschikt over een fytolicentie type P2 (Professioneel gebruik) conform het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen;
3� de beginselen van ge�ntegreerde gewasbescherming bedoeld in bijlage I naleeft en de voorkeur geeft aan niet-chemische alternatieve methoden;
4� geschikt materiaal gebruikt dat verwaaiing beperkt, dat goed afgesteld is en in goede staat is;
5� zich richt naar de aanbevelingen vermeld op het etiket en de verpakking van de gebruikte producten;
6� de in artikel 8, � 2 bepaalde bufferzones respecteert;
7� alle andere geschikte maatregelen treft om te vermijden dat schade wordt toegebracht aan het leefmilieu.
De Regering kan de in deze paragraaf bedoelde gebruiksvoorwaarden aanvullen.
```

### brussels-pesticides-ordinance-2013-06-20 p-e02b8e1a163ac751fedb2a9c (context)

```text
Art. 10. � 1. Voor elk gebruik van pesticiden toegestaan conform de artikelen 6, � 2 en 9, � 1 is de toegang tot het deel van de in de artikelen 6 tot en met 8 ge�dentificeerde plaatsen die door het grote publiek bezocht worden, verboden voor andere personen dan deze belast met de toepassing van de producten, en dat voor de duur van de behandeling tot het verstrijken van de heropeningstermijn zoals, desgevallend, gedefinieerd in de erkenningsakte van het product conform het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik.
� 2. Voorafgaand aan de behandeling met pesticiden, worden de te behandelen gebieden gelegen op de in de artikelen 6 tot en met 8 ge�dentificeerde en door het grote publiek bezochte plaatsen afgeschermd met een afbakening en wordt er door middel van aanplakking aan het publiek aangekondigd dat de toegang tot deze gebieden verboden is.
Die informatieve aanplakking wordt ten minste vierentwintig uur v��r het gebruik van het product opgehangen bij de ingang van de plaatsen waar de te behandelen gebieden gelegen zijn of in de nabijheid van deze gebieden. Deze aankondiging vermeldt de datum van de behandeling, het gebruikte product en de geplande duur van het toegangsverbod voor het publiek.
De aankondigingen en afbakeningen blijven aanwezig tot de termijn van het toegangsverbod voor het publiek verstreken is.
� 3. De Regering kan de modaliteiten voor de aanplakking en afbakening, bedoeld in dit artikel, bepalen.
```

### brussels-pesticides-ordinance-2013-06-20 p-38f9e4b2d42d8eac05223ce0 (context)

```text
Art. 7. � 1. Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel A, van deze ordonnantie en op minder dan 50 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen.
Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel B, van deze ordonnantie en op minder dan 10 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen.
Het gebruik van pesticiden is verboden op minder dan 50 meter van onthaal- of verblijfsgebouwen van kwetsbare groepen gelegen in een van de inrichtingen vermeld in bijlage IV, deel C, van deze ordonnantie zonder dat dit verbod van toepassing is over de perceelgrens heen.
� 2. De eigenaar en/of beheerder van de ruimten en gebouwen bedoeld in bijlage IV treffen de geschikte maatregelen opdat de pesticiden die zij gebruiken niet kunnen verwaaien en deze plaatsen en gebouwen bereiken.
De Regering mag de geschikte maatregelen bepalen om de in het vorige lid bedoelde verwaaiing tegen te gaan.
```

