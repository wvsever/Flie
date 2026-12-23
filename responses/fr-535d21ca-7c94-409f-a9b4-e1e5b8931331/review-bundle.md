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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.0,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 }
]
```

## lk-21afa945-f924-4a0e-a973-7eb90b86b4f2

- inputSha256: `d644c3f18c549881aa84e9df988dc1ba35f2c4df59aef325b1f70a242f917fac`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-387ffbe2e5bac6820dc98615 (context), flemish-permit-government-decree-2015/p-2c20d1af119d7e54a2d30c57 (cited), flemish-permit-government-decree-2015/p-1561599049d9d0fc5405ceaf (context), flemish-permit-government-decree-2015/p-e387591e5451cc6cfed60198 (cited), flemish-permit-government-decree-2015/p-3ca90a8678e074425480184e (context), vcro-codex/p-760ebb2c3759b0a98979d5ce (context), vcro-codex/p-76017944172658422393ecec (cited), vcro-codex/p-c803303b139b81db17c3a525 (cited), vcro-codex/p-746cd607c17cbc81827eb641 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-5f68d6e509e12ec7bbdb15f5 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-afd5d0d1695cfe9152320d03 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-da3d76fae107b527d3539c12 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-c3d01c53412c531904c2cdf5 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-fdaea196e15016d3124e004a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-21afa945-f924-4a0e-a973-7eb90b86b4f2","kind":"definition","title":"Flemish Spatial Planning Code (VCRO) art. 4.1.1, 11° (version from 20 July 2024), repeated in addenda B38 and B39 of the Omgevingsvergunningsbesluit notification forms (attached outbuildings and subordinate dwelling units, version from 3 November 2026): for the application of the VCRO title that contains art. 4.1.1, stability works (stabiliteitswerken) are works on the structural elements of a construction, such as replacing roof trusses or load-bearing roof beams (except local repairs) and wholly or partly rebuilding or replacing exterior walls or load-bearing interior walls, even when the existing bricks are reused; the forms ask whether the notification concerns such works","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2c20d1af119d7e54a2d30c57","versionId":"1552757","versionStart":"2026-11-03","quote":"Stabiliteitswerken zijn werken die betrekking hebben op de constructieve elementen van een constructie, zoals:\na) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,\nb) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2c20d1af119d7e54a2d30c57","versionId":"1552757","versionStart":"2026-11-03","quote":"Heeft de melding betrekking op stabiliteitswerken?"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e387591e5451cc6cfed60198","versionId":"1552757","versionStart":"2026-11-03","quote":"Stabiliteitswerken zijn werken die betrekking hebben op de constructieve elementen van een constructie, zoals:"},{"id":"e4","sourceId":"vcro-codex","passageId":"p-76017944172658422393ecec","versionId":"1510516","versionStart":"2024-07-20","quote":"Voor de toepassing van deze titel wordt verstaan onder :"},{"id":"e5","sourceId":"vcro-codex","passageId":"p-76017944172658422393ecec","versionId":"1510516","versionStart":"2024-07-20","quote":"11° stabiliteitswerken : werken die betrekking hebben op de constructieve elementen van een constructie, zoals :"},{"id":"e6","sourceId":"vcro-codex","passageId":"p-c803303b139b81db17c3a525","versionId":"1510516","versionStart":"2024-07-20","quote":"a) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,\nb) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen;"},{"id":"e7","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-afd5d0d1695cfe9152320d03","versionId":"1539361","versionStart":"2026-03-01","quote":"In hetzelfde besluit worden de volgende artikelen opgeheven:\n1° artikel 2 tot en met 4;"},{"id":"e8","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-da3d76fae107b527d3539c12","versionId":"1539362","versionStart":"2026-03-01","quote":"Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen."},{"id":"e9","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-c3d01c53412c531904c2cdf5","versionId":"1539363","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."}],"actor":{"text":"Person notifying an attached outbuilding (B38) or a subordinate dwelling unit (B39), who answers the form question; the definition itself binds no actor.","evidenceIds":["e2","e3"]},"action":{"text":"States in the notification whether it concerns stability works, which the form describes in the words of VCRO art. 4.1.1, 11°.","evidenceIds":["e4","e5","e6","e1","e2"]},"exceptions":[{"text":"Local repairs of roof trusses or beams are excluded from the examples.","evidenceIds":["e6","e1"]}],"timing":[{"text":"Art. 2, 1° of the Flemish Government decree of 6 February 2026 repeals arts. 2 to 4 of the notification decree (art. 4 of the notification decree concerned the attached outbuildings of addendum B38), in force on 1 March 2026; acts notified before that date are handled under the procedural rules valid on the date of notification (its art. 3).","evidenceIds":["e7","e9","e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The definition is VCRO art. 4.1.1, 11° (vcro-codex, version 1510516 from 20 July 2024, the only version of art. 4.1.1 in the archived consolidation, p-76017944172658422393ecec and p-c803303b139b81db17c3a525); it applies 'voor de toepassing van deze titel', the VCRO title that contains art. 4.1.1, and gives examples ('zoals') rather than a closed list. The form text repeats it with the same examples. Whether the notification decree or the forms rely on that definition is not stated in the texts read. In the archived Justel text of the notification decree of 16 July 2010 (flemish-notification-acts-decree-2010-07-16, text updated to 26 February 2026) art. 1 keeps only the definition of 'het goed', the other definitions having been removed by the Flemish Government decree of 6 February 2026 with effect from 1 March 2026 (see lk-25165a94-d2ef-4f27-bdb1-3edc581a73df). Consequences of answering 'yes' (for example the need for an architect) are not stated in these passages.","Could help a renovation company label work orders that touch structural elements, as a reminder for the office; Flie should not decide whether a notification or permit is required.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-23: the definition now rests on the archived VCRO art. 4.1.1, 11°, with its scope, and the B38 and B39 form text is cited only as its repetition; the notes that no operative definition is archived and that the repealing decree is not archived are corrected, the repeal of art. 4 from 1 March 2026 and the transitional rule of art. 3 of the decree of 6 February 2026 are stated (findings of reviews claude-w25-rev-a and claude-w25-rev-b).","Art. 2, 1° of the Flemish Government decree of 6 February 2026 (flemish-notification-acts-amendment-decree-2026-02-06, archived, described in lk-25165a94-d2ef-4f27-bdb1-3edc581a73df) repeals arts. 2 to 4 of the notification decree, and its art. 4 puts it in force on 1 March 2026; under its art. 3, acts notified before that date are handled under the procedural rules valid on the date of notification. Art. 4 of the notification decree concerned the attached outbuildings of addendum B38, although the form version from 3 November 2026 still carries B38; art. 5/1 (addendum B39) is not among the repealed articles. The term 'stabiliteitswerken' is also used, without a definition, in the exemption decree of 16 July 2010 (arts. 2.1 and 3.1, version from 5 September 2026)."]}
```

## lk-2ddfadb2-0573-4b76-adda-4fe084915f44

- inputSha256: `dcb1f9732ded03b9bb0de64227f4ff63b388f569468781928ebe1a01ddd2ed41`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-65f9fb143ed84aa3c02057bb (context), flemish-permit-government-decree-2015/p-9b3ae135b61a203066f323f7 (cited), flemish-permit-government-decree-2015/p-d76c3121494b946f84900ce7 (context), dangerous-mixtures-royal-decree-1993-01-11/p-24f469d5646dea0809b2b28c (context), dangerous-mixtures-royal-decree-1993-01-11/p-6c6f8dcdbdf738d15bd34070 (cited), dangerous-mixtures-royal-decree-1993-01-11/p-4b1d40b5cec457e51411550d (context), dangerous-mixtures-royal-decree-1993-01-11/p-1aad9c5ee7160478910e8521 (context), dangerous-mixtures-royal-decree-1993-01-11/p-adb8c976c0bc35340c762255 (cited), dangerous-mixtures-royal-decree-1993-01-11/p-b81458d13cd128fab4ef5a90 (context), reach-clp-implementation-royal-decree-2010-02-11/p-76e0128e0bb3827c8ff8d6dd (context), reach-clp-implementation-royal-decree-2010-02-11/p-510a78d6f7f6e0a6d35790d3 (cited), reach-clp-implementation-royal-decree-2010-02-11/p-3c9390a0ab5bf531d6b14aac (context), reach-clp-implementation-royal-decree-2010-02-11/p-efb2a35bff75b00bebf2845d (context), reach-clp-implementation-royal-decree-2010-02-11/p-2a1ce330c2735f9ef5900774 (cited), reach-clp-implementation-royal-decree-2010-02-11/p-e3241fdf01ea802bdc593ec2 (context), eu-clp-regulation-1272-2008/p-01117a3835d78b13debedc44 (context), eu-clp-regulation-1272-2008/p-84cb9aff4dccf35bf40ed49b (cited), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (cited), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (context), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (cited), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2ddfadb2-0573-4b76-adda-4fe084915f44","kind":"threshold","title":"Flemish Environmental Permit Government Decree 2015, art. 35, § 17 (version from 1 December 2025): the ASTRID safety commission is asked for advice, and may give it, on permit applications for publicly accessible building and infrastructure works expecting more than 150 people, works with an underground space larger than 25 m² that is publicly accessible or stores dangerous substances or preparations, and building and infrastructure works with a ground area of more than 2,500 m²","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9b3ae135b61a203066f323f7","versionId":"1533853","versionStart":"2025-12-01","quote":"§ 17. De ASTRID-veiligheidscommissie, bedoeld in het koninklijk besluit van 25 juli 2008 tot vaststelling van de nadere regels voor de samenstelling en de werking van de ASTRID-veiligheidscommissie en tot precisering van de opdrachten daarvan, wordt om advies verzocht en kan advies verlenen als het voorwerp van de vergunningsaanvraag betrekking heeft op :"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9b3ae135b61a203066f323f7","versionId":"1533853","versionStart":"2025-12-01","quote":"1° voor publiek toegankelijke bouw- en infrastructuurwerken waar, omwille van de dagelijkse activiteiten of bijzondere evenementen die er plaats vinden, een toeloop van meer dan 150 mensen te verwachten valt;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9b3ae135b61a203066f323f7","versionId":"1533853","versionStart":"2025-12-01","quote":"2° bouw- en infrastructuurwerken die beschikken over een ondergrondse ruimte, groter dan 25 m2, die voor het publiek toegankelijk is of waarin gevaarlijke stoffen of preparaten in de zin van artikel 1, § 2, van het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan opgeslagen zijn;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9b3ae135b61a203066f323f7","versionId":"1533853","versionStart":"2025-12-01","quote":"3° bouw- en infrastructuurwerken die al dan niet toegankelijk zijn voor het publiek waarvan de grondoppervlakte meer dan 2.500 m2 bedraagt."},{"id":"e5","sourceId":"dangerous-mixtures-royal-decree-1993-01-11","passageId":"p-6c6f8dcdbdf738d15bd34070","quote":"(NOTA : opgeheven bij KB 2010-02-11/11, art. 27, 012; Inwerkingtreding : 01-06-2015)"},{"id":"e6","sourceId":"dangerous-mixtures-royal-decree-1993-01-11","passageId":"p-adb8c976c0bc35340c762255","quote":"2. \" Gevaarlijk \" in de zin van dit besluit zijn de volgende stoffen en [3 mengsels]3 :"},{"id":"e7","sourceId":"reach-clp-implementation-royal-decree-2010-02-11","passageId":"p-510a78d6f7f6e0a6d35790d3","quote":"Art. 27. Hetzelfde besluit wordt opgeheven op 1 juni 2015."},{"id":"e8","sourceId":"reach-clp-implementation-royal-decree-2010-02-11","passageId":"p-2a1ce330c2735f9ef5900774","quote":"Dit besluit heeft als doel de implementatie in Belgisch recht van de artikelen 31, 139 en 140 van de Verordening (EG) nr. 1907/2006"},{"id":"e9","sourceId":"reach-clp-implementation-royal-decree-2010-02-11","passageId":"p-2a1ce330c2735f9ef5900774","quote":"en van de artikelen 45, 55, 56 en 60 van de Verordening (EG) nr. 1272/2008"},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-84cb9aff4dccf35bf40ed49b","quote":"Richtlijn 67/548/EEG en Richtlijn 1999/45/EG worden met ingang van 1 juni 2015 ingetrokken."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a9868fb69f7516fdea69d605","quote":"Tot 1 juni 2015 worden mengsels ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 1999/45/EG."},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-61cd2a31e9b52b3136954791","quote":"Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk"}],"actor":{"text":"The ASTRID safety commission referred to in the royal decree of 25 July 2008, as advisory body in the environmental permit procedure.","evidenceIds":["e1"]},"action":{"text":"Is asked for advice and may give advice on permit applications for the listed building and infrastructure works.","evidenceIds":["e1"]},"conditions":[{"text":"The \"dangerous substances or preparations within the meaning of art. 1, § 2\" of the royal decree of 11 January 1993 are the substances and mixtures that article lists as dangerous (explosive, oxidising, flammable, toxic, harmful, corrosive, irritant, sensitising, carcinogenic, mutagenic, toxic for reproduction and dangerous for the environment). That royal decree was repealed with effect from 1 June 2015, so § 17 refers to a repealed text.","evidenceIds":["e5","e6"]},{"text":"The repeal is art. 27 of the royal decree of 11 February 2010, which by its art. 1 implements articles of Regulations (EC) No 1907/2006 (REACH) and No 1272/2008 (CLP) and puts no Belgian classification list in place of the 1993 decree. The CLP Regulation repealed Directive 1999/45/EC from 1 June 2015, after which mixtures are no longer classified under that directive, and its art. 3 calls a substance or mixture that meets the criteria of annex I, parts 2 to 5, hazardous. No saved text says that § 17 now refers to the CLP classification.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"Publicly accessible building or infrastructure works with an expected influx of more than 150 people (daily activities or special events).","evidenceIds":["e2"]},{"text":"Works with an underground space larger than 25 m² that is publicly accessible or stores dangerous substances or preparations.","evidenceIds":["e3"]},{"text":"Building or infrastructure works with a ground area of more than 2,500 m², publicly accessible or not.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 35 is shown in its version from 1 December 2025. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","What the ASTRID commission may require (for example indoor radio coverage) is not stated in this paragraph and was not checked. The three criteria of § 17, with the same reference to art. 1, § 2 of the royal decree of 11 January 1993, repeat the definition of 'grote bouw- en infrastructuurwerken' for art. 22 of the Act of 8 June 1998 in art. 1, § 2 of the federal royal decree of 15 December 2013 (astrid-coverage-criteria-royal-decree-2013-12-15, archived, p-dbcef822b7fc835adab00540). The federal referral of such applications to the safety commission under the royal decree of 25 July 2008 (archived) is described in lk-5dd3dd5d-e394-43bc-8d68-1b5a85ba19c1; that decree was not re-read here.","The royal decree of 11 January 1993 was read in its last Justel consolidation (dangerous-mixtures-royal-decree-1993-01-11, updated to 3 April 2014), which notes its repeal by the royal decree of 11 February 2010, art. 27, from 1 June 2015. The repealing royal decree (reach-clp-implementation-royal-decree-2010-02-11, Justel, all 30 articles read) and the CLP Regulation (eu-clp-regulation-1272-2008, consolidated to 1 July 2026, arts. 3, 60 and 61 read) are archived. Justel names the repealing decree only; no Belgian successor to the 1993 classification was found. Reading § 17 as a reference to the CLP hazard classes would be an interpretation that no saved text states, so how § 17 reads after the repeal stays open; it binds an advisory body and changes nothing in Flie's behaviour.","LR5 improvement 2026-12-23: the note that the royal decrees referred to were not read is replaced: § 17 repeats art. 1, § 2 of the archived royal decree of 15 December 2013, and the federal referral duty is linked (finding of review claude-w25-rev-b).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1

- inputSha256: `a0b82bffd34aed52acadf2a84f8222bd66d7245ec6be7ca0d992d0de028dda35`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-50ff4804ab6b4750bdcecfb1 (context), flemish-vlarem-ii-1995/p-8dc654b5a70d1805a3779db4 (cited), flemish-vlarem-ii-1995/p-ffc6fab444f0ddab28846390 (cited), flemish-vlarem-ii-1995/p-b9242c87a8c046d2b1ec924e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1","kind":"exception","title":"VLAREM II art. 5.30.0.1 § 2 (version from 23 February 2017): the sectoral conditions for building materials and mineral products (chapter 5.30) do not apply to mechanical treatment of mineral products or working of marble, natural or artificial stone tied to carrying out actual construction, demolition or road works, which the article describes as acts not classified in the classification list, nor to concrete and mortar mixers","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8dc654b5a70d1805a3779db4","versionStart":"2017-02-23","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"De bepalingen van dit hoofdstuk zijn niet van toepassing op:\n1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n3° beton- en mortelmolens."}],"actor":{"text":"Contractor mechanically treating mineral products (for example crushing or sawing; the article does not list particular acts) or working marble, natural or artificial stone as part of actual construction, demolition or road works; user of concrete or mortar mixers.","evidenceIds":["e2"]},"action":{"text":"Chapter 5.30 (installations of rubric 30) does not apply to these activities; the article describes them as acts not classified in the classification list.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The mechanical treatment or stone working is tied to carrying out the actual construction, demolition or road works.","evidenceIds":["e2"]}],"limitations":["Archived VLAREM II text from Codex Vlaanderen open data, read on 9 December 2026. The Codex table of contents gives the cited article version as valid from 23 February 2017 with no end date; whether a later amendment, an annulment or a transitional rule changes it on 9 December 2026 was not verified against the Belgian Official Gazette.","The exclusion only removes chapter 5.30 and, per its wording, classification of the listed acts; it does not exempt crushing or screening of construction and demolition waste (waste rubric 2 and subsection 5.2.2.4bis, not read in this batch), general noise, dust and waste rules, VLAREMA, soil rules or municipal regulations. What 'gekoppeld aan de uitvoering van eigenlijke' works covers (for example a mobile crusher serving several sites) was not researched.","The rubric 30.1 note of the classification list (p-7fee16b7c346aa40fb9700a1, passage labelled mechanically 'Art. 5.59.1.2'; the archive marks rubrics 30 to 36.4 as a version from 3 November 2026) places installations for mechanically treating inert waste arising from road or demolition works under waste rubrics 2.2.2 a), b) or h) and limited sorting or screening of soil materials under rubrics 60, 61 or 63. It is a classification-list provision, not an exception to art. 5.30.0.1 § 2, and is not claimed here.","The Flemish government decree of 1 October 2026 on industrial emissions (numac 2026008277, Gazette 20 November 2026, in force 3 November 2026) does not amend the rubric 30.1 note (p-7fee16b7c346aa40fb9700a1): in rubric 30 it replaces 30.2 and changes column 6 codes of 30.4 to 30.10 (art. 41, 144° to 149°). The annex version from 3 November 2026 in the archive matches that decree's changes; the decree also removed column 7 'jaarverslag'. Re-check of 9 December 2026: docs/legal-knowledge/research-results/p1-081-085-amending-acts.md.","LR5 improvement 2026-12-23: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be), the actor now marks crushing and sawing as examples of mechanical treatment, and the rubric 30.1 note was moved from the title and exceptions to the limitations because it is a classification-list provision, not an exception to art. 5.30.0.1 § 2. The exclusion itself is unchanged.","Research proposition only, not a legal conclusion and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines. The environmental permit of a specific installation can deviate where the article allows it."]}
```

## lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf

- inputSha256: `e4e2477a523921b465363d083f1bbc871898b935d2cf4fadadb488c3465b03ec`
- dependencyDigests: `{"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1": "a0b82bffd34aed52acadf2a84f8222bd66d7245ec6be7ca0d992d0de028dda35"}`
- passages: flemish-vlarem-ii-1995/p-9458720d0cad6ab57a354a06 (context), flemish-vlarem-ii-1995/p-2e0c265e7a6e6d00055b3dd8 (cited), flemish-vlarem-ii-1995/p-1926c7e0198216170ba35b08 (context), flemish-vlarem-ii-1995/p-50ff4804ab6b4750bdcecfb1 (context), flemish-vlarem-ii-1995/p-8dc654b5a70d1805a3779db4 (cited), flemish-vlarem-ii-1995/p-ffc6fab444f0ddab28846390 (cited), flemish-vlarem-ii-1995/p-b9242c87a8c046d2b1ec924e (context), flemish-vlarem-ii-1995/p-4db4b968761c3ecc9a2c7450 (context), flemish-vlarem-ii-1995/p-22c71710b1590a91edb1af78 (cited), flemish-vlarem-ii-1995/p-f778aea22d1344ca81badd64 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf","kind":"obligation","title":"Flemish VLAREM II art. 5.30.0.4 § 5 (version from 2 October 2014; chapter 5.30, building materials and mineral products, installations of rubric 30): cement silos are fitted with underpressure protection, overfill protection and self-cleaning dust filters, subject to the chapter 5.30 exclusions of art. 5.30.0.1 § 2 stated in lk-3856ef2e","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2e0c265e7a6e6d00055b3dd8","versionStart":"2014-10-02","quote":"§ 5. Cementsilo's worden uitgerust met een onderdrukbeveiliging, een overvulbeveiliging en zelfreinigende stoffilters."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8dc654b5a70d1805a3779db4","versionStart":"2017-02-23","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n3° beton- en mortelmolens."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22c71710b1590a91edb1af78","versionStart":"2014-10-02","quote":"ART. 5.30.0.4. (vanaf 2014-10-02)"}],"actor":{"text":"The operator of a rubric 30 installation (building materials and mineral products) with cement silos.","evidenceIds":["e2","e5"]},"action":{"text":"Fits cement silos with underpressure protection, overfill protection and self-cleaning dust filters.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.30 applies to installations under rubric 30 of the classification list.","evidenceIds":["e2"]}],"exceptions":[{"text":"Chapter 5.30 does not apply to the activities excluded by art. 5.30.0.1 § 2 (mechanical treatment of mineral products or working of stone linked to actual construction, demolition or road works, which are not classified, and concrete and mortar mixers); that exclusion is stated in lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1 and not repeated here as a claim.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-8826e021a271aa861ead8cd6de6369e7 (§ 5) and rq-294c1b34fbdcf3b344f145678c4f00bc (article heading) (flemish-vlarem-ii-1995). Assigned passages p-22c71710b1590a91edb1af78, p-2e0c265e7a6e6d00055b3dd8; context passages p-8dc654b5a70d1805a3779db4, p-ffc6fab444f0ddab28846390 (art. 5.30.0.1, version from 23 February 2017).","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.30.0.1 (version from 23 February 2017) and art. 5.30.0.4 (version from 2 October 2014) as the current versions, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","§§ 1-3 of art. 5.30.0.4 are elided ('...') in Codex Vlaanderen itself (checked on 9 December 2026), so their wording cannot be read from the consolidation; only the Official Gazette originals of the amending decrees would show it. § 4 (assigned passage p-9458720d0cad6ab57a354a06, dust removal for closed storage in IPPC installations) applied only until 1 July 2017 and is not claimed. Rubric 30 of the classification list (annex 1, version from 3 November 2026: 30.1 mechanical treatment of mineral products, 30.3 mortar and concrete plants classed by installed power, 30.10 storage or transhipment of ores and other mineral products classed by area; p-fd06f9bf5107679ef9915583, p-a50a5af3cf235ae95b9a869f, p-ebce4aa5304a1412d91801fa) is classification context only and is no longer stated as a quantity of this rule: § 5 applies to cement silos of any rubric 30 installation. Whether a particular silo or yard is classified is not concluded.","For Flie: crushing or stone working tied to actual construction, demolition or road works, and concrete or mortar mixers, are outside chapter 5.30 (lk-3856ef2e); a contractor's on-site mixing is therefore not governed by this article, though other rules (general dust duties of section 4.4.7, municipal rules) may apply. Flie should show nothing for this unless the company records a rubric 30 permit.","LR5 improvement 2026-12-23: after an Opus initial review (claude-w25-rev-a, CORRECT) and a blind Opus initial review (claude-w25-rev-b, SPLIT) of package lp-a76c14ffca7f02398f6751be, the record is narrowed to the cement-silo duty of art. 5.30.0.4 § 5: the art. 5.30.0.1 § 2 exclusion, already the own rule of lk-3856ef2e, is kept only as a scope exception with a DEPENDS_ON relationship to that record, and the rubric 30.3 and 30.10 classification thresholds were moved from quantities to limitations (their quotations removed). No new record was needed.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1","evidenceIds":["e3"],"note":"The chapter 5.30 exclusions of art. 5.30.0.1 § 2 are stated in the target."}]}
```

## lk-413fa5a9-1c88-419b-98a7-c18a45d41197

- inputSha256: `fac8481bc4976d72ad321507b0ba8f1e3102ec87c39336ea10f8a7d92938d4f2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-35bf070b6c2e1ac38e76325c (context), flemish-vlarem-ii-1995/p-654eebffec521060ae1db62e (cited), flemish-vlarem-ii-1995/p-8337f0e2d46dbcbea100eb05 (cited), flemish-vlarem-ii-1995/p-ecd21f57e0dd3937a4ce88d3 (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-413fa5a9-1c88-419b-98a7-c18a45d41197","kind":"threshold","title":"VLAREM II art. 4.2.5.1.1 (version from 23 February 2017; chapter 4.2, discharge of wastewater of rubric 3): installations that discharge a maximum quantity of more than 2 m3 of industrial wastewater a day, 50 m3 a month or 500 m3 a year must discharge it through a control device that allows easy sampling; unless the permit says otherwise, above 2 m3 an hour or 20 m3 a day a measuring flume (or equivalent) is required, and above 50 m3 an hour (with hazardous substances) or 100 m3 an hour (without) flow-measuring and sampling equipment that can always take a 24-hour flow-proportional mixed sample","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"§ 1. Bedrijfsafvalwater van inrichtingen die een maximum hoeveelheid bedrijfsafvalwater van meer dan 2 m3 per dag of 50 m3 per maand of 500 m3 per jaar lozen, moet worden geloosd via een controle-inrichting die alle waarborgen biedt om de kwaliteit van het werkelijk geloosde afvalwater te controleren en die inzonderheid toelaat gemakkelijk monsters van het geloosde water te nemen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"- voor debieten > 2 m3/uur of > 20 m3/dag: de plaatsing van een meetgoot (bij voorkeur) volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen of een andere evenwaardige meetmogelijkheid;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"- voor debieten > 50 m3/uur (lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat) of > 100 m3/uur (lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat): de plaatsing van debietsmeet- en bemonsteringsapparatuur"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient deze controle-inrichting vanaf de hierna vermelde debieten bovendien te beantwoorden aan de volgende eisen:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8337f0e2d46dbcbea100eb05","versionStart":"2017-02-23","quote":"dient de in § 1 voorgeschreven bemonsteringsapparatuur steeds in werking te zijn volgens de voorschriften van de constructeur, en in die zin dat er te allen tijde een 24-uur debietsproportioneel mengmonster kan worden genomen"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"ART. 4.2.1.1. (vanaf 2025-04-08)"}],"actor":{"text":"The operator of an installation, within the scope of chapter 4.2 (art. 4.2.1.1), that discharges a maximum quantity of industrial wastewater (bedrijfsafvalwater) above the volume thresholds.","evidenceIds":["e1","e6"]},"action":{"text":"Discharges the industrial wastewater through a control device that allows its quality to be checked and samples to be taken easily.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 4.2 applies (art. 4.2.1.1, version from 8 April 2025) to the discharge of industrial wastewater, dewatering water and cooling water referred to in rubrics 3.4, 3.5, 3.7 and 3.8, of wastewater from wastewater treatment installations of rubric 3.6 and of domestic wastewater of rubric 3.2.","evidenceIds":["e6","e7"]},{"text":"Unless the permit provides otherwise, the control device must meet the additional flow-dependent requirements, and the sampling equipment must always work so that a 24-hour flow-proportional mixed sample can be taken.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Control device required where the maximum quantity of industrial wastewater discharged is more than 2 m3 a day, 50 m3 a month or 500 m3 a year (the 'maximum hoeveelheid', not necessarily the volume actually discharged).","evidenceIds":["e1"]},{"text":"Measuring flume (preferably) or equivalent above 2 m3 an hour or 20 m3 a day.","evidenceIds":["e2"]},{"text":"Flow-measuring and sampling equipment above 50 m3 an hour (wastewater with hazardous substances) or 100 m3 an hour (without).","evidenceIds":["e3"]}],"limitations":["Research package rq-bf45260833a70bf6d2ea90f31b6c6a84 (flemish-vlarem-ii-1995). Assigned passages p-654eebffec521060ae1db62e, p-8337f0e2d46dbcbea100eb05.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.2.5.1.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the version of art. 4.2.5.1.1 quoted here (from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.2.5.1.1; the chemical waste-gas decree changes the sulphide wording of art. 4.2.5.3.1 § 1 and annex 4.2.5.2 (arts. 3 and 20), which are not quoted here. The version from 23 February 2017 of art. 4.2.5.1.1 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 218 (p-a5d20707e1506eb5412a0424) only replaces 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit' in § 1, second paragraph, § 2 and § 3. The decrees that wrote the rest of the wording were not traced in the archive, so that wording still rests on Codex.","Art. 4.2.1.1 brings dewatering water (bemalingswater) of rubrics 3.4, 3.5, 3.7 and 3.8 within chapter 4.2, but art. 4.2.5.1.1 speaks only of industrial wastewater (bedrijfsafvalwater); whether its control-device duty also covers discharged dewatering water is not settled by the text and is UNKNOWN. § 3 (p-ecd21f57e0dd3937a4ce88d3, read) lets the environmental permit forbid discharging domestic wastewater, cooling water or rainwater through the control device. Annex 4.2.5.1 (flume and equipment specifications) is stated in lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae. The archive shows art. 4.2.1.1 only in its version from 8 April 2025; its current force was not checked separately.","For Flie: a company with a vehicle wash area or similar discharge at its yard could record its discharge permit and volumes; Flie must not classify the discharge or decide whether a control device is needed.","LR5 improvement 2026-12-23: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be), the threshold is stated as the maximum quantity of industrial wastewater discharged, the chapter 4.2 scope of art. 4.2.1.1 is quoted, and § 3 and the open question on dewatering water are recorded in the limitations.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae

- inputSha256: `54335e227a7adc4a9d5272eb241ceea5908f4578039d39fcc7a5daf7cab67d87`
- dependencyDigests: `{"lk-413fa5a9-1c88-419b-98a7-c18a45d41197": "fac8481bc4976d72ad321507b0ba8f1e3102ec87c39336ea10f8a7d92938d4f2"}`
- passages: flemish-vlarem-ii-1995/p-8956fdedcd0ea3201b87faf1 (context), flemish-vlarem-ii-1995/p-b01703d4ebd0ddb668b0d53e (cited), flemish-vlarem-ii-1995/p-05b7d89811a3d764e95024c0 (cited), flemish-vlarem-ii-1995/p-3e2fb30f90c3006e2632bb96 (context), flemish-vlarem-ii-1995/p-35bf070b6c2e1ac38e76325c (context), flemish-vlarem-ii-1995/p-654eebffec521060ae1db62e (cited), flemish-vlarem-ii-1995/p-8337f0e2d46dbcbea100eb05 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae","kind":"obligation","title":"VLAREM II annex 4.2.5.1 (version from 1 October 2019), applied by art. 4.2.5.1.1, § 1: general requirements A 1° to 4° for a wastewater control installation and, for an open discharge, the measuring flume with its facilities within 5 m and the measuring room (B 1° and 2°)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b01703d4ebd0ddb668b0d53e","versionStart":"2019-10-01","quote":"1° De exploitant kiest in functie van de aard van de wijze van lozen van het afvalwater een controle-inrichting in open of in gesloten afvoer die gebouwd en geëxploiteerd wordt volgens een code van goede praktijk en voldoet aan de in deze bijlage gegeven omschrijving."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b01703d4ebd0ddb668b0d53e","versionStart":"2019-10-01","quote":"3° De hele inrichting, met inbegrip van de monstername-apparatuur, dient vorstvrij opgesteld."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b01703d4ebd0ddb668b0d53e","versionStart":"2019-10-01","quote":"4° De hele inrichting moet toegankelijk zijn voor de toezichthouder en de Vlaamse Milieumaatschappij zodat een monsternametoestel opgesteld kan worden ter hoogte van de meetgoot of de inductieve debietmeter."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b01703d4ebd0ddb668b0d53e","versionStart":"2019-10-01","quote":"Voormeld systeem moet geplaatst worden op de afvoerleiding, zo dicht mogelijk bij het lozingspunt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-05b7d89811a3d764e95024c0","versionStart":"2019-10-01","quote":"In de nabijheid van de in sub 1° bedoelde meetgoot dient een goed geventileerde, gesloten en gemakkelijk betreedbare meetkamer voorzien die:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"- voor debieten > 2 m3/uur of > 20 m3/dag: de plaatsing van een meetgoot (bij voorkeur) volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen of een andere evenwaardige meetmogelijkheid;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"- voor debieten > 50 m3/uur (lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat) of > 100 m3/uur (lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat): de plaatsing van debietsmeet- en bemonsteringsapparatuur"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient deze controle-inrichting vanaf de hierna vermelde debieten bovendien te beantwoorden aan de volgende eisen:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b01703d4ebd0ddb668b0d53e","versionStart":"2019-10-01","quote":"2° De exploitant is verplicht de hele inrichting in zulkdanige staat te plaatsen en te onderhouden dat de bediening door het controlepersoneel steeds in alle veiligheid kan gebeuren."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b01703d4ebd0ddb668b0d53e","versionStart":"2019-10-01","quote":"De exploitant dient in uitvoering van art. 4.2.5.1.1. in functie van het effectief uurdebiet één van de volgende systemen te installeren:\na) een meetgoot zoals weergegeven in figuur 1 (venturi met parabolische bodem); de afmetingen zijn aangegeven in tabel 1a en tabel 1b;\nb) een meetgoot zoals weergegeven in figuur 2 (venturi met vlakke bodem) met afmetingen zoals aangegeven in tabel 2."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b01703d4ebd0ddb668b0d53e","versionStart":"2019-10-01","quote":"Aan de meetgoot moeten binnen een straal van 5 meter volgende voorzieningen voorhanden zijn:\n- stromend water;\n- 3 tweepolige stopcontacten met aarding voor afname van een electr. voeding van 220 volt wisslestroom (50 Hz), 15 Ampère;\n- Een kunstmatige verlichting die een lichsterkte verzekert van tenminste 200 lux."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-05b7d89811a3d764e95024c0","versionStart":"2019-10-01","quote":"a) derwijze is geconstrueerd dat de nodige meet- en monstername-apparatuur erin kan worden opgesteld;\nb) afgrendlbaar is;\nc) is uitgerust met:\ni) stromend water;\nii) tenminste drie tweepolige stopcontacten met aarding voor afname van een elektrische voeding van 220 volt wisselstroom (50 Hz), 15 Ampère;\niii) een kunstmatige verlichting die een lichtsterkte in de meetkamer verzekert van tenminste 200 lux."}],"actor":{"text":"Operator (exploitant) required by article 4.2.5.1.1 to have a wastewater control installation.","evidenceIds":["e1"]},"action":{"text":"Choose an open- or closed-discharge control installation built and operated to a code of good practice, place and maintain the whole installation so that control staff can always operate it safely, place it frost-free and keep it accessible to the supervisor and the Flemish Environment Agency; for open discharge, install a measuring flume of one of the two venturi types on the discharge pipe as close as possible to the discharge point, with running water, three earthed sockets and lighting within 5 m, and a ventilated, closed, easily accessible and lockable measuring room nearby, equipped with running water, sockets and lighting.","evidenceIds":["e1","e9","e2","e3","e4","e11","e5","e12"]},"conditions":[{"text":"Unless the environmental permit says otherwise, art. 4.2.5.1.1, § 1 (version from 23 February 2017) applies the annex: a measuring flume (preferably) per annex 4.2.5.1, or another equivalent measuring arrangement, above 2 m3 an hour or 20 m3 a day of industrial wastewater, and flow-measuring and sampling equipment per the annex above 50 m3 an hour (with hazardous substances) or 100 m3 an hour (without).","evidenceIds":["e8","e6","e7"]},{"text":"The annex applies where article 4.2.5.1.1 requires a control installation; the choice between open and closed discharge depends on how the wastewater is discharged.","evidenceIds":["e1"]},{"text":"For open discharge the operator installs, in implementation of art. 4.2.5.1.1 and depending on the effective hourly flow, a measuring flume of figure 1 (venturi with parabolic bottom, tables 1a and 1b) or of figure 2 (venturi with flat bottom, table 2), placed on the discharge pipe as close as possible to the discharge point.","evidenceIds":["e10","e4"]},{"text":"The measuring room is built so that the measuring and sampling equipment can be installed in it and is lockable.","evidenceIds":["e12"]}],"quantities":[{"text":"Within a radius of 5 m of the flume: running water, three two-pole earthed sockets for a 220 V alternating-current (50 Hz), 15 A supply and artificial lighting of at least 200 lux.","evidenceIds":["e11"]},{"text":"Measuring room: running water, at least three two-pole earthed sockets for a 220 V alternating-current (50 Hz), 15 A supply and artificial lighting of at least 200 lux in the room.","evidenceIds":["e12"]}],"limitations":["Art. 4.2.5.1.1 is read here only for how it applies the annex; its thresholds are in lk-413fa5a9. Whether a construction site's discharge (for example of dewatering water) is industrial wastewater of a classified installation that needs a control installation depends on that article and the environmental permit, and is not established here. The register entries are the environmental permit conditions (REG-21d350fa) and, for discharges of pumped water, water management (REG-d6256ca1).","Part B, 3° (measuring and sampling equipment for open discharge) and part C (closed discharge) of the annex were read and are not claimed here; the figures and tables of the flume types were not read. The quotations keep the source's spelling ('veristen', 'lichsterkte', 'wisslestroom', 'afgrendlbaar').","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists art. 4.2.5.1.1 and annex 4.2.5.1 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","LR5 improvement 2026-12-23: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be), general provision A 2°, the choice of flume type, the facilities within 5 m of the flume and the measuring-room requirements are added; 'as close as possible to the discharge point' moved from quantities to a condition; a DEPENDS_ON relationship binds art. 4.2.5.1.1 (lk-413fa5a9), whose thresholds the first condition restates.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"DEPENDS_ON","target":"lk-413fa5a9-1c88-419b-98a7-c18a45d41197","evidenceIds":["e8","e6","e7"],"note":"Art. 4.2.5.1.1 § 1 decides when the control installation, measuring flume and equipment of the annex are required."}]}
```

## lk-4685d3e2-6614-409c-b846-b42079a864c8

- inputSha256: `6a9f62c83a4b638a7ecf9e56da63f55d013d6708c68210d4347cfbc65afc2fd1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3f691722ff6d3e4d0f7793f9 (context), flemish-vlarem-ii-1995/p-7fddc94ac28e98cde4e68c4b (cited), flemish-vlarem-ii-1995/p-f19c3bab77373071b816d016 (cited), flemish-vlarem-ii-1995/p-78df56ae8cbab3ad7810676c (cited), flemish-vlarem-ii-1995/p-2a55b4f42e840913999887a0 (cited), flemish-vlarem-ii-1995/p-087a5c49bf6c490f8ed15054 (cited), flemish-vlarem-ii-1995/p-9753cbc97ed504100d239091 (cited), flemish-vlarem-ii-1995/p-a3ec13d5761da9cdb814c9cf (context), flemish-vlarem-ii-1995/p-116121ae4662497dbbb3479e (context), flemish-vlarem-ii-1995/p-7c617678c03d143378034239 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4685d3e2-6614-409c-b846-b42079a864c8","kind":"definition","title":"VLAREM II art. 5.2.4.1.7 §§ 1-3 (landfills for inert waste, category 3, version from 8 April 2024): without prejudice to art. 5.2.4.1.2 § 1 (wastes that no landfill may accept), a category 3 landfill of subrubric 2.3.6, a) may receive inert waste as defined in art. 1.1.2 that meets the § 4 criteria, namely waste from construction, demolition, repair and maintenance of buildings, roads, structures and engineering works (except asbestos-containing waste, asphalt, wood, plastics and other synthetics used in construction), excavated material in its natural state from Tertiary or Quaternary deposits (sand, clay, loam, marl, gravel) and other inert waste meeting the § 4 criteria; as a limit on § 1 it may accept only the waste expressly allowed in its environmental permit; waste on the short list of § 3 is deemed to meet the criteria and may be accepted without tests, but on a suspicion of contamination it is tested or refused","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7fddc94ac28e98cde4e68c4b","versionStart":"2024-04-08","quote":"ART. 5.2.4.1.7. (vanaf 2024-04-08)\nCriteria voor stortplaatsen voor inerte afvalstoffen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f19c3bab77373071b816d016","versionStart":"2024-04-08","quote":"§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1 kunnen op een categorie 3 stortplaats als vermeld in subrubriek 2.3.6, a) van de indelingslijst, inerte afvalstoffen, zoals gedefinieerd in artikel 1.1.2 « Definities afvalstoffenverwerking », die voldoen aan de in § 4 vermelde criteria, worden gestort."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f19c3bab77373071b816d016","versionStart":"2024-04-08","quote":"1° afvalstoffen, afkomstig van de bouw, de afbraak, de herstelling en het onderhoud van gebouwen, wegen, constructies en kunstwerken met uitzondering van asbesthoudende afvalstoffen, asfalt, hout, plastiek en andere kunststoffen aangewend in de bouwsector;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f19c3bab77373071b816d016","versionStart":"2024-04-08","quote":"2° afvalstoffen, afkomstig van het uitgraven van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiair of kwartair tijdperk behoren (zand-, klei-, leem, mergel en grindafzettingen);"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f19c3bab77373071b816d016","versionStart":"2024-04-08","quote":"3° andere inerte afvalstoffen die voldoen aan de criteria, vermeld in § 4;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78df56ae8cbab3ad7810676c","versionStart":"2024-04-08","quote":"§ 2. Als beperking op § 1 mogen op een categorie 3 stortplaats slechts die afvalstoffen worden aanvaard die uitdrukkelijk in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn toegelaten."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9753cbc97ed504100d239091","versionStart":"2017-02-23","quote":"§ 1. De volgende afvalstoffen mogen niet op een stortplaats worden aanvaard :\n1° afvalstoffen waarvoor krachtens het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten een stortverbod geldt;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9753cbc97ed504100d239091","versionStart":"2017-02-23","quote":"9° alle andere soorten afvalstoffen die niet voldoen aan de geldende aanvaardingscriteria; het is verboden afvalstoffen te verdunnen of te vermengen uitsluitend om aan de aanvaardingscriteria te voldoen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-087a5c49bf6c490f8ed15054","versionStart":"2017-02-23","quote":"ART. 5.2.4.1.2. (vanaf 2017-02-23)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a55b4f42e840913999887a0","versionStart":"2024-04-08","quote":"§ 3. De afvalstoffen in de navolgende beknopte lijst worden geacht te voldoen aan de criteria, vermeld in de definitie van inerte afvalstoffen van artikel 1.1.2 « Definities afvalstoffenverwerking » en de criteria, vastgesteld in § 4. De afvalstoffen mogen zonder tests op een stortplaats van categorie 3 worden toegelaten."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a55b4f42e840913999887a0","versionStart":"2024-04-08","quote":"In geval van een vermoeden van vervuiling (op grond van ofwel visuele inspectie ofwel kennis van de oorsprong van het afval) dienen tests plaats te vinden of dient het afval te worden geweigerd. Als de in de lijst voorkomende afvalstoffen zo sterk vervuild zijn of zoveel ander materiaal of andere stoffen, zoals metalen, asbest, kunststoffen of chemische stoffen, bevatten dat het risico van de afvalstoffen dermate wordt verhoogd dat ze op stortplaatsen van andere klassen dienen te worden gestort, is aanvaarding ervan op een stortplaats voor inerte afvalstoffen niet toegestaan."}],"actor":{"text":"Operator of a category 3 (inert waste) landfill and, indirectly, a construction company delivering waste to it.","evidenceIds":["e1","e2"]},"action":{"text":"Inert waste as defined in art. 1.1.2 that meets the § 4 criteria may be landfilled on a category 3 landfill.","evidenceIds":["e2"]},"conditions":[{"text":"Construction and demolition waste from buildings, roads, structures and engineering works is listed.","evidenceIds":["e3"]},{"text":"Excavated materials in their natural state are listed only if they come from Tertiary or Quaternary geological deposits (sand, clay, loam, marl and gravel deposits).","evidenceIds":["e4"]},{"text":"Other inert waste meeting the § 4 criteria is also listed (§ 1, 3°).","evidenceIds":["e5"]},{"text":"As a limit on § 1, a category 3 landfill may accept only the waste expressly allowed in its environmental permit for the operation of the classified installation or activity (§ 2).","evidenceIds":["e6"]},{"text":"The permission is without prejudice to art. 5.2.4.1.2 § 1, which lists wastes that may not be accepted on any landfill, among them waste under a landfill ban under the Materials Decree of 23 December 2011 and its implementing decrees, and all other waste that does not meet the applicable acceptance criteria.","evidenceIds":["e2","e7","e8","e9"]},{"text":"Waste on the short list of § 3 is deemed to meet the inert-waste definition and the § 4 criteria and may be accepted on a category 3 landfill without tests; on a suspicion of contamination (from visual inspection or knowledge of the waste's origin) tests are carried out or the waste is refused.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Asbestos-containing waste, asphalt, wood, plastics and other synthetics used in the construction sector are excluded from the construction-waste entry.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.2.4.1.7 is shown in its version 'vanaf 2024-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Paragraph 2 is now a condition. The § 3 short list itself (EURAL codes with restrictions, for example only selected construction and demolition waste), its further § 3 rules (single waste stream, contaminated waste not acceptable, tests where conformity is uncertain) and the § 4 leaching and organic limits were read in part and are not restated here. Only the first and ninth items of the art. 5.2.4.1.2 § 1 list are quoted; the archive shows art. 5.2.4.1.2 in its version from 23 February 2017 and its current force was not checked.","Duty of the landfill operator; a waste producer's own obligations (VLAREMA, soil-movement rules) are outside this passage.","LR5 improvement 2026-12-23: after a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c, CORRECT, MAJOR) and two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be), § 2 (only waste expressly allowed in the permit), the art. 5.2.4.1.2 § 1 reservation, § 1, 3°, subrubric 2.3.6, a) and the § 3 acceptance-without-tests and suspicion-of-contamination rule are now stated as conditions.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-b0457a31-1546-4395-9b54-bfe2aa08497f

- inputSha256: `249e821d6c7ce10fca06bfbb329db4065b0aea70ebe34292973e6fd117dcf04f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e1a937e271eb4082f070f297 (context), flemish-vlarem-ii-1995/p-afccabccf53dbfaff318e710 (cited), flemish-vlarem-ii-1995/p-c9be80d4a82f87227ffcdeb9 (context), flemish-vlarem-ii-1995/p-87c546f5f657a7bfbdd5f52d (context), flemish-vlarem-ii-1995/p-0bf3607738fe4984153fafef (cited), flemish-vlarem-ii-1995/p-22135b35a1b520c65918ddbf (context), flemish-vlarem-ii-1995/p-cf07eeeec4bfe8f8acb5bee5 (context), flemish-vlarem-ii-1995/p-b4dbfe22fa7a2198b2b48bf1 (cited), flemish-vlarem-ii-1995/p-37bd316972335af936c808b0 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7fe55cd0474f3b2d6fe48c65 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-58d80095f69d3ade95b76b0f (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-318b775b2aa503d04fa0bc85 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b0457a31-1546-4395-9b54-bfe2aa08497f","kind":"threshold","title":"VLAREM II annex 1, classification list, rubric 17.4 (version from 3 November 2026): a store (as defined in art. 1.1.2, 8°) of dangerous liquids and solids in packagings of at most 30 litres or 30 kilograms (excluding rubric 48 stores and GHS01 explosive products) is class 3 when the maximum storage lies between 50 kg or 50 l and 5000 kg or 5000 l; only CLP substances and mixtures with at least one hazard pictogram count, and aerosols with a hazard pictogram are classified only under rubric 17.1.1 and, where applicable, 17.2, not under 17.4","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-afccabccf53dbfaff318e710","versionStart":"2026-11-03","quote":"Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0bf3607738fe4984153fafef","versionStart":"2026-11-03","quote":"Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4dbfe22fa7a2198b2b48bf1","versionStart":"2026-11-03","quote":"17.4. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, en producten, gekenmerkt door gevarenpictogram GHS01, in verpakkingen met een inhoudsvermogen van maximaal 30 liter of 30 kilogram, voor zover de maximale opslag begrepen is tussen 50 kg of 50 l en 5000 kg of 5000 l | 3"},{"id":"e4","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt."},{"id":"e5","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :\na) transportvoertuigen;\nb) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;"},{"id":"e6","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-ee0fe76b5c0553a5cfea86c9","versionId":"1533300","versionStart":"2026-12-12","quote":"c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;\nd) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;\ne) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-58d80095f69d3ade95b76b0f","versionId":"1533300","versionStart":"2026-12-12","quote":"Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen."},{"id":"e8","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0bf3607738fe4984153fafef","versionStart":"2026-11-03","quote":"Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2."}],"actor":{"text":"A contractor keeping hazardous liquids or solids with a hazard pictogram in small packagings (for example paints, solvents, sealants, mortars or cleaning products, but not aerosols) in a store as defined in art. 1.1.2, 8°; a store room or site container is one only when it holds more than the daily consumption per 24 hours and is not one of the excluded places.","evidenceIds":["e2","e3","e4","e9"]},"action":{"text":"Classifies the store as class 3 under rubric 17.4 when all products are in packagings of at most 30 l or 30 kg and the maximum storage lies between 50 kg or 50 l and 5000 kg or 5000 l.","evidenceIds":["e3"]},"conditions":[{"text":"Dangerous products are the substances and mixtures referred to in the CLP Regulation; except for rubric 17.2, only those carrying at least one GHS01-GHS09 hazard pictogram on the label or in section 2 of the safety data sheet count.","evidenceIds":["e9","e2"]},{"text":"Packagings hold at most 30 litres or 30 kilograms; maximum storage between 50 kg/l and 5000 kg/l.","evidenceIds":["e3"]},{"text":"The place is a store: a room or place in a building, underground or in the open air where the dangerous products are stored in fixed tanks, movable containers or unpackaged in a quantity exceeding the daily consumption per 24 hours. Art. 1.1.2 gives this definition under its heading on dangerous products and flammable liquids and applies its definitions, unless otherwise provided, to the same terms in other parts of the decree.","evidenceIds":["e4","e7","e8"]}],"exceptions":[{"text":"Stores listed in rubric 48 and products with GHS01 (explosive) are excluded from rubric 17.4.","evidenceIds":["e3"]},{"text":"Aerosols carrying at least one hazard pictogram always fall under rubric 17 but are classified only under rubric 17.1.1 and, where applicable, 17.2, so not under rubric 17.4.","evidenceIds":["e9"]},{"text":"Not a store: transport vehicles; production equipment in which the products are processed, and the pumps and buffer vessels linked to production; shops open to the public selling dangerous products in packagings of at most 30 l or 30 kg (GHS01 products excepted); integrated fuel tanks of stationary engines of at most 2000 l water capacity; fixed tanks of extinguishing or foam agents connected to an extinguishing or sprinkler installation.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"30 l or 30 kg per packaging; 50 and 5000 kg or l in total.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)'. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents), passage p-163d5435da6cc55abca26505, lists this block only as 'Rubriek 16 tot 18.7. (03/11/2026 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text was not read.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","Larger stores or larger packagings fall under rubric 17.3 by hazard pictogram; rubric 17.3 excludes the stores of rubrics 17.1, 17.4 and 48 (same passage as e2; the 17.3 thresholds were read but are not claimed here). Whether a particular site container is a store depends on the art. 1.1.2, 8° definition (more than the daily consumption per 24 hours, none of the excluded places); no container was assessed, and rules on temporary installations were not researched.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Art. 1.1.2 is quoted from its version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12, Codex article version 1533300); the definition of a store and the excluded places read the same in the copy of the version from 3 November 2026 in flemish-vlarem-ii-1995. The definition sits under a heading that names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3; that it governs the term 'opslagplaatsen' in rubric 17.4 rests on the general sentence of art. 1.1.2 (e7) and no contrary provision was found in the rubric.","LR5 improvement 2026-12-23: after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b) and a GPT-6.2 initial review (chatgpt-20261221-context-1016), added the rubric 17 definition of dangerous products (CLP substances and mixtures), the rule that aerosols with a hazard pictogram are classified only under rubric 17.1.1 and, where applicable, 17.2, and the art. 1.1.2, 8° definition of a store with its excluded places; the actor no longer implies that every site container or every packaged product is covered; currency updated from the Codex copy of 13 December 2026.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c

- inputSha256: `2083d135f14de8f036ec3cb8e1ac293ad0453f1ea68f0038880798b469b50416`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-78afe8f1b35fb5ef045aa0f3 (cited), flemish-vlarem-ii-1995/p-40efb4f0aa966d6e8f616849 (cited), flemish-vlarem-ii-1995/p-b40717bc7250153cd987255d (cited), flemish-vlarem-ii-1995/p-4aac447d9d3afb55857db8ca (context), flemish-vlarem-ii-1995/p-02db2e97d81049b9126f7286 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7fe55cd0474f3b2d6fe48c65 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-eabc25d3e1fbb31d3464472f (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-768b93a23df1679a7815870d (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7cecbd5679aef46285dea741 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c","kind":"obligation","title":"Flemish VLAREM II art. 5.6.2.1.5 (fuel dispensing installations for motor vehicles, rubric 6.5): the refuelling stand for group 1 dangerous liquids is always in the open air on the installation's own ground, with a liquid-tight load-bearing floor sloped (with raised edges where needed) so that spilled fuel drains to a collector and is removed as prescribed, and no trenches, crawl spaces or rooms beneath; this does not apply to in-line assembly systems of car plants, where the operator, without prejudice to other rules, takes the required protective measures against fire, explosion and pollution and refuelling takes place above a bund","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40efb4f0aa966d6e8f616849","versionStart":"2015-06-01","quote":"§1. De bevoorradingsstandplaats van de motorvoertuigen voor gevaarlijke vloeistoffen van groep 1 bevindt zich steeds in de open lucht en op het terrein van de inrichting. De vloer van de voormelde standplaats is vloeistofdicht en voldoende draagkrachtig."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40efb4f0aa966d6e8f616849","versionStart":"2015-06-01","quote":"Deze vloer is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gemorste vloeibare brandstoffen afvloeien naar een collector en overeenkomstig de reglementaire bepalingen worden verwijderd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-40efb4f0aa966d6e8f616849","versionStart":"2015-06-01","quote":"Onder de voormelde standplaats mogen geen groeven, kruipkelders of lokalen worden ingericht."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b40717bc7250153cd987255d","versionStart":"2015-06-01","quote":"§2. Paragraaf 1 is niet van toepassing op het “in lijn'” of “lopende band”-systeem van autoassemblagebedrijven waar de nieuwe geassembleerde auto's voor de eerste maal getankt worden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b40717bc7250153cd987255d","versionStart":"2015-06-01","quote":"De brandstofbevoorrading van de motorvoertuigen gebeurt boven een inkuiping teneinde brandverspreiding, bodem- of grondwaterverontreiniging te voorkomen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78afe8f1b35fb5ef045aa0f3","versionStart":"2015-06-01","quote":"ART. 5.6.2.1.5. (vanaf 2015-06-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):\n6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3\n6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B"},{"id":"e8","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;"},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 2”:\na) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en\nb) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;"},{"id":"e10","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-768b93a23df1679a7815870d","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"voertuig\": elk middel van vervoer te land of in de lucht, alsook alle verrijdbaar landbouw- of bedrijfsmaterieel;"},{"id":"e11","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-768b93a23df1679a7815870d","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"motorvoertuig\": elk voertuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b40717bc7250153cd987255d","versionStart":"2015-06-01","quote":"Met behoud van de toepassing van de andere wettelijke of reglementaire bepalingen ter zake treft de exploitant de vereiste beschermingsmaatregelen tegen de risico's van brand, ontploffing en verontreiniging."}],"actor":{"text":"The operator of a classified fuel dispensing installation for motor vehicles. § 1 is worded in the passive and names no addressee; a contractor building the refuelling stand carries it out in practice.","evidenceIds":["e6"]},"action":{"text":"Places the refuelling stand in the open air on the installation's ground with a liquid-tight, sloped floor draining to a collector and nothing built beneath.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies to the refuelling stand for group 1 dangerous liquids.","evidenceIds":["e1"]},{"text":"Group 1 dangerous liquids are CLP flammable liquids of hazard category 1, 2 or 3 with a flash point below 55 °C; GHS02-labelled liquid fuels and petroleum products with a flash point of 55 °C or more are group 2. A fuel with a flash point of 55 °C or more is therefore not group 1 under this definition.","evidenceIds":["e8","e9"]},{"text":"Art. 1.1.2 (general definitions): a vehicle is every means of transport on land or in the air and all mobile agricultural or industrial equipment; a motor vehicle is every vehicle that moves under its own power and is driven by an engine, whatever its fuel.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Not applicable to in-line or assembly-line first refuelling of new cars in car assembly plants; there the operator, without prejudice to the other legal or regulatory provisions on the matter, takes the required protective measures against the risks of fire, explosion and pollution, and the refuelling takes place above a bund to prevent fire spread and soil or groundwater pollution.","evidenceIds":["e4","e12","e5"]}],"quantities":[{"text":"Rubric 6.5 (installations filling the fuel tanks of motor vehicles with liquid hydrocarbons for their own engines): at most 2 dispensing hoses class 3; other installations class 2.","evidenceIds":["e7"]}],"limitations":["Research package rq-ebb1530eb4bac7ff75dc223fea48f096 (flemish-vlarem-ii-1995). Assigned passages p-78afe8f1b35fb5ef045aa0f3, p-b40717bc7250153cd987255d; context passage p-40efb4f0aa966d6e8f616849.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.2.1.5 (version from 1 June 2015) as the current version, with no later or announced future version; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents), passage p-0cc046408e5e280ca499efd1, also lists art. 5.6.2.1.5 only in its version from 1 June 2015 ('(01/06/2015 - ...)'). A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Afdeling 5.6.2 applies to installations under rubric 6.5 of the classification list (art. 5.6.2.1.1 § 1, version from 23 February 2017, context passage p-b7bb40509e778f8fc5bc94f2). Phase-2 follow-up: rubric 6.5 (annex 1, version from 3 November 2026, no later or announced version in Codex on 9 December 2026) and the art. 1.1.2 definitions of groups 1 and 2 are now quoted, from the version from 12 December 2026 (unchanged from the version of 3 November 2026 and the one for 11 December 2026). Rubric 6.5 speaks of motor vehicles ('motorvoertuigen'). Art. 1.1.2 (general definitions, version from 12 December 2026, same wording in flemish-vlarem-ii-1995) defines a vehicle as every means of transport on land or in the air and all mobile agricultural or industrial equipment, and a motor vehicle as every vehicle that moves under its own power and is driven by an engine, whatever its fuel (e10, e11); on that wording self-propelled, engine-driven construction machinery is a motor vehicle. Whether a particular depot pump is classified under rubric 6.5 is not concluded here.","For Flie: a contractor building a refuelling stand or forecourt could hold these features as the office's own checklist for that work order; no computed check.","Phase-2 follow-up: the group definitions resolve the earlier open point on diesel only in part. Petrol is the typical group 1 fuel; a diesel with a flash point of 55 °C or more is group 2 if GHS02-labelled, group 3 if it carries only other CLP pictograms, and otherwise outside the three groups. The flash point of a particular fuel (its label, safety data sheet or product standard) was not checked, so these group 1 rules are not shown to apply to a diesel-only pump.","LR5 improvement 2026-12-23: after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b), added the § 2 sentence that the operator of an assembly-line system takes the required protective measures against fire, explosion and pollution, the art. 1.1.2 definitions of 'voertuig' and 'motorvoertuig' in place of the open point on construction machinery, and the Codex copy of 13 December 2026 to the force check.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."]}
```

## lk-b15f4c20-45c9-40d9-b549-ba80e82ae409

- inputSha256: `bd7b949635498c22552002db2c8010e4adb67d4d167d3d1949244b7b046a9fee`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b40717bc7250153cd987255d (context), flemish-vlarem-ii-1995/p-4aac447d9d3afb55857db8ca (cited), flemish-vlarem-ii-1995/p-5a4a04e8aeeb96b4082e0b5e (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7fe55cd0474f3b2d6fe48c65 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-eabc25d3e1fbb31d3464472f (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-768b93a23df1679a7815870d (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7cecbd5679aef46285dea741 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b15f4c20-45c9-40d9-b549-ba80e82ae409","kind":"threshold","title":"Flemish VLAREM II art. 5.6.2.1.6 (fuel dispensing installations for motor vehicles, rubric 6.5): every fixed tank of a dispensing installation has its own fill pipe; the fill point for group 1 dangerous liquids is, in horizontal projection, at least 2 m from the edge of the group 1 tank, not in a closed or open building, and at least 3 m from any basement and from third-party parcel boundaries","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aac447d9d3afb55857db8ca","versionStart":"2015-06-01","quote":"Elke vaste houder die deel uitmaakt van een verdeelinstallatie voor de bevoorrading van motorvoertuigen wordt voorzien van een eigen vulleiding."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aac447d9d3afb55857db8ca","versionStart":"2015-06-01","quote":"Het vulpunt voor gevaarlijke vloeistoffen van groep 1:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aac447d9d3afb55857db8ca","versionStart":"2015-06-01","quote":"1° bevindt zich in horizontale projectie op ten minste 2 m afstand van de rand van de houder voor gevaarlijke vloeistoffen van groep 1;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aac447d9d3afb55857db8ca","versionStart":"2015-06-01","quote":"2° bevindt zich niet in een gesloten of open gebouw;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aac447d9d3afb55857db8ca","versionStart":"2015-06-01","quote":"3° is gelegen op ten minste 3 m van elke kelderruimte en van de grenzen van de percelen van derden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aac447d9d3afb55857db8ca","versionStart":"2015-06-01","quote":"ART. 5.6.2.1.6. (vanaf 2015-06-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):\n6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3\n6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B"},{"id":"e8","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;"},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 2”:\na) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en\nb) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;"},{"id":"e10","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-768b93a23df1679a7815870d","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"voertuig\": elk middel van vervoer te land of in de lucht, alsook alle verrijdbaar landbouw- of bedrijfsmaterieel;"},{"id":"e11","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-768b93a23df1679a7815870d","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"motorvoertuig\": elk voertuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;"}],"actor":{"text":"The operator of a classified fuel dispensing installation for motor vehicles. The article is worded in the passive and names no addressee; the installer carries it out in practice.","evidenceIds":["e6"]},"action":{"text":"Gives each fixed tank its own fill pipe and places the group 1 fill point at the prescribed distances, outside buildings.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"The own-fill-pipe duty applies to every fixed tank that forms part of the dispensing installation, whatever the liquid; only the fill-point location rules (1° to 3°) are limited to group 1 dangerous liquids.","evidenceIds":["e1","e2"]},{"text":"Group 1 dangerous liquids are CLP flammable liquids of hazard category 1, 2 or 3 with a flash point below 55 °C; GHS02-labelled liquid fuels and petroleum products with a flash point of 55 °C or more are group 2. A fuel with a flash point of 55 °C or more is therefore not group 1 under this definition.","evidenceIds":["e8","e9"]},{"text":"Art. 1.1.2 (general definitions): a vehicle is every means of transport on land or in the air and all mobile agricultural or industrial equipment; a motor vehicle is every vehicle that moves under its own power and is driven by an engine, whatever its fuel.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"Fill point at least 2 m (horizontal projection) from the group 1 tank edge and at least 3 m from any basement and third-party parcel boundaries.","evidenceIds":["e3","e5"]},{"text":"Rubric 6.5 (installations filling the fuel tanks of motor vehicles with liquid hydrocarbons for their own engines): at most 2 dispensing hoses class 3; other installations class 2.","evidenceIds":["e7"]}],"limitations":["Research package rq-ebb1530eb4bac7ff75dc223fea48f096 (flemish-vlarem-ii-1995). Assigned passage p-4aac447d9d3afb55857db8ca.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.2.1.6 (version from 1 June 2015) as the current version, with no later or announced future version; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents), passage p-0cc046408e5e280ca499efd1, also lists art. 5.6.2.1.6 only in its version from 1 June 2015 ('(01/06/2015 - ...)'). A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Afdeling 5.6.2 applies to installations under rubric 6.5 of the classification list (art. 5.6.2.1.1 § 1, version from 23 February 2017, context passage p-b7bb40509e778f8fc5bc94f2). Phase-2 follow-up: rubric 6.5 (annex 1, version from 3 November 2026, no later or announced version in Codex on 9 December 2026) and the art. 1.1.2 definitions of groups 1 and 2 are now quoted, from the version from 12 December 2026 (unchanged from the version of 3 November 2026 and the one for 11 December 2026). Rubric 6.5 speaks of motor vehicles ('motorvoertuigen'). Art. 1.1.2 (general definitions, version from 12 December 2026, same wording in flemish-vlarem-ii-1995) defines a vehicle as every means of transport on land or in the air and all mobile agricultural or industrial equipment, and a motor vehicle as every vehicle that moves under its own power and is driven by an engine, whatever its fuel (e10, e11); on that wording self-propelled, engine-driven construction machinery is a motor vehicle. Whether a particular depot pump is classified under rubric 6.5 is not concluded here.","For Flie: installer checklist item only; no computed check.","Phase-2 follow-up: the group definitions resolve the earlier open point on diesel only in part. Petrol is the typical group 1 fuel; a diesel with a flash point of 55 °C or more is group 2 if GHS02-labelled, group 3 if it carries only other CLP pictograms, and otherwise outside the three groups. The flash point of a particular fuel (its label, safety data sheet or product standard) was not checked, so these group 1 rules are not shown to apply to a diesel-only pump.","LR5 improvement 2026-12-23: after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b), added that the own-fill-pipe duty covers every fixed tank while only the fill-point location rules are limited to group 1, the art. 1.1.2 definitions of 'voertuig' and 'motorvoertuig' in place of the open point on construction machinery, and the Codex copy of 13 December 2026 to the force check.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."]}
```

## lk-b2cc912c-8cf7-4afd-bdc9-3a1344094f0c

- inputSha256: `171d313513f43f21d3463a44cf90197e6047c5d5fb444d16d63aa72a60fbb754`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-dee5b1d0e8aca36fd2252012 (context), flemish-vlarem-ii-1995/p-0a8e787ee861544417c3f013 (cited), flemish-vlarem-ii-1995/p-6062f4fe35b8a4bbcd18f141 (cited), flemish-vlarem-ii-1995/p-8fd9bf1f5938e6455e0a5c59 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b2cc912c-8cf7-4afd-bdc9-3a1344094f0c","kind":"obligation","title":"VLAREM II art. 4.1.6.2 § 2 (version from 23 February 2017): to meet the processing hierarchy of § 1, waste streams that must or can undergo different processing are collected separately or separated mechanically after collection; § 1, without prejudice to other legal provisions, the environmental conditions of the decree and the conditions of the environmental permit, requires that waste is prevented and materials are used more efficiently, and gives preference, for processing other than collection, sorting and transport, in decreasing priority to preparation for re-use, recycling and closed material cycles, other recovery such as energy recovery, and disposal with landfill as the last option","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0a8e787ee861544417c3f013","versionStart":"2017-02-23","quote":"wordt het ontstaan van afvalstoffen voorkomen en wordt aandacht besteed aan een efficiënter en minder milieubelastend gebruik en verbruik van materialen via aangepaste productie- en consumptiepatronen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0a8e787ee861544417c3f013","versionStart":"2017-02-23","quote":"1° de voorbereiding van afvalstoffen voor hergebruik;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0a8e787ee861544417c3f013","versionStart":"2017-02-23","quote":"2° recyclage van afvalstoffen en de inzet van materialen in gesloten materiaalkringlopen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0a8e787ee861544417c3f013","versionStart":"2017-02-23","quote":"3° andere vormen van nuttige toepassing van afvalstoffen, zoals energieterugwinning en de inzet van materialen als energiebron;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0a8e787ee861544417c3f013","versionStart":"2017-02-23","quote":"4° de verwijdering van afvalstoffen, met storten als laatste optie."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6062f4fe35b8a4bbcd18f141","versionStart":"2017-02-23","quote":"§ 2. Om te kunnen voldoen aan de verwerkingshirarchie zoals beschreven in § 1 moeten afvalstromen die een verschillende verwerking dienen te ondergaan of kunnen ondergaan, gescheiden worden opgevangen of na ophaling mechanisch worden gescheiden."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0a8e787ee861544417c3f013","versionStart":"2017-02-23","quote":"Met behoud van de toepassing van andere wettelijke bepalingen, milieuvoorwaarden uit dit besluit of voorwaarden met betrekking tot de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit,"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0a8e787ee861544417c3f013","versionStart":"2017-02-23","quote":"Waar toch afvalstoffen worden voortgebracht, wordt voor de verwerking van die afvalstoffen buiten het ophalen, sorteren en vervoeren, de voorkeur gegeven aan de verwerkingswijzen, hierna in afnemende graad van prioriteit vermeld:"}],"actor":{"text":"The operator of a classified installation or activity that produces waste.","evidenceIds":["e1","e7"]},"action":{"text":"Collects separately, or has mechanically separated after collection, waste streams that must or can be processed differently, so that the processing hierarchy is met.","evidenceIds":["e6"]},"conditions":[{"text":"The hierarchy referred to (§ 1): where waste is produced, preference is given, for processing other than collection, sorting and transport, to the following methods in decreasing priority: preparation for re-use; recycling and closed material cycles; other recovery such as energy recovery and use of materials as an energy source; disposal, with landfill as the last option. § 1 is worded as a preference, not as a fixed sequence for each waste stream.","evidenceIds":["e9","e2","e3","e4","e5"]}],"exceptions":[{"text":"§ 1 applies without prejudice to other legal provisions, the environmental conditions of the decree and the conditions of the environmental permit for the classified installation or activity.","evidenceIds":["e8"]}],"limitations":["Research package rq-8f4beda718ca93cf4f8ba0a754dc463a (flemish-vlarem-ii-1995). Assigned passages p-6062f4fe35b8a4bbcd18f141; context passages p-0a8e787ee861544417c3f013, p-daba1ad11a1c421daa62aa5a.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.1.6.2 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.1.6.2 and art. 3.1.1 (both from 23 February 2017) as current, with no later or future version, and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents), passage p-b94d4cd56622126022d26e9a, lists art. 4.1.6.2 only as '(23/02/2017 - ...)'; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.1.6.2 or art. 3.1.1. The version from 23 February 2017 of art. 4.1.6.2 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 200 (p-1d8017a07c45b1f928431059) only replaces 'milieuvergunningsvoorwaarden' in § 1 by 'voorwaarden met betrekking tot de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit', and states that § 1 was replaced by the decree of 16 May 2014, which is not archived; its art. 188 (p-3f9d82c13f468e2ab004e4d9) rewrites the references in art. 3.1.1 § 1. The decrees that wrote the rest of the wording were not traced in the archive, so that wording still rests on Codex.","§ 1 is a context passage outside the batch (p-0a8e787ee861544417c3f013, no candidate signals); it is cited for the hierarchy that § 2 refers to. Phase 2 (9 December 2026): the detailed sorting duties for business waste, construction and demolition waste included, are in VLAREMA art. 4.3.2 and apply to every waste producer, not only to classified installations; they are proposed in lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0.","For Flie: a yard's waste record could list streams separately; Flie must not decide which streams the law requires to be separated.","LR5 improvement 2026-12-23: after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b), the title now centres on the § 2 separation duty, states § 1 as a preference ('de voorkeur gegeven') for processing other than collection, sorting and transport, and adds the § 1 without-prejudice clause (e8, e9); currency checked in the Codex copy of 13 December 2026.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-government-decree-2015 p-387ffbe2e5bac6820dc98615 (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
6
Wat is de afstand van het nieuwe gebouw tot de dichtstbijzijnde perceelsgrens?
Deze afstand moet minstens 5 meter bedragen.
m
7
Wat is de afstand van het nieuwe gebouw tot het dichtstbijzijnde woongebied in de ruime zin en tot een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied?
Deze afstand moet minstens 30 meter bedragen.
m
8
Tot welke klasse behoort het gebouw op basis van de brandbelasting voor industriegebouwen?
Deze informatie is belangrijk in het kader van de brandwetgeving. Voor industriegebouwen is niet de hoogte van het gebouw bepalend, maar wel de brandbelasting per m², uitgedrukt in MJ/m², zoals bepaald in het koninklijk besluit van 7 juli 1994. Enkel gebouwen van klasse A mogen gemeld worden.
klasse A. De brandbelasting bedraagt minder dan 350 MJ/m².
klasse B. De brandbelasting bedraagt tussen 350 MJ/m² en 900 MJ/m².
klasse C. De brandbelasting bedraagt meer dan 900 MJ/m².
9
Ligt het nieuw gebouw volledig binnen een straal van 50 meter van een hoofdzakelijk vergund of vergund geacht gebouw?
Nee. Het gebouw mag niet gemeld worden.
Ja
```

### flemish-permit-government-decree-2015 p-2c20d1af119d7e54a2d30c57 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Addendum B38 Melding bijgebouwen aangebouwd aan de woning
1
Vul dit addendum in voor elk bijgebouw waarop de melding betrekking heeft.
2
Wat is het nummer van het bijgebouw op de plannen?
3
Heeft de melding betrekking op stabiliteitswerken?
Stabiliteitswerken zijn werken die betrekking hebben op de constructieve elementen van een constructie, zoals:
a) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,
b) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen.
Ja
Nee
4
Waar ligt het bijgebouw?
zijtuin
achtertuin
5
Vul de gegevens van het bijgebouw in.
Grondoppervlakte nieuw aangebouwd bijgebouw
m²
```

### flemish-permit-government-decree-2015 p-1561599049d9d0fc5405ceaf (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
grondoppervlakte bestaande aangebouwde bijgebouwen
m²
volume
m³
hoogste kroonlijsthoogte
m
hoogste nokhoogte
m
afstand tot de dichtstbijzijnde perceelsgrens
m
```

### flemish-permit-government-decree-2015 p-e387591e5451cc6cfed60198 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Addendum B39 Melding: ondergeschikte wooneenheid
1
Heeft de melding betrekking op stabiliteitswerken?
Stabiliteitswerken zijn werken die betrekking hebben op de constructieve elementen van een constructie, zoals:
a) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,
b) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen.
Ja
Nee
2
Waarop heeft de melding betrekking?
zorgwoning in bestaande woning
zorgwoning in bestaand losstaand bijgebouw
zorgwoning in nieuw te plaatsen tijdelijke, verplaatsbare constructie
tijdelijk huisvesten van hetzij asielzoekers en vluchtelingen, hetzij burgers van wie de woning onbewoonbaar is geworden door onvoorziene omstandigheden
3
Wat is de brutovloeroppervlakte van de ondergeschikte wooneenheid (eventuele gemeenschappelijke delen niet meegerekend)?
m²
4
Als de ondergeschikte wooneenheid wordt voorzien in een bestaande woning, wat is dan de brutovloeroppervlakte van de totale woning ?
m²
```

### flemish-permit-government-decree-2015 p-3ca90a8678e074425480184e (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Addendum B40 Units
1
Waarop heeft de aanvraag betrekking?
een te verbouwen unit in een gebouw. Kruis aan wat van toepassing is.
De bestaande unit behoudt dezelfde afmetingen.
De bestaande unit wordt vergroot.
De bestaande unit wordt verkleind.
De bestaande unit wordt gesplitst.
Verbouwen van meerdere units in een gebouw. Kruis aan wat van toepassing is.
Samenvoegen van twee of meer units.
Herverdelen van bestaande units.
Toevoegen van een of meer nieuwe units.
2
Geef de bestaande, bij de werken betrokken unitnummers en hun hoofdfunctie.
Mogelijke hoofdfuncties zijn wonen, detailhandel (winkel), dancing, restaurant en café, kantoorfunctie, dienstverlening en vrije beroepen, land- en tuinbouw in de ruime zin, industrie en bedrijvigheid, dagrecreatie, met inbegrip van sport, verblijfsrecreatie, gemeenschapsvoorzieningen en openbare nutsvoorzieningen, militaire functie.
unitnummer
bestaande hoofdfunctie
3
Geef de nieuwe, bij de werken betrokken unitnummers en hun hoofdfunctie.
unitnummer
```

### vcro-codex p-760ebb2c3759b0a98979d5ce (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Op verzoek van de onteigenende instantie wordt de afdeling Vastgoedtransacties bij de Vlaamse Belastingdienst belast met alle aankopen en onteigeningen van percelen ter uitvoering van de ruimtelijke uitvoeringsplannen.
```

### vcro-codex p-76017944172658422393ecec (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Voor de toepassing van deze titel wordt verstaan onder :
1° bestemmingsvoorschrift : een stedenbouwkundig voorschrift dat is neergelegd in :
a) een gewestplan, in welk geval het betrekking heeft op de omschrijving van de bestemmingsgebieden, in de zin van artikel 1, § 1, tweede lid, van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerpgewestplannen en gewestplannen,
b) een algemeen plan van aanleg, in welk geval het betrekking heeft op de omschrijving van de algemene bestemming van de verschillende delen van het grondgebied voor bewoning, nijverheid, landbouw of enig ander gebruik,
c) een bijzonder plan van aanleg, in welk geval het betrekking heeft op de omschrijving van de gedetailleerde bestemming van de verschillende delen van het grondgebied voor bewoning, nijverheid, landbouw of enig ander gebruik,
d) een ruimtelijk uitvoeringsplan, in welk geval het betrekking heeft op de omschrijving van de bestemming van een gebied overeenkomstig artikel 2.2.5, § 1, eerste lid, 3°;
e) het herkenbare onderdeel van een projectbesluit dat geldt als ruimtelijk uitvoeringsplan, in welk geval het betrekking heeft op de omschrijving van de bestemming van een gebied conform artikel 2.2.5, § 1, eerste lid, 3°;
2° bouwvolume : het bruto-bouwvolume van een constructie en haar fysisch aansluitende aanhorigheden die in bouwtechnisch opzicht een rechtstreekse aansluiting of steun vinden bij het hoofdgebouw, zoals een aangebouwde garage, veranda of berging, gemeten met inbegrip van buitenmuren en dak, en met uitsluiting van het volume van de gebruikelijke onderkeldering onder het maaiveld;
3° constructie : een gebouw, een bouwwerk, een vaste inrichting, een verharding, al dan niet bestaande uit duurzame materialen, in de grond ingebouwd, aan de grond bevestigd of op de grond steunend omwille van de stabiliteit, en bestemd om ter plaatse te blijven staan of liggen, ook al kan het goed uit elkaar genomen worden, verplaatst worden, of is het goed volledig ondergronds;
4° gebouwencomplex : een functioneel geheel bestaande uit fysiek niet met elkaar verbonden gebouwen;
5° handelingen van algemeen belang : door de Vlaamse Regering aangewezen handelingen die betrekking hebben op openbare infrastructuur of openbare wegen, nutsvoorzieningen, infrastructuur op het grondgebied van meerdere gemeenten of infrastructuur ten behoeve of ten bate van de uitoefening van een openbare dienst;
6° herbouwen : een constructie volledig afbreken, of méér dan veertig procent van de buitenmuren van een constructie afbreken, en binnen het bestaande bouwvolume van de geheel of gedeeltelijk afgebroken constructie een nieuwe constructie bouwen;
7° hoofdzakelijk vergund : een vergunningstoestand, waarbij voor de omgevingsvergunning voor stedenbouwkundige handelingen geldt dat:
a) bedrijven en hun constructies slechts hoofdzakelijk vergund zijn indien de voor een normale bedrijfsvoering noodzakelijke constructies vergund of vergund geacht zijn, ook wat de functie betreft,
b) overige constructies slechts hoofdzakelijk vergund zijn indien ten minste negentig procent van het bruto-bouwvolume van de constructie, gemeten met inbegrip van buitenmuren en dak, en met uitsluiting van het volume van de gebruikelijke onderkeldering onder het maaiveld en van de fysisch aansluitende aanhorigheden die in bouwtechnisch opzicht een rechtstreekse aansluiting of steun vinden bij het hoofdgebouw, vergund of vergund geacht is, ook wat de functie betreft;
8° ...;
9° onderhoudswerken : werken, andere dan stabiliteitswerken, die het gebruik van een constructie voor de toekomst ongewijzigd veilig stellen door het bijwerken, herstellen of vervangen van geërodeerde of versleten materialen of onderdelen;
9°/1 publiciteitsinrichting: elk visueel middel en elke constructie, met inbegrip van alle onderdelen ervan en ongeacht het verplaatsbare of tijdelijke karakter ervan, met als doel publiciteitsboodschappen op een vaste plaats kenbaar te maken aan het publiek;
10° rechtens toegelaten bewijsmiddelen : de bewijsmiddelen, vermeld in boek 8, hoofdstuk 3, van het Burgerlijk Wetboek;
11° stabiliteitswerken : werken die betrekking hebben op de constructieve elementen van een constructie, zoals :
```

### vcro-codex p-c803303b139b81db17c3a525 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
a) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,
b) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen;
12° verbouwen : aanpassingswerken doorvoeren binnen het bestaande bouwvolume van een constructie waarvan de buitenmuren voor ten minste zestig procent behouden worden. Het aanbrengen van isolatie aan de buitenzijde van een woning tot een maximum van 26 centimeter wordt beschouwd als aanpassingswerken binnen het bestaande bouwvolume;
13° ...;
14° verkavelen : een grond vrijwillig verdelen in twee of meer kavels om ten minste één van deze kavels te verkopen of te verhuren voor méér dan negen jaar, om er een recht van erfpacht of opstal op te vestigen, of om één van deze overdrachtsvormen aan te bieden, zelfs onder opschortende voorwaarde, zulks met het oog op woningbouw of de oprichting van constructies;
15° verkrot : niet voldoend aan de elementaire eisen van stabiliteit;
16° woning : een goed, vermeld in artikel 1.3, § 1, eerste lid, 66°, van de Vlaamse Codex Wonen van 2021;
17° zonevreemde constructie : hetzij een constructie die niet beantwoordt aan de voor het perceel geldende bestemmingsvoorschriften en die niet gelegen is binnen een minder dan vijftien jaar oude niet-vervallen verkaveling, hetzij een constructie die gelegen is in een reservatiestrook en die niet behoort tot de nutswerken waarvoor de reservatiestrook is afgebakend;
18° zorgwonen: een vorm van wonen waarbij voldaan is aan alle hiernavolgende voorwaarden:
a) in of bij een bestaande hoofdzakelijk vergunde woning wordt één ondergeschikte wooneenheid gecreëerd;
b) de ondergeschikte wooneenheid, vermeld in punt a), wordt gecreëerd met het oog op:
1) de huisvesting van ten hoogste twee personen, waarvan ten minste één persoon 65 jaar of ouder is;
2) de huisvesting van ten hoogste twee personen, waarvan ten minste één persoon die zorgbehoevend is. Een zorgbehoevende persoon is een persoon met een handicap, een persoon die in aanmerking komt voor een zorgbudget voor zwaar zorgbehoevenden, een zorgbudget voor ouderen met een zorgnood of een basisondersteuningsbudget als vermeld in artikel 4, eerste lid, 1°, 2° en 3°, van het decreet van 18 mei 2018 houdende de Vlaamse sociale bescherming, of een persoon die behoefte heeft aan ondersteuning om zich in zijn thuismilieu te kunnen handhaven. De kinderen ten laste van de zorgbehoevende persoon worden niet meegerekend bij het bepalen van het maximum van twee personen;
3) de huisvesting van de zorgverlener als de personen, vermeld in punt 1) of 2), gehuisvest blijven in de hoofdwooneenheid;
c) de eigendom, of ten minste de blote eigendom, op enerzijds de hoofdwooneenheid en anderzijds de ondergeschikte wooneenheid, vermeld in punt a), of de grond waarop die ondergeschikte wooneenheid tijdelijk wordt geplaatst, berust bij dezelfde titularis of titularissen.
```

### vcro-codex p-746cd607c17cbc81827eb641 (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
§ 1. De Vlaamse Regering bepaalt de gevallen waarin de vergunningsplicht voor stedenbouwkundige handelingen vervangen wordt door een verplichte melding van de handelingen. De meldingsplicht kan alleen ingevoerd worden voor vergunningsplichtige stedenbouwkundige handelingen met een tijdelijk karakter.
De meldingsplicht, vermeld in het eerste lid, kan nooit worden ingevoerd voor handelingen in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-5f68d6e509e12ec7bbdb15f5 (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening worden punt 1° en 2° en punt 4° tot en met 9° opgeheven.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-afd5d0d1695cfe9152320d03 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
In hetzelfde besluit worden de volgende artikelen opgeheven:
1° artikel 2 tot en met 4;
2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-da3d76fae107b527d3539c12 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-c3d01c53412c531904c2cdf5 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Artikel 71 en 79 van het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening treden in werking op de datum van de inwerkingtreding van dit besluit.
Dit besluit treedt in werking op 1 maart 2026.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-fdaea196e15016d3124e004a (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-permit-government-decree-2015 p-65f9fb143ed84aa3c02057bb (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
§ 16. Het Directoraat-Generaal Luchtvaart van de Federale Overheidsdienst Mobiliteit en Vervoer wordt om advies verzocht en kan advies verlenen als het voorwerp van de vergunningsaanvraag betrekking heeft op een constructie die een van de hierna vermelde hoogtes overschrijdt :
1° zestig meter boven het maaiveld;
2° een hoogte die per gemeente of per duidelijk omschreven gebied ten opzichte van het maaiveld is bepaald.
Het departement stelt een eenvoudig consulteerbare digitale kaart ter beschikking, op basis van het gezamenlijk ontwerp van het Directoraat-Generaal Luchtvaart en de Defensiestaf. De kaart bepaalt de hoogte, vermeld in het eerste lid, 2°. Die hoogte wordt bepaald zodat de burgerlijke en militaire luchtvaartterreinen, de visuele luchtvaartroutes, de militaire luchtvaartzones en de burgerlijke en militaire luchtvaartinstallaties voor communicatie, navigatie en toezicht zijn beschermd.
```

### flemish-permit-government-decree-2015 p-9b3ae135b61a203066f323f7 (cited by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
§ 17. De ASTRID-veiligheidscommissie, bedoeld in het koninklijk besluit van 25 juli 2008 tot vaststelling van de nadere regels voor de samenstelling en de werking van de ASTRID-veiligheidscommissie en tot precisering van de opdrachten daarvan, wordt om advies verzocht en kan advies verlenen als het voorwerp van de vergunningsaanvraag betrekking heeft op :
1° voor publiek toegankelijke bouw- en infrastructuurwerken waar, omwille van de dagelijkse activiteiten of bijzondere evenementen die er plaats vinden, een toeloop van meer dan 150 mensen te verwachten valt;
2° bouw- en infrastructuurwerken die beschikken over een ondergrondse ruimte, groter dan 25 m2, die voor het publiek toegankelijk is of waarin gevaarlijke stoffen of preparaten in de zin van artikel 1, § 2, van het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan opgeslagen zijn;
3° bouw- en infrastructuurwerken die al dan niet toegankelijk zijn voor het publiek waarvan de grondoppervlakte meer dan 2.500 m2 bedraagt.
```

### flemish-permit-government-decree-2015 p-d76c3121494b946f84900ce7 (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
§ 18. De entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor lucht, verleent advies als aan al de volgende voorwaarden is voldaan:
1° bij de vergunningsaanvraag moet een project-MER gevoegd worden;
2° het voorwerp van de vergunningsaanvraag betreft een van de volgende handelingen:
a) de aanleg of uitbreiding van vliegvelden;
b) de aanleg, verbreding of verlegging van wegen;
c) zeehandelshavens;
d) de bouw of uitbreiding van stadsontwikkelingsprojecten;
e) industrieterreinontwikkeling;
f) de aanleg van themaparken en permanente race- en testbanen;
g) de aanleg van faciliteiten voor de overlading tussen vervoerswijzen en van overladingsstations;
h) spoorlijnen, tramlijnen, waterwegen en andere havens;3° het voorwerp van de vergunningsaanvraag ligt in de adviescontour, zoals bepaald op een eenvoudig consulteerbare digitale kaart, ter beschikking gesteld door de Vlaamse Milieumaatschappij op https://www.vmm.be, zoals geldig op de dag waarop de vergunningsaanvraag wordt ingediend.
```

### dangerous-mixtures-royal-decree-1993-01-11 p-24f469d5646dea0809b2b28c (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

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
Dossiernummer : 1993011150
Naar boven
Naar boven
```

### dangerous-mixtures-royal-decree-1993-01-11 p-6c6f8dcdbdf738d15bd34070 (cited by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Titel
1993025052
11 JANUARI 1993. - Koninklijk besluit tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke [mengsels] met het oog op het op de markt brengen of het gebruik ervan. <KB 2010-02-11/11, art. 26, 012; Inwerkingtreding : 01-03-2010> (NOTA : opgeheven bij KB 2010-02-11/11, art. 27, 012; Inwerkingtreding : 01-06-2015) ;(NOTA : Raadpleging van vroegere versies vanaf 26-10-1995 en tekstbijwerking tot 03-04-2014)
Bron: Volksgezondheid en Leefmilieu
Publicatie: 17 mei 1993
Nummer: 1993025052
bladzijde: 11334
Dossiernummer: 1993-01-11/50
Inwerkingtreding : 17 mei 1993
Opheffing : 1 juni 2015
Deze tekst wijzigt de volgende tekst:
1981000433
12 gearchiveerde versies
18 uitvoeringbesluiten
```

### dangerous-mixtures-royal-decree-1993-01-11 p-4b1d40b5cec457e51411550d (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Inhoudstafel
Definities. <KB 2002-07-17/44, art. 1, 008; Inwerkingtreding : 29-08-2002 en 2004-07-30; zie KB 2002-07-17/44, art. 7>
```

### dangerous-mixtures-royal-decree-1993-01-11 p-1aad9c5ee7160478910e8521 (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Tekst
Definities. <KB 2002-07-17/44, art. 1, 008; Inwerkingtreding : 29-08-2002 en 2004-07-30; zie KB 2002-07-17/44, art. 7>
```

### dangerous-mixtures-royal-decree-1993-01-11 p-adb8c976c0bc35340c762255 (cited by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Artikel 1.<KB 2002-07-17/44, art. 1, 008; Inwerkingtreding : 29-08-2002 en 2004-07-30; zie KB 2002-07-17/44, art. 7> § 1. In dit besluit wordt verstaan onder :
a) " stoffen " : chemische elementen en hun verbindingen, zoals zij voorkomen in natuurlijke toestand of bij de productie ontstaan, met inbegrip van alle additieven die nodig zijn voor het behoud van de stabiliteit van het product en alle onzuiverheden ten gevolge van het productieprocédé, doch met uitzondering van elk oplosmiddel dat kan worden afgescheiden zonder dat de stabiliteit van de stof wordt aangetast of de samenstelling ervan wordt gewijzigd;
b) " [3 mengsels]3 " : mengsels of oplossingen die bestaan uit twee of meer stoffen;
c) " polymeer " : een stof die bestaat uit moleculen welke worden gekenmerkt door een opeenvolging van één of meer soorten monomeereenheden, en die een gewichtsmeerderheid van moleculen bevat die bestaan uit ten minste drie monomeereenheden die op covalente wijze aan ten minste een andere monomeereenheid of andere reactieve stof zijn gebonden en bestaat uit minder dan een gewichtsmeerderheid aan moleculen van hetzelfde molecuulgewicht. Die moleculen moeten over een reeks molecuulgewichten verdeeld zijn, waarbij de verschillen in molecuulgewicht op de eerste plaats het gevolg zijn van verschillen in het aantal monomeereenheden. " Monomeereenheid " in de zin van deze definitie betekent de gereageerde vorm van een monomeer in een polymeer;
d) " op de markt brengen " : het ter beschikking stellen aan derden. Invoer in het douanegebied van de Gemeenschap wordt in de zin van dit besluit beschouwd als op de markt brengen;
e) " wetenschappelijk onderzoek en wetenschappelijke ontwikkeling " : wetenschappelijke proefneming, analyse of chemisch onderzoek in gecontroleerde omstandigheden; dit omvat de bepaling van intrinsieke eigenschappen, prestatie en werkzaamheid, alsmede wetenschappelijke onderzoeksactiviteiten in verband met productontwikkeling;
f) " productiegericht onderzoek en productiegerichte ontwikkeling " : verdere ontwikkeling van een stof waarbij de toepassingsgebieden van de stof worden getest met behulp van proefinstallaties of productie-experimenten;
g) " EINECS " (European Inventory of Existing Commercial Chemical Substances); de Europese inventaris van bestaande chemische handelsstoffen : deze inventaris bevat de definitieve lijst van alle stoffen die geacht worden op 18 september 1981 op de markt van de Gemeenschap voor te komen;
h) " Minister " : de Minister die het leefmilieu onder zijn bevoegdheid heeft of de door hem aangewezen ambtenaar.
[1 i) " Verordening (EG) nr. 1907/2006 " : de Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de vergunningverlening en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen;
j) " Verordening (EG) nr. 1272/2008 " : de Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006.]1
§ 2. " Gevaarlijk " in de zin van dit besluit zijn de volgende stoffen en [3 mengsels]3 :
a) ontplofbare : stoffen en [3 mengsels]3 in vaste, vloeibare, pasta- of gelatineachtige toestand, die ook zonder de inwerking van zuurstof in de lucht exotherm kunnen reageren, hierbij snel gassen ontwikkelen en onder bepaalde (proef)voorwaarden detoneren, snel explosief verbranden of door verhitting bij gedeeltelijke afsluiting ontploffen;
b) oxiderende : stoffen en [3 mengsels]3 die bij aanraking met andere stoffen, met name ontvlambare stoffen, sterk exotherm reageren;
c) zeer licht ontvlambare : stoffen en [3 mengsels]3 in vloeibare toestand met een uiterst laag vlampunt en een laag kookpunt, alsmede gasvormige stoffen en [3 mengsels]3 die bij normale temperatuur en druk aan de lucht blootgesteld kunnen ontbranden;
d) licht ontvlambare :
- stoffen en [3 mengsels]3 die bij normale temperatuur aan de lucht blootgesteld, zonder toevoer van energie, in temperatuur kunnen stijgen en ten slotte kunnen ontbranden, of,
- vaste stoffen en [3 mengsels]3 die na kortstondige inwerking van een ontstekingsbron gemakkelijk kunnen ontbranden en na verwijdering van de ontstekingsbron blijven branden of gloeien, of,
- vloeibare stoffen en [3 mengsels]3 met een zeer laag vlampunt, of,
- stoffen en [3 mengsels]3 die bij aanraking met water of vochtige lucht een gevaarlijke hoeveelheid van zeer licht ontvlambare gassen ontwikkelen;
```

### dangerous-mixtures-royal-decree-1993-01-11 p-b81458d13cd128fab4ef5a90 (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
e) ontvlambare : vloeibare stoffen en [3 mengsels]3 met een laag vlampunt;
f) zeer vergiftige : stoffen en [3 mengsels]3 waarvan reeds een zeer geringe hoeveelheid bij inademing of opneming via de mond of via de huid acute of chronische aandoeningen en zelfs de dood kan veroorzaken;
g) vergiftige : stoffen en [3 mengsels]3 waarvan reeds een geringe hoeveelheid bij inademing of opneming via de mond of via de huid acute of chronische aandoeningen en zelfs de dood kan veroorzaken;
h) schadelijke : stoffen en [3 mengsels]3 die bij inademing of opneming via de mond of via de huid acute of chronische gevaren en zelfs de dood kunnen veroorzaken;
i) bijtende : stoffen en [3 mengsels]3 die bij aanraking met levende weefsels daarop een vernietigende werking kunnen uitoefenen;
j) irriterende : niet-bijtende stoffen en [3 mengsels]3 die bij directe, langdurige of herhaalde aanraking met de huid of de slijmvliezen een ontsteking kunnen veroorzaken;
k) sensibiliserende : stoffen en [3 mengsels]3 die bij inademing of bij opneming via de huid aanleiding kunnen geven tot een zodanige reactie van hypersensibilisatie dat latere blootstelling aan de stof of het [2 mengsel]2 karakteristieke nadelige effecten veroorzaakt;
l) kankerverwekkende : stoffen en [3 mengsels]3 die bij inademing of bij opneming via de mond of via de huid kanker kunnen veroorzaken of de frequentie daarvan doen toenemen;
m) mutagene : stoffen en [3 mengsels]3 die bij inademing of bij opneming via de mond of via de huid erfelijke genetische afwijkingen kunnen veroorzaken of de frequentie daarvan doen toenemen;
n) voor de voortplanting vergiftige : stoffen of [3 mengsels]3 die bij inademing of bij opneming via de mond of via de huid niet-erfelijke afwijkingen bij het nageslacht en/of aantasting van de mannelijke of vrouwelijke voortplantingsfuncties of -vermogens veroorzaken, dan wel de frequentie daarvan doen toenemen;
o) milieugevaarlijke : stoffen en [3 mengsels]3 die, wanneer zij in het milieu terechtkomen, onmiddellijk of na verloop van tijd gevaar voor een of meer milieucompartimenten opleveren of kunnen opleveren.
----------
(1)<KB 2010-02-11/11, art. 11, 012; Inwerkingtreding : 01-03-2010>
(2)<KB 2010-02-11/11, art. 26, 012; Inwerkingtreding : 01-03-2010>
(3)<KB 2010-02-11/11, art. 26, 012; Inwerkingtreding : 01-03-2010>
Doelstellingen en toepassingsgebied. <KB 2002-07-17/44, art. 1, 008; Inwerkingtreding : 29-08-2002 en 2004-07-30; zie KB 2002-07-17/44, art. 7>
```

### reach-clp-implementation-royal-decree-2010-02-11 p-76e0128e0bb3827c8ff8d6dd (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Art. 26. In hetzelfde besluit worden de woorden " preparaat " respectievelijk " preparaten " telkens vervangen door de woorden " mengsel " respectievelijk " mengsels ".
```

### reach-clp-implementation-royal-decree-2010-02-11 p-510a78d6f7f6e0a6d35790d3 (cited by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Art. 27. Hetzelfde besluit wordt opgeheven op 1 juni 2015.
HOOFDSTUK IV. - Opheffingsbepalingen
```

### reach-clp-implementation-royal-decree-2010-02-11 p-3c9390a0ab5bf531d6b14aac (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Art. 28. Opgeheven worden :
1° het koninklijk besluit van 25 februari 1996 tot beperking van het op de markt brengen en van het gebruik van bepaalde gevaarlijke stoffen en preparaten, gewijzigd bij de koninklijke besluiten van 20 maart 2001, 25 oktober 2002, 26 april 2003, 15 maart 2004, 15 juli 2004, 17 februari 2005, 6 juli 2006, 10 november 2006, 14 maart 2007 en 2 november 2007;
2° het koninklijk besluit van 5 oktober 1998 tot beperking van het op de markt brengen en van het gebruik van bepaalde gevaarlijke stoffen en preparaten, gewijzigd bij de koninklijke besluiten van 9 januari 2000, 28 september 2000, 18 juli 2002, 11 juni 2004, 14 maart 2007 en 26 april 2007;
3° het koninklijk besluit van 18 juni 2003 tot beperking van het op de markt brengen en van het gebruik van bepaalde gevaarlijke stoffen en preparaten, gewijzigd bij de koninklijke besluiten van 15 maart 2004 en 9 februari 2007;
HOOFDSTUK V. - Slotbepalingen
```

### reach-clp-implementation-royal-decree-2010-02-11 p-efb2a35bff75b00bebf2845d (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Tekst
HOOFDSTUK I. - Algemene bepalingen
```

### reach-clp-implementation-royal-decree-2010-02-11 p-2a1ce330c2735f9ef5900774 (cited by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Artikel 1. Dit besluit heeft als doel de implementatie in Belgisch recht van de artikelen 31, 139 en 140 van de Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de vergunningverlening en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, en van de artikelen 45, 55, 56 en 60 van de Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006.
HOOFDSTUK II. - Wijzigingen van het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu
```

### reach-clp-implementation-royal-decree-2010-02-11 p-e3241fdf01ea802bdc593ec2 (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Art. 2. In artikel 1 van het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu, ingevoegd bij koninklijk besluit van 13 november 1997, en gewijzigd bij koninklijk besluit van 28 mei 2008, worden volgende wijzigingen aangebracht :
1° in paragraaf 2, 1°, wordt punt b) opgeheven;
2° paragraaf 3 wordt aangevuld met een lid q), luidende :
" q) " Verordening (EG) nr. 1272/2008 " : de Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006. "
```

### eu-clp-regulation-1272-2008 p-01117a3835d78b13debedc44 (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
b) in de kolom „Beperkingsvoorwaarden” van de tabel wordt vermelding 28 als volgt gewijzigd:
i) punt 1, tweede streepje, wordt vervangen door:
— „—
hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens.”;
ii) punt 2, onder d), wordt vervangen door:
„d)
kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen.”.
```

### eu-clp-regulation-1272-2008 p-84cb9aff4dccf35bf40ed49b (cited by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Artikel 60
Intrekking
Richtlijn 67/548/EEG en Richtlijn 1999/45/EG worden met ingang van 1 juni 2015 ingetrokken.
```

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (cited by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Artikel 61
Overgangsbepalingen
1. Tot 1 december 2010 worden stoffen ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 67/548/EEG.
Tot 1 juni 2015 worden mengsels ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 1999/45/EG.
2. In afwijking van artikel 62, tweede alinea, van deze verordening en in aanvulling op de voorschriften van lid 1 van dit artikel, mogen stoffen en mengsels respectievelijk vóór 1 december 2010 en 1 juni 2015 overeenkomstig deze verordening worden ingedeeld, geëtiketteerd en verpakt. In dat geval zijn de etiketterings- en verpakkingsbepalingen van de Richtlijnen 67/548/EEG en 1999/45/EG niet van toepassing.
3. Van 1 december 2010 tot en met 1 juni 2015 worden stoffen zowel overeenkomstig Richtlijn 67/548/EEG als overeenkomstig deze verordening ingedeeld. Zij worden overeenkomstig deze verordening geëtiketteerd en verpakt.
4. In afwijking van artikel 62, tweede alinea, van deze verordening, behoeven stoffen die overeenkomstig Richtlijn 67/548/EEG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 december 2010 op de markt zijn gebracht, tot 1 december 2012 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
In afwijking van artikel 62, tweede alinea, van deze verordening hoeven mengsels die overeenkomstig Richtlijn 1999/45/EG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 juni 2015 op de markt zijn gebracht, tot 1 juni 2017 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
5. Indien een stof of mengsel vóór 1 december 2010 respectievelijk 1 juni 2015 al overeenkomstig Richtlijn 67/548/EEG of Richtlijn 1999/45/EG is ingedeeld, kunnen fabrikanten, importeurs en downstreamgebruikers de indeling van de stof of het mengsel wijzigen met behulp van de omzettingstabel in bijlage VII.
6. De lidstaten kunnen tot 1 december 2011 bestaande en striktere indelings- en etiketteringsstelsels voor in bijlage VI, deel 3, van deze verordening vermelde stoffen handhaven, mits van die indelingen en etiketteringselementen overeenkomstig de vrijwaringsclausule van Richtlijn 67/548/EEG vóór 20 januari 2009 aan de Commissie kennis is gegeven en de lidstaat vóór 1 juni 2009 bij het Agentschap overeenkomstig artikel 37, lid 1, van deze verordening een voorstel voor harmonisering van de betrokken indeling en etikettering indient.
Als voorwaarde geldt dat de Commissie, overeenkomstig de vrijwaringclausule van Richtlijn 67/548/EEG, vóór 20 januari 2009 over het voorstel voor indeling en etikettering nog geen besluit heeft genomen.
Indien het in de eerste alinea bedoelde voorstel voor geharmoniseerde indeling en etikettering niet, dan wel in een gewijzigde vorm, overeenkomstig artikel 37, lid 5, is vermeld in deel 3 van bijlage VI, geldt de in de eerste alinea genoemde vrijstelling niet meer.
▼M37
7. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 van het Europees Parlement en de Raad ( 7 ) tot 1 juli 2028.
8. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 18, lid 3, artikel 31, lid 3, en punt 1.2.1 van bijlage I zoals van toepassing op 9 december 2024 en die vóór 1 januari 2027 in de handel zijn gebracht, is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 (7) uiterlijk op 1 januari 2029.
▼B
```

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Artikel 62
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
VOORSCHRIFTEN VOOR DE INDELING EN ETIKETTERING VAN GEVAARLIJKE STOFFEN EN MENGSELS
Deze bijlage bevat de criteria voor de indeling in gevarenklassen en in onderverdelingen daarvan, alsmede nadere bepalingen voor de toepassing van die criteria.
1. DEEL 1: ALGEMENE BEGINSELEN VOOR DE INDELING EN ETIKETTERING
1.0. Definities
Gas: een stof die
i) bij 50 oC een dampspanning heeft van meer dan 300 kPa (absoluut); of
ii) bij 20 oC volledig gasvormig is bij een standaarddruk van 101,3 kPa;
Vloeistof: een stof die of een mengsel dat
i) bij 50 oC een dampspanning heeft van maximaal 300 kPa (3 bar);
ii) bij 20 oC en een standaarddruk van 101,3 kPa niet volledig gasvormig is;
iii) en een smeltpunt of beginsmeltpunt heeft van 20 oC of minder bij een standaarddruk van 101,3 kPa;
Vaste stof: een stof die of een mengsel dat niet beantwoordt aan de definities van vloeistof of gas.
1.1. Indeling van stoffen en mengsels
1.1.0. Samenwerking om aan de voorschriften van deze verordening te voldoen
```

### eu-clp-regulation-1272-2008 p-8e8b133d626665d0406ae3b0 (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
33. „onderverdeling”: onderscheid binnen gevarenklassen op basis van de blootstellingsroute of de aard van de effecten;
34. „M-factor”: een vermenigvuldigingsfactor. Deze is van toepassing op de concentratie van een stof die ingedeeld is als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1, en die gebruikt wordt om middels de sommatiemethode de indeling te bepalen van een mengsel waarin de stof aanwezig is;
35. „pakket”: het volledige verpakkingsproduct, bestaande uit de verpakking en de inhoud;
36. „verpakking”: een of meer houders en andere onderdelen of materialen die nodig zijn om de inhoud te bevatten en andere veiligheidsfuncties te vervullen;
37. „tussenverpakking”: verpakkingsmiddel tussen de binnenverpakkingen of de voorwerpen en de buitenverpakking;
▼M37
38. “acutetoxiciteitsschattingen”: numerieke waarden die worden gebruikt om stoffen en mengsels in te delen in een van de vier acutetoxiciteitscategorieën op basis van de orale of dermale blootstellingsroute of blootstellingsroute via inademing;
39. “gegevensdrager”: een streepjescode die, een tweedimensionaal symbool dat of een ander medium voor het automatisch identificeren en lezen van gegevens dat met een apparaat kan worden gelezen;
40. “navulling”: handeling waarbij een consument of een professionele gebruiker een verpakking vult met een gevaarlijke stof die of een gevaarlijk mengsel dat door een leverancier wordt aangeboden in het kader van een handelsactiviteit, al dan niet tegen betaling;
41. “navulpunt”: een plaats waar een leverancier gevaarlijke stoffen of mengsels aanbiedt die consumenten of professionele gebruikers door middel van navulling kunnen kopen, ofwel handmatig ofwel door middel van automatische of semi-automatische apparatuur.
▼B
```

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (cited by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Artikel 4
Algemene indelings-, etiketterings- en verpakkingsverplichtingen
1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen.
2. Onverminderd de in lid 1 bedoelde verplichtingen, delen fabrikanten, producenten van voorwerpen en importeurs stoffen die niet op de markt verkrijgbaar zijn in overeenkomstig titel II:
a) indien een stof op grond van artikel 6, artikel 7, lid 1 of lid 5, artikel 17 of artikel 18 van Verordening (EG) nr. 1907/2006 moet worden geregistreerd;
b) indien een stof op grond van artikel 7, lid 2, of artikel 9 van Verordening (EG) nr. 1907/2006 moet worden aangemeld.
▼M37
3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald.
De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof.
Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II.
▼B
4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen.
5. Bij het vervullen van hun verantwoordelijkheden als bedoeld in lid 4, kunnen distributeurs de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald.
6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen.
7. Een mengsel als bedoeld in bijlage II, deel 2, dat een stof bevat die als gevaarlijk is ingedeeld, mag niet in de handel worden gebracht, tenzij het overeenkomstig titel III is geëtiketteerd.
8. Voor de toepassing van deze verordening worden de in bijlage I, punt 2.1, bedoelde voorwerpen ingedeeld, geëtiketteerd en verpakt overeenkomstig de voorschriften voor stoffen en mengsels, voordat zij in de handel worden gebracht.
9. Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsverplichtingen van deze verordening te voldoen.
10. Stoffen en mengsels worden uitsluitend in de handel gebracht indien zij voldoen aan deze verordening.
▼M37
11. Een stof of mengsel wordt alleen in de handel gebracht als een in de Unie gevestigde leverancier die op het etiket wordt vermeld, tijdens een industriële of beroepsactiviteit voldoet aan de voorschriften van deze verordening met betrekking tot de desbetreffende stoffen of het desbetreffende mengsel.
```

### flemish-vlarem-ii-1995 p-50ff4804ab6b4750bdcecfb1 (context by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1, lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 5.30.0.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8dc654b5a70d1805a3779db4 (cited by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1, lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ffc6fab444f0ddab28846390 (cited by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1, lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 2. De bepalingen van dit hoofdstuk zijn niet van toepassing op:
1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
3° beton- en mortelmolens.
```

### flemish-vlarem-ii-1995 p-b9242c87a8c046d2b1ec924e (context by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1, lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 5.30.2.6. (vanaf 2017-02-23)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is het verwerken van nieuw natuurasfalt Trinidad verboden.
```

### flemish-vlarem-ii-1995 p-9458720d0cad6ab57a354a06 (context by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 4. Indien het de opslag betreft van stuivende stoffen in gesloten systemen behorende bij een GPBV-installatie, zijnde een inrichting die in de 4de kolom van de indelingslijst met het symbool X is gekenmerkt, moet ter beperking van de stofemissies :
1° een stofverwijderingsinstallatie worden gebruikt;
2° de emissie van stof van deze stofverwijderingsinstallatie lager zijn dan 10 mg/Nm3.
Deze bepalingen gelden tot 1 juli 2017.
```

### flemish-vlarem-ii-1995 p-2e0c265e7a6e6d00055b3dd8 (cited by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 5. Cementsilo's worden uitgerust met een onderdrukbeveiliging, een overvulbeveiliging en zelfreinigende stoffilters.
BIJLAGE 1.2.2bis. (vanaf 2014-10-02)
...
```

### flemish-vlarem-ii-1995 p-1926c7e0198216170ba35b08 (context by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 2.5.1.1. (vanaf 2014-10-04 tot 2026-12-10)
```

### flemish-vlarem-ii-1995 p-4db4b968761c3ecc9a2c7450 (context by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 5.20.3.10. (vanaf 2014-10-02)
...
```

### flemish-vlarem-ii-1995 p-22c71710b1590a91edb1af78 (cited by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 5.30.0.4. (vanaf 2014-10-02)
```

### flemish-vlarem-ii-1995 p-f778aea22d1344ca81badd64 (context by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 1. ...
```

### flemish-vlarem-ii-1995 p-35bf070b6c2e1ac38e76325c (context by lk-413fa5a9-1c88-419b-98a7-c18a45d41197, lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
ART. 4.2.5.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-654eebffec521060ae1db62e (cited by lk-413fa5a9-1c88-419b-98a7-c18a45d41197, lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
§ 1. Bedrijfsafvalwater van inrichtingen die een maximum hoeveelheid bedrijfsafvalwater van meer dan 2 m3 per dag of 50 m3 per maand of 500 m3 per jaar lozen, moet worden geloosd via een controle-inrichting die alle waarborgen biedt om de kwaliteit van het werkelijk geloosde afvalwater te controleren en die inzonderheid toelaat gemakkelijk monsters van het geloosde water te nemen.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient deze controle-inrichting vanaf de hierna vermelde debieten bovendien te beantwoorden aan de volgende eisen:
- voor debieten > 2 m3/uur of > 20 m3/dag: de plaatsing van een meetgoot (bij voorkeur) volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen of een andere evenwaardige meetmogelijkheid;
- voor debieten > 50 m3/uur (lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat) of > 100 m3/uur (lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat): de plaatsing van debietsmeet- en bemonsteringsapparatuur volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen.
```

### flemish-vlarem-ii-1995 p-8337f0e2d46dbcbea100eb05 (cited by lk-413fa5a9-1c88-419b-98a7-c18a45d41197, lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
§ 2. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient de in § 1 voorgeschreven bemonsteringsapparatuur steeds in werking te zijn volgens de voorschriften van de constructeur, en in die zin dat er te allen tijde een 24-uur debietsproportioneel mengmonster kan worden genomen, om toe te laten de in art. 4.2.6.1. beschreven controlebemonstering uit te voeren.
```

### flemish-vlarem-ii-1995 p-ecd21f57e0dd3937a4ce88d3 (context by lk-413fa5a9-1c88-419b-98a7-c18a45d41197)

```text
§ 3. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden opgelegd dat via de in § 1 bedoelde controle-inrichting geen huishoudelijk afvalwater, koelwater, of hemelwater mag worden afgevoerd.
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-413fa5a9-1c88-419b-98a7-c18a45d41197)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-413fa5a9-1c88-419b-98a7-c18a45d41197)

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

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (context by lk-413fa5a9-1c88-419b-98a7-c18a45d41197)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995 p-8956fdedcd0ea3201b87faf1 (context by lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
* In bijlage 4.1.12. worden met ingang van 1 oktober 2019 de volgende wijzigingen aangebracht:
1° de bepaling
"departement Leefmilieu, Natuur en Energie
Afdeling Milieu-inspectie
Koning Albert II-laan 20 bus 8, 1000 Brussel
Website: www.lne.be"
wordt vervangen door de bepaling
"departement Omgeving
Afdeling Handhaving - Omgevingsinspectie
Koning Albert II-laan 20 bus 8, 1000 Brussel
Website: www.omgevingvlaanderen.be";
2° de woorden "de buitendienst van de afdeling Milieu-inspectie" worden telkens vervangen door "de omgevingsinspectie van de afdeling Handhaving";
3° de woorden "uw buitendienst" worden vervangen door "de omgevingsinspectie van uw provincie";
4° aan punt 2 wordt de volgende bepaling toegevoegd:
" exploitatieadres:";
5° punt 22 wordt vervangen door wat volgt:
Bezorg deze melding aan de omgevingsinspectie van de afdeling Handhaving van de provincie waarin de inrichting gelegen is. U vindt de adressen hieronder.
Afdeling Handhaving Antwerpen Lange Kievitstraat 111-113 bus 62 2018 Antwerpen Tel.: 03 224 64 25 E-mail: omgevingsinspectie.ant@vlaanderen.be | Afdeling Handhaving Vlaams-Brabant Diestsepoort 6 bus 71 3000 Leuven Tel.: 016 66 60 70 E-mail: omgevingsinspectie.vbr@vlaanderen.be
Afdeling Handhaving Limburg Koningin Astridlaan 50 bus 5 3500 Hasselt Tel.: 011 74 26 00 E-mail: omgevingsinspectie.lim@vlaanderen.be | Afdeling Handhaving West-Vlaanderen Koning Albert I-laan 1/2 bus 73 8200 Brugge Tel.: 050 24 79 60 E-mail: omgevingsinspectie.wvl@vlaanderen.be
Afdeling Handhaving Oost-Vlaanderen Koningin Maria Hendrikaplein 70 bus 71 9000 Gent Tel.: 09 276 22 00 E-mail: omgevingsinspectie.ovl@vlaanderen.be
```

### flemish-vlarem-ii-1995 p-b01703d4ebd0ddb668b0d53e (cited by lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
(zie BVR 3 mei 2019, art. 193, I: 1 oktober 2019)".
BIJLAGE 4.2.5.1. (vanaf 2019-10-01)
(artikel 4.2.5.1.1. van titel II van het VLAREM)
A) ALGEMENE BEPALINGEN:
1° De exploitant kiest in functie van de aard van de wijze van lozen van het afvalwater een controle-inrichting in open of in gesloten afvoer die gebouwd en geëxploiteerd wordt volgens een code van goede praktijk en voldoet aan de in deze bijlage gegeven omschrijving.
2° De exploitant is verplicht de hele inrichting in zulkdanige staat te plaatsen en te onderhouden dat de bediening door het controlepersoneel steeds in alle veiligheid kan gebeuren.
3° De hele inrichting, met inbegrip van de monstername-apparatuur, dient vorstvrij opgesteld.
4° De hele inrichting moet toegankelijk zijn voor de toezichthouder en de Vlaamse Milieumaatschappij zodat een monsternametoestel opgesteld kan worden ter hoogte van de meetgoot of de inductieve debietmeter.
B) CONTROLE-INRICHTING BIJ OPEN AFVOER:
De controle-inrichting omvat in dit geval: een meetgoot en in geval de meting van het debiet en andere parameters verplicht is gesteld, tevens meet- en monstername-apparatuur.
Voormelde onderdelen dienen te beantwoorden aan de hierna vermelde veristen.
1° Meetgoot:
De exploitant dient in uitvoering van art. 4.2.5.1.1. in functie van het effectief uurdebiet één van de volgende systemen te installeren:
a) een meetgoot zoals weergegeven in figuur 1 (venturi met parabolische bodem); de afmetingen zijn aangegeven in tabel 1a en tabel 1b;
b) een meetgoot zoals weergegeven in figuur 2 (venturi met vlakke bodem) met afmetingen zoals aangegeven in tabel 2.
Voormeld systeem moet geplaatst worden op de afvoerleiding, zo dicht mogelijk bij het lozingspunt.
Aan de meetgoot moeten binnen een straal van 5 meter volgende voorzieningen voorhanden zijn:
- stromend water;
- 3 tweepolige stopcontacten met aarding voor afname van een electr. voeding van 220 volt wisslestroom (50 Hz), 15 Ampère;
- Een kunstmatige verlichting die een lichsterkte verzekert van tenminste 200 lux.
```

### flemish-vlarem-ii-1995 p-05b7d89811a3d764e95024c0 (cited by lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
2° Meetkamer:
In de nabijheid van de in sub 1° bedoelde meetgoot dient een goed geventileerde, gesloten en gemakkelijk betreedbare meetkamer voorzien die:
a) derwijze is geconstrueerd dat de nodige meet- en monstername-apparatuur erin kan worden opgesteld;
b) afgrendlbaar is;
c) is uitgerust met:
i) stromend water;
ii) tenminste drie tweepolige stopcontacten met aarding voor afname van een elektrische voeding van 220 volt wisselstroom (50 Hz), 15 Ampère;
iii) een kunstmatige verlichting die een lichtsterkte in de meetkamer verzekert van tenminste 200 lux.
3° Meet- en monstername-apparatuur:
a) een debietmeter:
i) die continu een signaal afgeeft dat kan gebruikt worden voor de sturing van de monstername-apparatuur;
ii) waaraan een registratiesysteem is gekoppeld dat naast het ogenblikkelijk debiet eveneens het totaal per uur registreert en 24-uur periodes totaliseert;
iii) waarvan de hoogte-meetelektrode vast is opgesteld in de in sub 1° bedoelde meetput of meetgoot;
iv) die een continu signaal 4-20mA analoog met het geloosde debiet afgeeft, voor aansluiting externe controle-apparatuur;
b) monstername-apparatuur:
i) dat toelaat gedurende tenminste vier dagen autonoom mengmonsters van tenminste 6 liter per dag samen te stellen en dit proportioneel met het debiet van het geloosde afvalwater;
ii) dat de voormelde mengmonsters automatisch plaatst en bewaart in een gekoelde ruimte (maximumtemperatuur 4° C) die afgrendelbaar is;
iii) dat na het beëindigen van de ingestelde monsternamecyclus zichzelf automatisch uitschakelt met uitzondering van het koelsysteem voor de voormelde gekoelde ruimte;
iv) waarbij de aanvoerleiding voor het verzamelen van de monsters in de in sub 1° bedoelde meetput of meetgoot vast is opgesteld, op een zodanige wijze dat zelfs bij zeer laag debiet nog voldoende afvalwater kan overgebracht worden naar de monsternemer; de aanvoerleiding mag voorzien worden van een filter, op voorwaarde dat deze filter derwijze is geconstrueerd dat deeltjes met een diameter kleiner of gelijk aan 2 mm niet tegengehouden worden;
v) dat beveiligd is overeenkomstig het Algemeen Reglement op de Elektrische Installaties (AREI);
```

### flemish-vlarem-ii-1995 p-3e2fb30f90c3006e2632bb96 (context by lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
vi) dat bestand is tegen langdurige nullozingen.
C) Controle-inrichting bij gesloten afvoer:
De controle-inrichting omvat in dit geval de volgende onderdelen: een debietmeetsysteem en, als de meting van andere parameters verplicht is, ook meet- en monstername-apparatuur.
Die onderdelen beantwoorden aan de volgende vereisten:
1° debietmeetsysteem:
Behalve waar aangetoond wordt dat het technisch niet mogelijk is, wordt in een inductieve magnetische debietmeter voorzien:
a) waarvan het meetbereik afgestemd is op het geloosde debiet en de watersnelheid voldoet aan de minimale eisen van de fabrikant;
b) die gekalibreerd en gecontroleerd wordt volgens de code van goede praktijk voor installatie, onderhoud en controle van elektromagnetische debietsmeting van afvalwater. Dat houdt een fabriekskalibratie en minimaal een tweejaarlijkse controle in. Bij een monsternamecampagne in het kader van een afvalwaterheffingzijn een jaarlijkse controle en verzegeling vereist. De exploitant houdt een technisch dossier en een logboek per debietsmeter, conform de voormelde code van goede praktijk, ter inzage voor de toezichthouder en de Vlaamse Milieumaatschappij. Dat technisch dossier en logboek moeten uiterlijk op 1 juli 2020 beschikbaar zijn;
c) waarvan de meetfout van de gecontroleerde debietmeter niet meer dan 5% mag bedragen. Als dat wel het geval is, worden er onmiddellijk corrigerende acties ondernomen. Als de meetfout daarna meer dan 5% bedraagt, wordt er overgegaan tot herkalibratie of vervanging;
d) die voorzien is van een kentekenplaatje met de aanduiding van het debiet dat overeenstemt met 20 mA.
Stroomafwaarts van de inductieve magnetische debietmeter moet een monster van het afvalwater genomen kunnen worden.
In de onmiddellijke omgeving van de inductieve meter, binnen een straal van 5 meter, zijn de volgende voorzieningen voorhanden:
a) stromend water
b) tweepolige stopcontacten met aarding voor de afname van een elektrische voeding van 220 volt wisselstroom (50Hz), 15 ampère
c) een kunstmatige verlichting;
2° meet- en monstername-apparatuur:
a) een debietlogger:
1) die continu een signaal afgeeft dat gebruikt kan worden voor de sturing van de monstername-apparatuur;
2) waaraan een registratiesysteem is gekoppeld dat naast het ogenblikkelijke debiet ook het totaal per uur registreert en 24-uur periodes totaliseert;
b) monstername-apparatuur:
```

### flemish-vlarem-ii-1995 p-3f691722ff6d3e4d0f7793f9 (context by lk-4685d3e2-6614-409c-b846-b42079a864c8)

```text
§ 6. De opslaghandelingen worden zodanig verricht dat schade aan onderdelen die vloeistoffen bevatten of aan onderdelen voor nuttige toepassing en reserveonderdelen voorkomen wordt.
```

### flemish-vlarem-ii-1995 p-7fddc94ac28e98cde4e68c4b (cited by lk-4685d3e2-6614-409c-b846-b42079a864c8)

```text
ART. 5.2.4.1.7. (vanaf 2024-04-08)
Criteria voor stortplaatsen voor inerte afvalstoffen
```

### flemish-vlarem-ii-1995 p-f19c3bab77373071b816d016 (cited by lk-4685d3e2-6614-409c-b846-b42079a864c8)

```text
§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1 kunnen op een categorie 3 stortplaats als vermeld in subrubriek 2.3.6, a) van de indelingslijst, inerte afvalstoffen, zoals gedefinieerd in artikel 1.1.2 « Definities afvalstoffenverwerking », die voldoen aan de in § 4 vermelde criteria, worden gestort.
Het betreft meer bepaald volgende afvalstoffen :
1° afvalstoffen, afkomstig van de bouw, de afbraak, de herstelling en het onderhoud van gebouwen, wegen, constructies en kunstwerken met uitzondering van asbesthoudende afvalstoffen, asfalt, hout, plastiek en andere kunststoffen aangewend in de bouwsector;
2° afvalstoffen, afkomstig van het uitgraven van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiair of kwartair tijdperk behoren (zand-, klei-, leem, mergel en grindafzettingen);
3° andere inerte afvalstoffen die voldoen aan de criteria, vermeld in § 4;
```

### flemish-vlarem-ii-1995 p-78df56ae8cbab3ad7810676c (cited by lk-4685d3e2-6614-409c-b846-b42079a864c8)

```text
§ 2. Als beperking op § 1 mogen op een categorie 3 stortplaats slechts die afvalstoffen worden aanvaard die uitdrukkelijk in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn toegelaten.
```

### flemish-vlarem-ii-1995 p-2a55b4f42e840913999887a0 (cited by lk-4685d3e2-6614-409c-b846-b42079a864c8)

```text
§ 3. De afvalstoffen in de navolgende beknopte lijst worden geacht te voldoen aan de criteria, vermeld in de definitie van inerte afvalstoffen van artikel 1.1.2 « Definities afvalstoffenverwerking » en de criteria, vastgesteld in § 4. De afvalstoffen mogen zonder tests op een stortplaats van categorie 3 worden toegelaten.
Het afval dient uit één enkele stroom (slechts één bron) van één afvaltype te bestaan. Verschillende afvalstoffen op de lijst kunnen te samen worden aanvaard, mits ze van dezelfde bron afkomstig zijn.
In geval van een vermoeden van vervuiling (op grond van ofwel visuele inspectie ofwel kennis van de oorsprong van het afval) dienen tests plaats te vinden of dient het afval te worden geweigerd. Als de in de lijst voorkomende afvalstoffen zo sterk vervuild zijn of zoveel ander materiaal of andere stoffen, zoals metalen, asbest, kunststoffen of chemische stoffen, bevatten dat het risico van de afvalstoffen dermate wordt verhoogd dat ze op stortplaatsen van andere klassen dienen te worden gestort, is aanvaarding ervan op een stortplaats voor inerte afvalstoffen niet toegestaan.
Als niet met zekerheid is vast te stellen dat de afvalstoffen in overeenstemming zijn met de definitie van inerte afvalstoffen van artikel 1.1.2 « Definities afvalstoffenverwerking » en de criteria van § 4 of dat de afvalstoffen niet zijn vervuild, moeten tests plaatsvinden. Daarbij moeten de methoden, vermeld in punt C, worden gebruikt.
EURAL-code | Beschrijving | Restricties
1011 03 | Vezelmateriaal op basis van afvalglas | Alleen zonder organische bindmiddelen
1501 07 | Glasverpakking
1701 01 | Beton | Alleen geselecteerd bouw- en sloopafval (*)
1701 02 | Bakstenen | Alleen geselecteerd bouw- en sloopafval (*)
1701 03 | Tegels en keramiek | Alleen geselecteerd bouw- en sloopafval (*)
1701 07 | Mengsels van beton, bakstenen, tegels en keramiek | Alleen geselecteerd bouw- en sloopafval (*)
1702 02 | Glas
1705 04 | Grond en stenen | Uitgezonderd teelaarde, turf; uitgezonderd grond en stenen afkomstig van vervuilde locaties
1912 05 | Glas
2001 02 | Glas | Alleen gescheiden ingezameld glas
2002 02 | Grond en stenen | Alleen afkomstig van tuin- en parkafval; teelaarde en turf uitgezonderd
(*) Geselecteerd bouw- en sloopafval : met lage concentraties van andere typen materialen (zoals metalen, kunststof, organische stoffen, hout of rubber). De oorsprong van het afval moet bekend zijn.
o Geen bouw- en sloopafval afkomstig van gebouwen vervuild met anorganische of organische gevaarlijke stoffen, bijvoorbeeld vanwege productieprocessen in het gebouw, bodemvervuiling of opslag en gebruik van pesticiden of andere gevaarlijke stoffen, tenzij duidelijk is aangetoond dat het gesloopte gebouw niet ernstig was vervuild.
o Geen bouw- en sloopafval afkomstig van gebouwen die zijn behandeld, bedekt of beschilderd met materialen die aanzienlijke hoeveelheden gevaarlijke stoffen bevatten.
Afvalstoffen die niet in deze lijst voorkomen, moeten aan de tests worden onderworpen die zijn vastgesteld in bijlage 5.2.4.1 om te bepalen of ze voldoen aan de criteria voor afvalstoffen die aanvaardbaar zijn op stortplaatsen van categorie 3 zoals bepaald onder § 4.
```

### flemish-vlarem-ii-1995 p-087a5c49bf6c490f8ed15054 (cited by lk-4685d3e2-6614-409c-b846-b42079a864c8)

```text
ART. 5.2.4.1.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-9753cbc97ed504100d239091 (cited by lk-4685d3e2-6614-409c-b846-b42079a864c8)

```text
§ 1. De volgende afvalstoffen mogen niet op een stortplaats worden aanvaard :
1° afvalstoffen waarvoor krachtens het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten een stortverbod geldt;
2° vloeibare afvalstoffen of afvalstoffen met onvoldoende draagkracht, uitgezonderd :
a) hydraulisch getransporteerde afvalstoffen die gestort worden in functie van de ontwatering ervan, in een daartoe ingericht en vergund ontwateringsbekken al dan niet deel uitmakend van de stortplaats;
b) afvalstoffen in brij- of pasteuze vorm afkomstig van de fysico-chemische immobilisatiebehandeling van afvalstoffen met het oog op de uitharding voor zover die afvalstoffen uitdrukkelijk in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn toegelaten en mits naleving van de daartoe in de vergunning gestelde bijzondere voorwaarden;
3° afvalstoffen die onder de op de stortplaats heersende omstandigheden ontplofbaar, corrosief, oxiderend, licht ontvlambaar of ontvlambaar zijn, zoals omschreven in [het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
4° afvalstoffen die meer dan 0,1% acuut toxische organische stoffen van gevarencategorie 1 en 2 volgens de CLP-verordening bevatten, uitgedrukt op de watervrije afvalstof;
5° ...;
6° afvalstoffen waarvan het percolaat, rekeninghoudend met mogelijke interacties met het percolaat van andere gestorte afvalstoffen, de afsluitlaag of de percolaatdrainage zou kunnen aantasten of de goede werking ervan zou kunnen schaden;
7° ziekenhuisafval en andere klinische afvalstoffen, afkomstig van medische of diergeneeskundige instellingen, die infectueus zijn zoals omschreven in Richtlijn 91/689/EEG (eigenschap H9 van bijlage III), en afvalstoffen behorende tot categorie 14 (bijlage I, deel A) van die Richtlijn;
8° gebruikte banden; deze verbodsbepaling geldt niet voor fietsbanden en banden met een buitendiameter van meer dan 1.400 mm;
9° alle andere soorten afvalstoffen die niet voldoen aan de geldende aanvaardingscriteria; het is verboden afvalstoffen te verdunnen of te vermengen uitsluitend om aan de aanvaardingscriteria te voldoen.
```

### flemish-vlarem-ii-1995 p-a3ec13d5761da9cdb814c9cf (context by lk-4685d3e2-6614-409c-b846-b42079a864c8)

```text
§2. Met behoud van toepassing van de bepalingen van de verordening (EG) nr. 1102/2008 van het Europees Parlement en de Raad van 22 oktober 2008 inzake het verbod op de uitvoer van metallisch kwik en andere kwikverbindingen en - mengsels en de veilige opslag van metallisch kwik kunnen afvalstoffen die, uitgedrukt op de watervrije afvalstof:
1° ...
2° giftige anorganische stoffen bevatten in concentraties groter dan de drempelwaarde waarbij aan mengsels ervan de gevarenklassen en categorieën acute toxiciteit, categorie 1, 2 of 3, specifieke doelorgaantoxiciteit na eenmalige blootstelling categorie 1 of specifieke doelorgaantoxiciteit bij herhaalde blootstelling categorie 1 op basis van de toxicologische eigenschappen van de stoffen (met gevaarsaanduiding H300, H301, H310, H311, H330, H331, H370, of H372) wordt gegeven (verordening 1272/2008 van 16 december 2008), slechts gestort worden met naleving van de volgende voorwaarden:
a) om de risico’s voor mens en milieu tot een strikt minimum te beperken en om aan de geldende aanvaardingscriteria te voldoen, kan het noodzakelijk zijn om de afvalstoffen voor te behandelen zodat de aanwezige giftige verbindingen zo goed mogelijk worden omgelegd naar minder giftige verbindingen, waarbij evenwel de verkregen chemische vorm van het giftig metaal minder uitloogbaar moet zijn;
b) de afvalstoffen worden in zoutcelcondities op een categorie 1-stortplaats gestort, zodat in alle opzichten een nulemissie wordt bereikt. Daaronder wordt verstaan dat de afvalstoffen fysisch worden ingekapseld. Er mag meer bepaald geen enkele emissie optreden door manipulatie van de afvalstoffen, door percolaat of door verspreiding van stof of dergelijke.
```

### flemish-vlarem-ii-1995 p-116121ae4662497dbbb3479e (context by lk-4685d3e2-6614-409c-b846-b42079a864c8)

```text
§ 5. Bij verbranding of meeverbranding van niet-verontreinigd behandeld houtafval geldt bovendien :
1°...;
2° de toezichthouder wordt vooraf op de hoogte gebracht van de datum en de uitvoerder van de periodieke metingen; indien voor kleine en middelgrote stookinstallaties de meting niet kan uitgevoerd worden op het doorgegeven tijdstip, brengt de exploitant de toezichthouder hiervan uiterlijk 24 uren op voorhand op de hoogte;
3° ...;
4° alle meet- en analyseresultaten worden ter inzage gehouden van de toezichthouder. De exploitant registreert, verwerkt en presenteert die resultaten daarbij op zodanige wijze dat de toezichthouder kan nagaan of de vastgestelde voorwaarden en emissiegrenswaarden worden nageleefd;
5° de installatie voldoet aan de emissiegrenswaarden, vermeld in paragraaf 2, als de resultaten van alle meetcycli, na verrekening van de nauwkeurigheid vermeld in artikel 4.4.4.2, § 5, de emissiegrenswaarden niet overschrijden.
```

### flemish-vlarem-ii-1995 p-7c617678c03d143378034239 (context by lk-4685d3e2-6614-409c-b846-b42079a864c8)

```text
§ 4. De grenswaarden voor afvalstoffen die aanvaardbaar zijn op stortplaatsen voor inerte afvalstoffen zijn vastgesteld als volgt :
1° Grenswaarden voor uitloging
De volgende grenswaarden voor uitloging zijn van toepassing op afval dat aanvaardbaar is op stortplaatsen voor inerte afvalstoffen, berekend bij een verhouding vloeistof/vaste stof (L/S) van 10 l/kg voor totale afgifte.
Componenten | L/S = 10 l/kg
| Mg/kg droge stof
As | 0,5
Ba | 20
Cd | 0,04
Crtotaal | 0,5
Cu | 2
Hg | 0,01
Mo | 0,5
Ni | 0,4
Pb | 0,5
Sb | 0,06
Se | 0,1
Zn | 4
Chloride | 800
Fluoride | 10
Sulfaat | 1000 (*)
```

### flemish-vlarem-ii-1995 p-e1a937e271eb4082f070f297 (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
13.3. | opslagplaatsen voor farmaceutische stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van meer dan 10 ton | 2 | T
14. | Fotografische producten (lichtgevoelige films, platen papier enzovoort) inrichtingen voor het vervaardigen van fotografische producten met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | B
15. | Garages, parkeerplaatsen en herstellingswerkplaatsen voor motorvoertuigen Voor de definitie van personenwagen wordt verwezen naar artikel 1, § 2, 44°, van het koninklijk besluit van 15 maart 1968 houdende het algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen. Voor de definitie van bromfietsen en motorfietsen wordt verwezen naar artikel 2.17 en artikel 2.18 van het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg.
15.1. | Al dan niet overdekte ruimte waarin de volgende voertuigen gestald worden:
1° | 3 tot en met 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 3
2° | meer dan 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 2
15.2. | andere werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden) dan de werkplaatsen, vermeld in rubriek 15.3 | 3 | | | | A
15.3. | werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), met gebruik van meer dan:
1° | 10 schouwputten of hefbruggen, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
2° | 4 schouwputten of hefbruggen, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in 1° | 2 | | | | A
15.4. | niet-huishoudelijke inrichtingen voor het wassen van motorvoertuigen en hun aanhangwagens:
1° | volledig gelegen in een industriegebied | 3
2° | volledig of gedeeltelijk gelegen in een ander gebied dan het industriegebied, vermeld in 1°, waarin:
a) | minder dan 10 motorvoertuigen en hun aanhangwagens per dag worden gewassen | 3
```

### flemish-vlarem-ii-1995 p-afccabccf53dbfaff318e710 (cited by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
b) | 10 en meer motorvoertuigen en hun aanhangwagens per dag worden gewassen | 2
15.5. | ...
15.6. | Het al dan niet overdekt stallen van geaccidenteerde voertuigen of van voertuigwrakken waarvan de opslag niet is ingedeeld in de rubriek 2.2.2, d), van:
1° | maximaal 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 3 | | | | A
2° | meer dan 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 2 | | | | B
| Opmerking: Indien meer dan 15 ton voertuigwrakken gestald worden, wordt dit ingedeeld onder rubriek 2.2.2, d).
Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)
16. | Behandelen van gassen
16.1 | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
1° gasraffinaderijen | 1 | M,X | A | M1 | O,S
2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag
3
2
1 | | B | M2
1 | M,X | A | M1 | O,S
3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h
3
2
1 | | A | M2 | B
16.2. | Inrichtingen voor het niet-huishoudelijk scheiden, langs fysische weg, cokesgas uitgezonderd, van: | 1 | | A | P
```

### flemish-vlarem-ii-1995 p-c9be80d4a82f87227ffcdeb9 (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
Uitzondering: membraanstikstofgeneratoren en membraanfilters voor het vullen van banden en voor laboratoriumtoepassingen Opmerking: Onder "gekenmerkt door het gevarenpictogram" wordt verstaan: het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement op het etiket, of het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatiebeleid
1° gassen op basis van de etikettering niet gekenmerkt door een gevarenpictogram GH504 | 3
2° andere gassen dan vermeld in punt 1° en punt 3° | 2
3° Gassen op basis van de etikettering gekenmerkt door het gevarenpictogram GH502 of GH506 | 1 | | A | M2
16.3. | Inrichtingen voor het fysisch behandelen van gassen (samenpersen - ontspannen): Uitzondering: luchtcompressoren tijdelijk ingezet bij wegenis-, bouw- en sloopactiviteiten zijn niet ingedeeld;
1° Koelinstallaties, warmtepompen en airconditioninginstallaties, met een gezamenlijke hoeveelheid van meer dan 2000 ton CO2-equivalent | 1
2° Koelinstallaties, luchtcompressoren, warmtepompen, airconditioninginstallaties, en andere installaties voor het fysisch behandelen van gassen, met uitzondering van inrichtingen die ingedeeld zijn in rubriek 16.9, c), met een geïnstalleerde totale drijfkracht van:
| a) 5 kW tot en met 200 kW | 3
| b) meer dan 200 kW | 2 | T
3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | 1 | | B | M2
2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | 2
Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
1° | 25 tot en met 500 l | 2 | | N
2° | meer dan 500 l | 1 | | N
16.7. | […]
16.8. | […]
```

### flemish-vlarem-ii-1995 p-87c546f5f657a7bfbdd5f52d (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
16.9. | aardgas:
a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
1° | tot en met 1000 m³ | 3
2° | van meer dan 1000 m³ tot en met 10.000 m³ | 2
3° | van meer dan 10.000 m³ | 1 | | A | M2
b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | 1 | E,N | A | M2
c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | 3
d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | 2
e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
1° | tot en met 1000 m3 | 3
2° | van meer dan 1000 m3 tot en met 10.000 m3 | 2
3° | van meer dan 10.000 m3 | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
1° koolstofdioxidestromen afvangen | 1 | N | A | M2
2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | 1 | M,N,X | A | M1
3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | 1 | N,Yk | A | M1
```

### flemish-vlarem-ii-1995 p-0bf3607738fe4984153fafef (cited by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | 3
2° | meer dan 3000 liter tot en met 30.000 liter | 2 | T
3° | meer dan 30.000 liter | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
1° | 300 liter tot en met 1000 liter | 3
2° | meer dan 1000 liter tot en met 10.000 liter | 2 | T
3° | meer dan 10.000 liter | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
1° | tot en met 3000 liter | 3
2° | van meer dan 3000 liter tot en met 10.000 liter | 2 | T
3° | van meer dan 10.000 liter | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
```

### flemish-vlarem-ii-1995 p-22135b35a1b520c65918ddbf (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
1° | meer dan1 kg tot en met 100 kg | 3
2° | meer dan 100 kg tot en met 1 ton | 2 | | | | A
3° | meer dan 1 ton | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
1° | a) | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3
| b) | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | 3
2° | meer dan 20 ton tot en met 500 ton | 2 | | | | A*
3° | meer dan 500 ton | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
1° | 100 kg tot en met 10 ton | 3
2° | meer dan 10 ton tot en met 200 ton | 2 | | | | A
3° | meer dan 200 ton | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
1° | | 50 kg tot en met 2 ton | 3
2° | a) | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | 2 | | | | A
| b) | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | 2 | | | | A*
| c) | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | 2 | | | | A*
3° | a) | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | 1 | | B | M2 | B
```

### flemish-vlarem-ii-1995 p-cf07eeeec4bfe8f8acb5bee5 (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
17.3.5. | giftige vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS06 ( ), met een gezamenlijke opslagcapaciteit van:
1° | a) | 10 kg tot en met 2 ton, als de inrichting volledig is gelegen in industriegebied | 3
| b) | 10 kg tot en met 200 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 2 ton tot en met 5 ton, als de inrichting volledig is gelegen in industriegebied | 2 | | | | A
| b) | meer dan 200 kg tot en met 5 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
| 3° | meer dan 5 ton | 1 | G | B | M2 | B
17.3.6. | schadelijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS07 ( ) met een gezamenlijke opslagcapaciteit van:
1° | a) | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | 3
b) | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 20 ton tot en met 100 ton, als de inrichting volledig is gelegen in industriegebied | 2 | | | | A
| b) | meer dan 2 ton tot en met 100 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | meer dan 100 ton | 1 | | B | M2 | B
17.3.7. | vloeistoffen en vaste stoffen die op lange termijn gevaarlijk zijn voor de gezondheid opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS08 ( ), met een gezamenlijke opslagcapaciteit van:
1° | a) | 100 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | 3
| b) | 100 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 20 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | 2 | | | | A
| b) | meer dan 2 ton tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | meer dan 50 ton | 1 | G | B | M2 | B
17.3.8. | vloeistoffen en vaste stoffen die gevaarlijk zijn voor het aquatisch milieu opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS09 ( ), met een gezamenlijke opslagcapaciteit van:
1° | 100 kg tot en met 2 ton | 3
```

### flemish-vlarem-ii-1995 p-b4dbfe22fa7a2198b2b48bf1 (cited by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
2° | meer dan 2 ton tot en met 200 ton | 2 | | | | A
3° | meer dan 200 ton | 1 | | B | M2 | B
17.4. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, en producten, gekenmerkt door gevarenpictogram GHS01, in verpakkingen met een inhoudsvermogen van maximaal 30 liter of 30 kilogram, voor zover de maximale opslag begrepen is tussen 50 kg of 50 l en 5000 kg of 5000 l | 3
18. | Ontginningen
18.1. | groeven en graverijen, uitgravingen van de industriële winning van steen, zand, grind, klei en dergelijke met een totale, voor winning bestemde oppervlakte:
1° | kleiner dan 1 ha | 2 | N,O,W
2° | van 1 ha en meer | 1 | N,M,O,W | B | M2
18.2. | turfwinning met een terreinoppervlakte van:
1° | kleiner dan 1 ha | 2 | N,O,W
2° | van 1 ha en meer | 1 | N,M,O,W | B | M2
18.3. | winning van mineralen door afbaggering van de zee- of rivierbodem:
| 1° | met een volume van 100.000 m³ per jaar of meer | 1 | N,M,O,W | N
2° | die een aanzienlijke invloed kan hebben op een bijzonder beschermd gebied | 1 | N,M,O,W | N
18.4. | oppervlakte-installaties van bedrijven voor de winning van ertsen, van bitumineuze schisten en van koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | N,M,O,W | B | M2
| (Er kan overlapping zijn met rubriek 1.3, 1.5, 16.9, e), en 16.9, f).)
18.5. | dagbouw in de minerale industrie en steenwinning bij een effectief productieareaal van 25 ha of meer | 1 | N,M,O,W | A | M1
18.6. | ondergrondse winning van vaste koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond, ondergrondse mijnbouw en aanverwante activiteiten | 1 | N,M,O,W | A | M1
18.7. | afgraving van steenkoolterrils | 2 | N,O,W
18.8 | Winning, waaronder behandeling ter plaatse, zoals vergruizen, zeven, verrijking en veredeling, van de volgende ertsen op industriële schaal:
1° bauxiet, chroom, kobalt, koper, goud, ijzer, lood, lithium, mangaan, nikkel, palladium, platina, tin, wolfraam en zink | 1 | N,M,X | A | M1 | O,S
```

### flemish-vlarem-ii-1995 p-37bd316972335af936c808b0 (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
2° overige ertsen | 1 | N | A | M2 | O
Art. Rubriek 19 tot 20.5. (vanaf 2026-11-03)
19. | hout (hout, houtschors, riet, vlas (houtachtig gedeelte), stro of soortgelijke producten): Uitzondering: Het verwerken van hout, houtschors, riet, vlas, stro of soortgelijke producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld.
19.1. | andere fineer-, triplex-, houtvezel- en spaanderplaatfabrieken, van hout en dergelijke, dan de fabrieken, vermeld in rubriek 19.2, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | O
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | O
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
19.2. | vervaardiging van houtvezelplaten en andere platen, hoofdzakelijk samengesteld uit hout en dergelijke, gefabriceerd volgens een nat procedé met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | O
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | O
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
19.3. | inrichtingen voor het mechanisch behandelen en het vervaardigen van artikelen van hout en dergelijke, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (cited by lk-b0457a31-1546-4395-9b54-bfe2aa08497f, lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7fe55cd0474f3b2d6fe48c65 (cited by lk-b0457a31-1546-4395-9b54-bfe2aa08497f, lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
a) de erin geplaatste houder(s) zich beneden het peil van de belendende grond bevindt(en) zodanig dat het bovenste gedeelte van de houder(s) op ten minste 50 cm onder vermeld peil is gelegen;
b) geen grondwater in de groeve kan terechtkomen;
c) geen hemelwater in de groeve kan terechtkomen of indien de groeve niet is afgedekt, deze is uitgerust met een systeem dat toelaat het water te verwijderen, nadat is vastgesteld dat hierin geen van de opgeslagen producten aanwezig is;
- "permanent lekdetectiesysteem": een bestendig aanwezig systeem dat toelaat op een gemakkelijke manier lekken vast te stellen;
- "tankenpark": een verzameling van één of meer bovengrondse houders binnen één inkuiping en met een totale capaci-teit van meer dan 250 m3;
- "erkend technicus": milieudeskundige, erkend in de discipline verwarmingsinstallaties die gevoed zijn met vloeibare brandstof, in het bezit van een geldig en erkend attest inzake de controle en het onderhoud van stookolietanks als bedoeld in artikel 6.5.6.3;
- "bevoegd deskundige": een aan een inrichting verbonden deskundige waarvan de bevoegdheid voor de bouw, beveili-ging, onderhoud en controle van houders, leidingen en toebehoren overeenkomstig bijlage 5.17.8. bij dit besluit door de afdeling, bevoegd voor erkenningen is aanvaard;
- "benzine": een aardoliederivaat, met of zonder additieven, met een volgens de Reidmethode bepaalde dampdruk van 27,6 kilopascal of meer, dat voor gebruik als brandstof voor motorvoertuigen is bestemd, met uitzondering van vloeibaar petroleumgas (LPG);
- "mobiele tank": een over de weg, per spoor of over het water vervoerde houder met uitzondering van zeeschepen die wordt gebruikt voor de overbrenging van gevaarlijke vloeistoffen;
- « schip » : een binnenschip als gedefinieerd in artikel 1.01 van bijlage II van het koninklijk besluit van 19 maart 2009 betreffende de technische voorschriften voor binnenschepen;
- "verdeelinstallatie": een installatie waar gevaarlijke vloeistoffen overgeladen worden van een vaste houder naar een mobiele tank of naar verplaatsbare recipinten;
- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;
- “gevaarlijke vloeistoffen van groep 2”:
a) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en
b) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;
- “gevaarlijke vloeistoffen van groep 3”: vloeistoffen gekenmerkt door minstens één gevarenpictogram volgens de CLP-verordening, andere dan gevaarlijke vloeistoffen van groep 1 en groep 2;
- “erkende stookolietechnicus”: erkende stookolietechnicus, zoals vermeld in artikel 6, 2°, d) van het VLAREL
Beheersing van de uitstoot van vluchtige organische stoffen (VOS) (afdeling 5.17.4)
-"damp, benzinedamp" : een gasvormige, uit benzine vervluchtigende verbinding;
- "opslaginstallatie": één of meerdere vaste houders die op een terminal voor de opslag van benzine wordt gebruikt;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-58d80095f69d3ade95b76b0f (cited by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-318b775b2aa503d04fa0bc85 (context by lk-b0457a31-1546-4395-9b54-bfe2aa08497f)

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

### flemish-vlarem-ii-1995 p-78afe8f1b35fb5ef045aa0f3 (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c)

```text
ART. 5.6.2.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-40efb4f0aa966d6e8f616849 (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c)

```text
§1. De bevoorradingsstandplaats van de motorvoertuigen voor gevaarlijke vloeistoffen van groep 1 bevindt zich steeds in de open lucht en op het terrein van de inrichting. De vloer van de voormelde standplaats is vloeistofdicht en voldoende draagkrachtig. Deze vloer is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gemorste vloeibare brandstoffen afvloeien naar een collector en overeenkomstig de reglementaire bepalingen worden verwijderd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Onder de voormelde standplaats mogen geen groeven, kruipkelders of lokalen worden ingericht.
```

### flemish-vlarem-ii-1995 p-b40717bc7250153cd987255d (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
§2. Paragraaf 1 is niet van toepassing op het “in lijn'” of “lopende band”-systeem van autoassemblagebedrijven waar de nieuwe geassembleerde auto's voor de eerste maal getankt worden. Met behoud van de toepassing van de andere wettelijke of reglementaire bepalingen ter zake treft de exploitant de vereiste beschermingsmaatregelen tegen de risico's van brand, ontploffing en verontreiniging. De brandstofbevoorrading van de motorvoertuigen gebeurt boven een inkuiping teneinde brandverspreiding, bodem- of grondwaterverontreiniging te voorkomen.
```

### flemish-vlarem-ii-1995 p-4aac447d9d3afb55857db8ca (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
ART. 5.6.2.1.6. (vanaf 2015-06-01)
Elke vaste houder die deel uitmaakt van een verdeelinstallatie voor de bevoorrading van motorvoertuigen wordt voorzien van een eigen vulleiding.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Het vulpunt voor gevaarlijke vloeistoffen van groep 1:
1° bevindt zich in horizontale projectie op ten minste 2 m afstand van de rand van de houder voor gevaarlijke vloeistoffen van groep 1;
2° bevindt zich niet in een gesloten of open gebouw;
3° is gelegen op ten minste 3 m van elke kelderruimte en van de grenzen van de percelen van derden.
```

### flemish-vlarem-ii-1995 p-02db2e97d81049b9126f7286 (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c)

```text
ART. 5.6.2.1.4. (vanaf 2015-06-01)
Het bevoorraden van eender welk voertuig gebeurt slechts na het stilleggen van de motoren van dit voertuig.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | | | | | | | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
6.1. | 1° | a) | | | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | | | 3 | | | | O
6.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3 | | | | O
6.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 2 | T | | | A
6.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | T | | | A
6.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 1 | T | B | M2 | A
6.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
6.2. | 1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
6.2. | 1° | a) | | | maximaal 2,5 ha | | | 2 | | | | O
6.2. | 1° | b) | | | meer dan 2,5 ha | | | 1 | | B | M2 | A
6.2. | 2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
6.2. | 2° | a) | | | maximaal 10 ha | | | 2 | | | | O
6.2. | 2° | b) | | | meer dan 10 ha | | | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3
| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3
6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
7.1. | 1° | tot en met 1000 ton | | | | | | 3 | | | | B
7.1. | 2° | van meer dan 1000 ton tot en met 10.000 ton | | | | | | 2 | G | | | B
7.1. | 3° | van meer dan 10.000 ton | | | | | | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
7.11. | 1° | organisch-chemische producten, zoals:
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
7.11. | | a) | | | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | zwavelhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | fosforhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | f) | | | halogeenhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | g) | | | Organometaalverbindingen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | h) | | | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | i) | | | synthetische rubber | | | 1 | G,M,X | A | M1 | B,S
7.11. | | j) | | | kleurstoffen en pigmenten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | k) | | | tensioactieve stoffen en tensiden | | | 1 | G,M,X | A | M1 | B,S
7.11. | 2° | anorganisch-chemische producten, zoals:
7.11. | | a) | | | van gassen, zoals ammoniak, chloor of chloorwaterstof, fluor of fluorwaterstof, kooloxiden, zwavelverbindingen, stikstofoxiden, waterstof, zwaveldioxide, carbonylchloride | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | van zuren, zoals chroomzuur, fluorwaterstofzuur, fosforzuur, salpeterzuur, zoutzuur, zwavelzuur, oleum, zwaveligzuur | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | van basen, zoals ammoniumhydroxide, kaliumhydroxide, natriumhydroxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | van zouten, zoals ammoniumchloride, kaliumchloraat, kaliumcarbonaat, natriumcarbonaat, perboraat, zilvernitraat | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | van niet-metalen, metaaloxiden of andere anorganische verbindingen, zoals calciumcarbide, silicium, siliciumcarbide, titaandioxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | 3° | fosfaat-, stikstof- of kaliumhoudende meststoffen (enkelvoudige of samengestelde meststoffen) | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 4° | farmaceutische producten met inbegrip van tussenproducten | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 5° | explosieven | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4eedb8a127291e7d94c33c59 (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
-"overslaginstallatie": het geheel van leidingen, pompen, laadarmen, tellers en injectiesystemen op een terminal of in een verdeelinstallatie - met uitzondering van de ermee verbonden opslaginstallatie(s) - waardoor benzine in mobiele tanks kan worden geladen en overgeslagen; overslaginstallaties voor tankwagens omvatten één of meer laadportalen;
- "laadportaal": een constructie op een terminal waarmee te allen tijde benzine in een tankwagen kan worden geladen;
- "terminal": een geheel van voorzieningen omvattende opslaginstallaties, overslaginstallaties en alle toebehoren, die voor de opslag en het laden of overslaan van benzine in tankwagens, tankwagons of schepen wordt gebruikt;
- "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie waarvan de exploitatie op 1 augustus 1995 is vergund of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op deze datum in behandeling was;
- "nieuwe opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie die niet beantwoordt aan de criteria van een "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie";
- "doorzet": de in de vermelde referentiejaren gemeten grootste totale jaarlijkse hoeveelheid benzine die vanuit of via de opslag- of overslaginstallatie van een terminal of van een verdeelinstallatie wordt overgeslagen in mobiele tanks;
- "dampterugwinningseenheid": een installatie voor de terugwinning van benzine uit damp, met inbegrip van eventuele buffertanksystemen van een terminal;
- "streefreferentiewaarde": het richtsnoer dat is vastgesteld voor de algemene beoordeling van de overeenstemming met de technische voorschriften in de bijlagen en dat niet bedoeld is als een grenswaarde waaraan de prestaties van afzonderlijke installaties, terminals en verdeelinstallaties voor benzine zullen worden afgemeten;
- "voorlopige dampopslag": de voorlopige dampopslag in een houder met vast dak op een terminal voor latere overbrenging naar en terugwinning op een andere terminal; de overbrenging van damp van de ene naar de andere opslaginstallatie op een terminal wordt niet beschouwd als voorlopige dampopslag zoals in dit besluit gedefinieerd;
-"fase II-benzinedampterugwinningssysteem" : apparatuur die bestemd is om benzinedamp die uit de brandstoftank van een motorvoertuig ontsnapt tijdens het tanken in een benzinestation, terug te winnen, en waarmee die benzinedamp naar een opslagtank bij het benzinestation wordt gevoerd of weer naar de benzinepomp om te worden verkocht;
- onafhankelijk opslagdepot : inrichting waar enkel opslagtanks gebruikt worden voor de tijdelijke opslag van gevaarlijke producten in opdracht van derden, die noch het product, noch de grondstof zijn van of voor een procesinstallatie van dezelfde exploitant;
- "benzinestation" : een installatie waar brandstoftanks van motorvoertuigen met benzine uit vaste opslagtanks worden gevuld;
- "bestaand benzinestation" : een benzinestation waarvoor de eerste omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend vóór 1 januari 2012;
- "nieuw benzinestation" : een benzinestation waarvoor de eerst omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend op of na 1 januari 2012;
- "uitgebreid gerenoveerd benzinestation" : een benzinestation waarvan de infrastructuur, namelijk de tanks en de leidingen, sterk wordt gewijzigd of vernieuwd;
- "benzinedampafvangrendement" : de hoeveelheid benzinedamp die door het fase II-benzinedampterugwinningssysteem is afgevangen, vergeleken met de hoeveelheid benzinedamp die in de atmosfeer zou zijn uitgestoten zonder een dergelijk systeem, uitgedrukt als percentage;
- "damp-benzineverhouding" : de verhouding tussen het volume bij atmosferische druk van benzinedamp die door een fase II-benzinedampterugwinningssysteem loopt en het volume van de geleverde benzine;
- "automatisch bewakingssysteem" : een bewakingssysteem dat storingen in het juiste functioneren van het fase II-benzinedampterugwinningssysteem en in het automatische bewakingssysteem zelf automatisch opspoort, dat storingen aan de benzinestationhouder meldt en dat de benzinetoevoer naar de defecte pomp automatisch stopt als de storing niet binnen de zeven kalenderdagen is verholpen;
- "debiet" : de totale jaarlijkse hoeveelheid benzine die uit mobiele tanks aan een benzinestation wordt geleverd;
DEFINITIES LICHTHINDER (Hoofdstukken 4.6. en 6.3.)
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-eabc25d3e1fbb31d3464472f (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-768b93a23df1679a7815870d (cited by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7cecbd5679aef46285dea741 (context by lk-b0f630f4-581d-4cc2-a15c-c9a891a8266c, lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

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

### flemish-vlarem-ii-1995 p-5a4a04e8aeeb96b4082e0b5e (context by lk-b15f4c20-45c9-40d9-b549-ba80e82ae409)

```text
ART. 5.6.2.2.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-dee5b1d0e8aca36fd2252012 (context by lk-b2cc912c-8cf7-4afd-bdc9-3a1344094f0c)

```text
ART. 4.1.6.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0a8e787ee861544417c3f013 (cited by lk-b2cc912c-8cf7-4afd-bdc9-3a1344094f0c)

```text
§1. Met behoud van de toepassing van andere wettelijke bepalingen, milieuvoorwaarden uit dit besluit of voorwaarden met betrekking tot de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het ontstaan van afvalstoffen voorkomen en wordt aandacht besteed aan een efficiënter en minder milieubelastend gebruik en verbruik van materialen via aangepaste productie- en consumptiepatronen. Waar toch afvalstoffen worden voortgebracht, wordt voor de verwerking van die afvalstoffen buiten het ophalen, sorteren en vervoeren, de voorkeur gegeven aan de verwerkingswijzen, hierna in afnemende graad van prioriteit vermeld:
1° de voorbereiding van afvalstoffen voor hergebruik;
2° recyclage van afvalstoffen en de inzet van materialen in gesloten materiaalkringlopen;
3° andere vormen van nuttige toepassing van afvalstoffen, zoals energieterugwinning en de inzet van materialen als energiebron;
4° de verwijdering van afvalstoffen, met storten als laatste optie.
```

### flemish-vlarem-ii-1995 p-6062f4fe35b8a4bbcd18f141 (cited by lk-b2cc912c-8cf7-4afd-bdc9-3a1344094f0c)

```text
§ 2. Om te kunnen voldoen aan de verwerkingshirarchie zoals beschreven in § 1 moeten afvalstromen die een verschillende verwerking dienen te ondergaan of kunnen ondergaan, gescheiden worden opgevangen of na ophaling mechanisch worden gescheiden.
```

### flemish-vlarem-ii-1995 p-8fd9bf1f5938e6455e0a5c59 (context by lk-b2cc912c-8cf7-4afd-bdc9-3a1344094f0c)

```text
ART. 4.1.6.3. (vanaf 2017-02-23)
Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moeten de definitief door de exploitant buiten bedrijf gestelde installaties of onderdelen ervan, binnen de 36 maanden na de buitengebruikstelling zo zijn aangepast dat schade aan het milieu of hinder uitgesloten zijn.
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-b2cc912c-8cf7-4afd-bdc9-3a1344094f0c)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-b2cc912c-8cf7-4afd-bdc9-3a1344094f0c)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-b2cc912c-8cf7-4afd-bdc9-3a1344094f0c)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

