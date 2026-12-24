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
  "seconds": 11.6,
  "detail": "run by the remote factory executor at 5c6d7bce0d3a06f4c5e78dd56f4c8ebcbe383e82"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.9,
  "detail": "run by the remote factory executor at 5c6d7bce0d3a06f4c5e78dd56f4c8ebcbe383e82"
 }
]
```

## lk-1d464a31-d961-4a1a-bb96-94b8707180e4

- inputSha256: `b447668ac30c7223ef3a241e029f4b5bed63be878589dea3e97e60f22a1b9294`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-2ec43794bc4c2929648b4bcb (context), wage-protection-act-1965/p-2463e37a1f35e143bfa7c2ef (cited), wage-protection-act-1965/p-18ec40f5ac68970a4e5c5856 (cited), wage-protection-act-1965/p-e5064abaf3bc68fe3275e1cd (context), wage-protection-act-1965/p-60af25f9313e0b864898ba9a (cited), wage-protection-act-1965/p-3f69170cd77c1eb8dee69627 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1d464a31-d961-4a1a-bb96-94b8707180e4","kind":"prohibition","title":"Wage Protection Act arts. 19 and 20: work measured by length, area or volume for pay must use legal units and calibrated instruments (related: the worker's separate art. 22 right to supervise the measuring)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-2463e37a1f35e143bfa7c2ef","quote":"Wanneer bij het meten van de arbeid der werknemers voor de bepaling van hun loon gebruik wordt gemaakt van lengte-, vlakte-, inhouds- of volume-eenheden"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-2463e37a1f35e143bfa7c2ef","quote":"is het verboden andere eenheden te bezigen dan die welke zijn vastgesteld bij of krachtens de wet betreffende de meeteenheden, de meetstandaarden en de meetwerktuigen."},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-2463e37a1f35e143bfa7c2ef","quote":"worden de gebezigde meetwerktuigen geijkt en voorzien van merken of tekens, of zijn zij vergezeld van getuigschriften ten bewijze van die ijking."},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-18ec40f5ac68970a4e5c5856","quote":"voor bepaalde bedrijfstakken het gebruik van bijzondere meetwerktuigen opleggen."},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-60af25f9313e0b864898ba9a","quote":"heeft de werknemer altijd het recht toezicht uit te oefenen op het meten, het wegen of elke andere verrichting dienend om de hoeveelheid of de hoedanigheid van de verrichte arbeid vast te stellen"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-18ec40f5ac68970a4e5c5856","quote":"kan de Koning, na advies van de Nationale Arbeidsraad:"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-18ec40f5ac68970a4e5c5856","quote":"voor bepaalde bedrijfstakken het gebruik verbieden van meeteenheden die niet behoren tot het wettelijk stelsel van de meeteenheden;"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-18ec40f5ac68970a4e5c5856","quote":"de ijking voor andere dan de in artikel 19 vermelde meetwerktuigen, alsook het aanbrengen van merken of tekens of het afgeven van getuigschriften ten bewijze van die ijking voorschrijven;"}],"actor":{"text":"The employer measuring work to determine pay.","evidenceIds":["e1"]},"action":{"text":"Uses only the legal units of length, area or volume and calibrated, marked or certified measuring instruments.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"After the advice of the National Labour Council, the King may forbid non-legal units in certain sectors, require calibration (with marks or certificates) of measuring instruments other than those of art. 19, a power the text does not limit to certain sectors, and impose special measuring instruments in certain sectors (art. 20, first paragraph, a) to c)).","evidenceIds":["e6","e7","e8","e4"]},{"text":"Related right outside this obligation, not a condition of it (art. 22, a separate entitlement of the worker): notwithstanding any contrary agreement, the worker always has the right to supervise measuring, weighing or any other operation that fixes the quantity or quality of the work and thus his pay.","evidenceIds":["e5"]}],"limitations":["Research package rq-59e05b1e3dc5ec1312d0a7346129545a; passages cited: p-18ec40f5ac68970a4e5c5856, p-2463e37a1f35e143bfa7c2ef, p-60af25f9313e0b864898ba9a; p-60af25f9313e0b864898ba9a is context.","Art. 22 (p-60af25f9313e0b864898ba9a) is context. Royal decrees under art. 20 were not read.","For Flie: if piece-rate or quantity-based pay (for example square metres laid) were recorded, quantities would need legal units and the worker must be able to see and check them.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: art. 19 refers to 'de wet betreffende de meeteenheden, de meetstandaarden en de meetwerktuigen' (Act of 16 June 1970). The archived Code of Economic Law (economic-law-code-2013) now holds rules on that subject in Book VIII, Title 3 'Meeteenheden, de meetstandaarden en de meetinstrumenten' (p-29b3af118963a63f11f3e09d; legal units from art. VIII.33, p-3458c48457d4a016209ff052; calibrated instruments in economic transactions, art. VIII.43, p-c45d9e905b01434f78c75416). Whether the Act of 16 June 1970 was repealed and whether art. 19 now points to Book VIII was not found in the archive and stays unknown. Art. 21 (p-e5064abaf3bc68fe3275e1cd: the operations of arts. 19 and 20 are carried out by those who enforce that act) is not recorded.","LR5 improvement 2026-12-11: the art. 22 supervision right has a different actor (the worker) and is not a condition of the art. 19 and 20 duties; the title and the condition now mark it as a related right outside this obligation. It was not split into its own entitlement record; no archived record states it separately."]}
```

## lk-20cffc52-5887-45ff-84c7-ec9fce35f550

- inputSha256: `7ba75e1f63ff2a7df25e271f729035ff8ce803c0577a0cb29545431502883b62`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-9980687cec1f2040c117d7ca (context), welfare-act-1996/p-4ebbb5d030129a22cc5405a5 (cited), welfare-act-1996/p-a9b5ab0a6dfc922d600c3bd7 (cited), welfare-act-1996/p-38800c82a51751affcca50c9 (context), welfare-act-1996/p-d69d4f9dff0449e2d535919f (context), welfare-act-1996/p-b5b30a3430e48f925edb56d3 (cited), welfare-act-1996/p-caf16be21a8675f3b111cbbd (context), welfare-act-1996/p-e2ae8ef631628a7b1a0b7977 (context), welfare-act-1996/p-a347347c8f07235fd9b73c56 (cited), welfare-act-1996/p-34dec4539801f05026207b0c (context), welfare-act-1996/p-95ec4dea753830ad44beb6ad (context), welfare-act-1996/p-39fcd8bccb18fe1c8f5a7e0f (cited), welfare-act-1996/p-f78f250008fe7a10c8500c44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20cffc52-5887-45ff-84c7-ec9fce35f550","kind":"threshold","title":"A Committee for prevention and protection at work is required in every technical business unit, and every legal entity, normally employing on average at least 50 workers; without a Committee the union delegation performs its tasks; elections every four years (Welfare Act arts. 49, 50, 52 and 58)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-4ebbb5d030129a22cc5405a5","quote":"s worden ingesteld in al de ondernemingen die gewoonlijk gemiddeld ten minste 50 werknemers tewerkstellen."},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-a9b5ab0a6dfc922d600c3bd7","quote":"wanneer ze als juridische entiteit ten minste 50 werknemers tewerkstelt, welke ook het aantal werknemers is tewerkgesteld in ieder van de zetels."},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-b5b30a3430e48f925edb56d3","quote":"is de vakbondsafvaardiging ermee belast de opdrachten van de Comit"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-4ebbb5d030129a22cc5405a5","quote":"onderneming : de technische bedrijfseenheid, bepaald (in het kader van deze wet) op grond van de economische en sociale criteria; in geval van twijfel primeren de sociale criteria;"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-a347347c8f07235fd9b73c56","quote":"s worden om de vier jaar gehouden."},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-a347347c8f07235fd9b73c56","quote":"moeten de verkiezingen slechts worden gehouden in de loop van de eerstvolgende periode vastgesteld door de Koning"},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-4ebbb5d030129a22cc5405a5","quote":"In de mijnen, graverijen en ondergrondse groeven worden deze Comit"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-4ebbb5d030129a22cc5405a5","quote":"ingesteld, zodra zij gewoonlijk gemiddeld 20 werknemers tewerkstellen."},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-a9b5ab0a6dfc922d600c3bd7","quote":"Meerdere juridische entiteiten worden vermoed, tot het tegendeel wordt bewezen, een technische bedrijfseenheid te vormen, indien het bewijs kan worden geleverd :"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-b5b30a3430e48f925edb56d3","quote":"(Het eerste lid is niet van toepassing op hoofdstuk VIII, afdeling 4, onderafdeling 2, van deze wet.)"},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-b5b30a3430e48f925edb56d3","quote":"<L 2008-04-23/31, art. 2, 018; Inwerkingtreding : 16-05-2008>"},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-4ebbb5d030129a22cc5405a5","quote":"<W 2003-05-03/37, art. 6, 009; Inwerkingtreding : 01-06-2003>"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-39fcd8bccb18fe1c8f5a7e0f","quote":"Inwerkingtreding : 1 oktober 1996"}],"actor":{"text":"Undertakings (technical business units) and legal entities normally employing on average at least 50 workers.","evidenceIds":["e1","e2"]},"action":{"text":"Set up a Committee; where none is set up, the union delegation carries out the Committee's tasks.","evidenceIds":["e3"]},"conditions":[{"text":"'Undertaking' means the technical business unit defined on economic and social criteria, social criteria prevailing in case of doubt; several legal entities are presumed to form one unit under the conditions of art. 50, § 3.","evidenceIds":["e4","e9"]}],"exceptions":[{"text":"The union delegation's substitute role does not extend to chapter VIII, section 4, subsection 2 of the Act (the subsection headed 'Bijzondere bevoegdheden', the Committee's special powers).","evidenceIds":["e10"]}],"timing":[{"text":"Committee elections are held every four years; an undertaking that reaches the threshold between two periods holds elections only in the next period set by the King, if it still has the required average then.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"At least 50 workers on average; 20 in mines, surface mineral workings ('graverijen') and underground quarries ('ondergrondse groeven'). Art. 49 does not name open-air quarries, so the general threshold of 50 applies to them.","evidenceIds":["e1","e7","e8"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Many Code provisions in this batch require the Committee's advice or agreement; for small construction firms without Committee or union delegation, the Code's rules on direct worker participation apply (not read). The averaging method and the social elections law of 4 December 2007 were not read. Arts. 56, 59 to 62, 65bis to 65octies, 68, 70 to 76bis (composition, eligibility, mandates, economic information, transfers) were read and not proposed.","Research proposition read against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-05-16","evidenceIds":["e11","e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 52, Art. 49, Art. 50, Art. 58. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-30491791-cb74-4e13-a1c7-a16fa35a6506

- inputSha256: `ae3dfa868b83b31c0ef1f79b63345f5b9a126395576dda0dfac05175c00fd000`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-f78b273552aebf88e0222b80 (context), wage-protection-act-1965/p-15cabdc4401969fe1d11c126 (cited), wage-protection-act-1965/p-eb6bb5351a200a37b10ff0f2 (cited), wage-protection-act-1965/p-2ec43794bc4c2929648b4bcb (context), wage-protection-act-1965/p-a4f71a00949df3e8773d7344 (context), wage-protection-act-1965/p-3bcb2e46fb15c55c31980f3d (cited), wage-protection-act-1965/p-fc55ceb9bf0a226d98a5a442 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-30491791-cb74-4e13-a1c7-a16fa35a6506","kind":"prohibition","title":"Wage Protection Act arts. 16 and 17: the employer's side may not hand over a worker's wage to canteen, shop or entertainment operators or their circle, nor may these receive it; no one may habitually collect wages after advances or for a fee","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-15cabdc4401969fe1d11c126","quote":"Zelfs op grond van een volmacht of van een mondelinge of schriftelijke, algemene of bijzondere, al dan niet beloonde lastgeving, is het verboden:"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-15cabdc4401969fe1d11c126","quote":"de exploitant, de houder, de zaakvoerder of de vergunninghouder van een kantine, van een lokaal waar dranken, eetwaren of enigerlei goederen worden verkocht, of van een vermaakgelegenheid;"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-eb6bb5351a200a37b10ff0f2","quote":"er een gewoonte van te maken aan de werknemer zelfs om niet een geldvoorschot te geven en vervolgens van de werkgever of van zijnentwege het loon van die werknemer in ontvangst te nemen;"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-eb6bb5351a200a37b10ff0f2","quote":"er een gewoonte van te maken tegen vergoeding het loon van de werknemer in ontvangst te nemen."},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"Inwerkingtreding : 1 augustus 1965"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-15cabdc4401969fe1d11c126","quote":"aan de werkgever, aan zijn echtgenoot, aan zijn kinderen of de personen die bij hem inwonen, of aan zijn aangestelden het loon van de werknemer te overhandigen aan:"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-15cabdc4401969fe1d11c126","quote":"de echtgenoot, de kinderen of de personen die bij hem inwonen, of de aangestelden van de onder a) bedoelde personen;"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-15cabdc4401969fe1d11c126","quote":"bedoelde personen het loon van de werknemer in ontvangst te nemen."},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-eb6bb5351a200a37b10ff0f2","quote":"Het is aan een ieder verboden"}],"actor":{"text":"The employer, its spouse, children, household members and appointees (art. 16, 1°, handing over); operators of canteens, shops or places of entertainment, their spouse, children, household members and appointees (art. 16, 2°, receiving); anyone (art. 17).","evidenceIds":["e6","e2","e7","e8","e9"]},"action":{"text":"May not, even under a power of attorney, hand a worker's wage to operators of canteens, shops or places of entertainment, or to their spouse, children, household members or appointees, nor may those persons receive it; nobody may make a habit of advancing money to a worker and then collecting his wage, or of collecting wages for a fee.","evidenceIds":["e1","e2","e3","e4","e6","e7","e8","e9"]},"limitations":["Research package rq-4a514a41b530d811d3f9ce412ce8173b; passages cited: p-15cabdc4401969fe1d11c126, p-eb6bb5351a200a37b10ff0f2.","Low relevance to Flie; recorded for completeness of the package.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1965-08-01","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 16, Art. 17."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-44b7be03-a5a8-4183-abfb-8233d92cfc95

- inputSha256: `3c5a215ca8bcdc98039c57e9caadb9361531dc608496d1a88c56187b73242b76`
- dependencyDigests: `{"lk-b2553af0-3f68-4794-866f-93dfe1c73d4d": "4192fbb732bc1bf89e73e2a92649d7c3483c469136943ccd3d63982ad9fcf8a1"}`
- passages: wellbeing-at-work-code-2017/p-73bd2121d39f9470dea8614f (context), wellbeing-at-work-code-2017/p-fa1f56790a630683192bb86e (cited), wellbeing-at-work-code-2017/p-baca40cafc8fd46cd00d1c54 (cited), wellbeing-at-work-code-2017/p-a3373b0c25772573d32fb690 (context), wellbeing-at-work-code-2017/p-ff5861b406fdf77e4959d701 (context), wellbeing-at-work-code-2017/p-aa0e03bae59da47b0a11d80b (cited), wellbeing-at-work-code-2017/p-9a97cb8c4a9b7c252f002552 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context), wellbeing-at-work-code-2017/p-3067a632b80098a1ba8021d0 (context), wellbeing-at-work-code-2017/p-35d7c8bc2703d7cb0b12bcc9 (cited), wellbeing-at-work-code-2017/p-ef86947d74fde23782eb21a6 (context), wellbeing-at-work-code-2017/p-8c9ed949bab88deffd214006 (context), wellbeing-at-work-code-2017/p-75a904cafe8e8d0d928d838d (cited), wellbeing-at-work-code-2017/p-7a1b3ab0f14bc80c377c9fcc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-44b7be03-a5a8-4183-abfb-8233d92cfc95","kind":"obligation","title":"In its buildings and on its grounds, not on temporary or mobile construction sites, the employer provides a rest room where the risk analysis or a Code rule makes rest breaks necessary, notably for heat, noise or vibration, work over 410 W, high psychosocial load, on-call duty or split shifts; it has chairs with backrests for all who need them at the same time (Code arts. III.1-1, III.1-60, III.1-61); an employer's own dwelling facilities (at most five workers, other conditions) or facilities shared by several employers in one building may serve instead (arts. III.1-39, 3°, III.1-46)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fa1f56790a630683192bb86e","quote":"Wanneer uit de risicoanalyse blijkt dat het voor bepaalde functies noodzakelijk is dat de werknemers rustpauzes nemen of wanneer dit blijkt uit de toepassing van specifieke bepalingen van de codex stelt de werkgever een rustlokaal te hunner beschikking."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fa1f56790a630683192bb86e","quote":"de werknemers werk verrichten dat een energieverbruik van meer dan 410 Watt tot gevolg heeft;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fa1f56790a630683192bb86e","quote":"de werknemers worden blootgesteld aan lawaai of trillingen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fa1f56790a630683192bb86e","quote":"de arbeidstijd verdeeld over de dag wordt onderbroken;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-baca40cafc8fd46cd00d1c54","quote":"Het aantal rustzitplaatsen, aangepast aan de bestemming van het lokaal, is gelijk aan het aantal werknemers dat er gelijktijdig moet over beschikken."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fa1f56790a630683192bb86e","quote":"de werknemers worden blootgesteld aan thermische omgevingsfactoren die tot gevolg hebben dat periodes van aanwezigheid op de werkpost worden afgewisseld met rusttijden;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fa1f56790a630683192bb86e","quote":"de werknemers werk verrichten dat een verhoogde blootstelling aan psychosociale risico's op het werk veroorzaakt;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fa1f56790a630683192bb86e","quote":"de werknemers werk verrichten dat wachtdiensten inhoudt;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fa1f56790a630683192bb86e","quote":"de bevoegde preventieadviseur en het Comit"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-baca40cafc8fd46cd00d1c54","quote":"De rustlokalen zijn uitgerust met voldoende tafels en stoelen met rugleuning, rekening houdend met het aantal werknemers."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is van toepassing op elke plaats die bestemd is als locatie voor werkplekken in gebouwen van de onderneming of inrichting, met inbegrip van elke andere plaats op het terrein van de onderneming of inrichting waartoe de werknemer in het kader van de uitvoering van zijn werk toegang heeft."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is niet van toepassing op:"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"tijdelijke of mobiele bouwplaatsen;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-35d7c8bc2703d7cb0b12bcc9","quote":"De werkgever stelt de volgende sociale voorzieningen ter beschikking van de werknemers:"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-35d7c8bc2703d7cb0b12bcc9","quote":"een rustlokaal;"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"De sociale voorzieningen die deel uitmaken van de woning van de werkgever, mogen de sociale voorzieningen bedoeld in artikel III.1-39 vervangen onder de volgende voorwaarden:"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"het aantal werknemers dat van deze voorzieningen gebruik moet maken is niet groter dan vijf;"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"er is geen specifiek risico op bevuiling, intoxicatie of besmetting vastgesteld;"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"deze woning omvat de arbeidsplaats zelf of ligt er onmiddellijk naast;"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"deze voorzieningen worden daadwerkelijk ter beschikking gesteld van de werknemers;"},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"de bevoegde preventieadviseur heeft hierover een gunstig advies verstrekt en de werkgever geeft hem tijdens de werkuren toegang tot deze voorzieningen;"},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"de werkgever geeft aan de met het toezicht belaste ambtenaar tijdens de werkuren toegang tot deze voorzieningen."},{"id":"e24","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"Indien er meerdere werkgevers eenzelfde onroerend goed gebruiken, mogen de sociale voorzieningen gemeenschappelijk voor al deze werkgevers ingericht worden."},{"id":"e25","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"In dat geval bevinden deze sociale voorzieningen zich in een gemeenschappelijk lokaal en werken de werkgevers samen voor de bepaling van de regels betreffende de ligging, de uitrusting, het onderhoud en het gebruik van deze voorzieningen."}],"actor":{"text":"Employer, for workplaces in the buildings of the undertaking and any other place on its grounds to which workers have access for their work (the scope of Title III.1, which contains arts. III.1-60 and III.1-61).","evidenceIds":["e1","e11"]},"action":{"text":"Makes a rest room available where the risk analysis or specific Code provisions show that certain functions need rest breaks.","evidenceIds":["e1"]},"conditions":[{"text":"This is in particular the case for exposure to thermal factors that make presence at the workstation alternate with rest periods, exposure to noise or vibration, work with energy use over 410 W, work with increased exposure to psychosocial risks, work that includes waiting duties, split working days, or when the competent prevention adviser and the Committee consider it necessary.","evidenceIds":["e2","e3","e4","e6","e7","e8","e9"]}],"exceptions":[{"text":"Title III.1, and so arts. III.1-60 and III.1-61, does not apply to temporary or mobile construction sites (art. III.1-1, second paragraph, 2°), among the other exclusions stated in lk-b2553af0-3f68-4794-866f-93dfe1c73d4d. Rest rooms on construction sites are stated in lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1 (royal decree of 25 January 2001, annex III part A item 15), not here.","evidenceIds":["e12","e13"]},{"text":"Employer's dwelling: the rest room is one of the social facilities of art. III.1-39 (3°); the social facilities that are part of the employer's own dwelling may replace the art. III.1-39 facilities only if all of these conditions are met: no more than five workers must use them; no specific risk of soiling, intoxication or contamination has been found; the dwelling contains the workplace or is immediately next to it; the facilities are actually made available to the workers; the competent prevention adviser has given a favourable opinion and has access during working hours; and the inspector has access during working hours (art. III.1-46 § 1).","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22","e23"]},{"text":"Shared building: where several employers use the same building, the social facilities, including the rest room, may be set up in common for all of them, in a common room, with the employers cooperating on the rules for location, equipment, maintenance and use (art. III.1-46 § 2).","evidenceIds":["e15","e16","e24","e25"]}],"quantities":[{"text":"The rest room has enough tables and chairs with backrests for the number of workers; rest seats equal the number of workers who must use the room at the same time.","evidenceIds":["e5","e10"]}],"limitations":["Research package rq-40cf16d4c938472d9d468224811e685b (wellbeing-at-work-code-2017). Passages: p-fa1f56790a630683192bb86e (Art. III.1-60), p-baca40cafc8fd46cd00d1c54 (Art. III.1-61), p-aa0e03bae59da47b0a11d80b (Art. III.1-1, scope), p-35d7c8bc2703d7cb0b12bcc9 (Art. III.1-39), p-75a904cafe8e8d0d928d838d (Art. III.1-46).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Relevance to Flie: none for sites directly; split working days are relevant to Flie's time model only as context.","LR5 improvement 2026-12-10: added the scope of Title III.1 from art. III.1-1 (workplaces in the undertaking's buildings and on its grounds; not temporary or mobile construction sites) to the title, actor and exceptions, with a DEPENDS_ON link to the scope record lk-b2553af0-3f68-4794-866f-93dfe1c73d4d and a pointer to the construction-site rest-room record lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1.","Research proposition read against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b2553af0-3f68-4794-866f-93dfe1c73d4d","evidenceIds":["e11","e12","e13"],"note":"Arts. III.1-60 and III.1-61 apply only within the scope of Title III.1 set by art. III.1-1, which excludes temporary or mobile construction sites."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e14"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. III.1-60, Art. III.1-61, Art. III.1-1, Art. III.1-39, Art. III.1-46."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-55446441-3bc1-49aa-aea7-039f6601394a

- inputSha256: `f1063b0694864a1312b8af933bb60dadc8e97167d2c553ad8b54d426438586ea`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-0373747d51a8a9d409566d1d (cited), welfare-act-1996/p-805e51fe8380e290232af35e (cited), welfare-act-1996/p-31b294cd6c055ab967ad5b9a (cited), welfare-act-1996/p-1e77ab4128f3d83f938c894a (cited), welfare-act-1996/p-a53f6a25e9b7ba56709db55a (cited), welfare-act-1996/p-17e023384f688c0bcde3f409 (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (context), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (cited), social-criminal-law-amendment-act-2026-03-16/p-724887f8365fba921e77e149 (context), privacy-act-2018/p-f1b99d6ba2c4c445b99f74fa (context), privacy-act-2018/p-8415742218e520eda236434b (cited), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), welfare-act-1996/p-bf0c3515befbaf1c2ba7af1f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-55446441-3bc1-49aa-aea7-039f6601394a","kind":"obligation","title":"Psychosocial files stay confidential: prevention adviser and confidential person are bound by professional secrecy, the employer gives a copy of the adviser's opinion only to the worker facing changed conditions or, where the request concerns violence, harassment or unwanted sexual behaviour at work, to the requester or accused person considering court action, and art. 32septiesdecies, as worded, excludes, subject to the reservations it states, the data subject's access to the listed documents by derogation from the repealed Act of 8 December 1992 (Welfare Act arts. 32quinquiesdecies-32septiesdecies)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-805e51fe8380e290232af35e","quote":"De werkgever bezorgt uitsluitend aan de volgende personen een afschrift van het advies van de preventieadviseur"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-a53f6a25e9b7ba56709db55a","quote":"en de vertrouwenspersonen zijn gehouden door het beroepsgeheim bedoeld in"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-805e51fe8380e290232af35e","quote":"de werknemer ten aanzien van wie de werkgever in toepassing van dit hoofdstuk overweegt maatregelen te nemen die de arbeidsvoorwaarden van de werknemer kunnen wijzigen;"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-805e51fe8380e290232af35e","quote":"in de hypothese dat zij overwegen een rechtsvordering in te stellen."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-805e51fe8380e290232af35e","quote":"de elementen van het advies die noodzakelijk zijn om deze doelstelling te bereiken."},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-a53f6a25e9b7ba56709db55a","quote":"deelt de preventieadviseur, van zodra het verzoek werd aanvaard, de identiteit van de verzoeker mee aan de werkgever"},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-31b294cd6c055ab967ad5b9a","quote":"geen toegang tot de persoonsgegevens en de oorsprong van de gegevens die opgenomen zijn in de volgende documenten :"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-31b294cd6c055ab967ad5b9a","quote":"In afwijking van artikel 10 van de wet van 8 december 1992"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-805e51fe8380e290232af35e","quote":"<W 2014-02-28/21, art. 25, 029; Inwerkingtreding : 01-09-2014>"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-31b294cd6c055ab967ad5b9a","quote":"<W 2014-02-28/21, art. 26, 029; Inwerkingtreding : 01-09-2014>"},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-805e51fe8380e290232af35e","quote":"Indien de werkgever het noodzakelijk acht met het oog op de toepassing van de preventiemaatregelen, bezorgt hij aan de leden van de hi"},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-a53f6a25e9b7ba56709db55a","quote":"behalve in het kader van de informatie bedoeld in artikel 32/2,"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-a53f6a25e9b7ba56709db55a","quote":"schriftelijk de werkgever over de risico's met een collectief karakter die voortvloeien uit het verzoek"},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-a53f6a25e9b7ba56709db55a","quote":"overhandigt de preventieadviseur een schriftelijk advies dat handelt over de resultaten van het onpartijdig onderzoek van het verzoek en waarvan de inhoud wordt vastgesteld door de Koning, aan de werkgever"},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-a53f6a25e9b7ba56709db55a","quote":"[3 artikel 352]3 van het Strafwetboek."},{"id":"e16","sourceId":"welfare-act-1996","passageId":"p-0373747d51a8a9d409566d1d","quote":"(2)<W 2023-04-07/29, art. 16, 045; Inwerkingtreding : 01-06-2023>"},{"id":"e17","sourceId":"welfare-act-1996","passageId":"p-0373747d51a8a9d409566d1d","quote":"(3)<W 2026-03-16/16, art. 3, 050; Inwerkingtreding : 01-09-2026>"},{"id":"e18","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-2af3c7ea6c46fcd72dd5ed20","quote":"worden de woorden \"artikel 458\" vervangen door de woorden \"artikel 352\"."},{"id":"e19","sourceId":"privacy-act-2018","passageId":"p-8415742218e520eda236434b","quote":"De wet van 8 december 1992 tot bescherming van de persoonlijke levensfeer ten opzichte van de verwerking van persoonsgegevens wordt opgeheven."},{"id":"e20","sourceId":"welfare-act-1996","passageId":"p-805e51fe8380e290232af35e","quote":"de persoon die een verzoek tot formele psychosociale interventie voor feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk heeft ingediend of de in dit verzoek vermelde aangeklaagde, in de hypothese dat zij overwegen een rechtsvordering in te stellen."},{"id":"e21","sourceId":"welfare-act-1996","passageId":"p-31b294cd6c055ab967ad5b9a","quote":"onder voorbehoud van de toepassing van artikel 32quinquiesdecies, tweede lid, 1°"},{"id":"e22","sourceId":"welfare-act-1996","passageId":"p-31b294cd6c055ab967ad5b9a","quote":"het verzoek tot formele psychosociale interventie, onder voorbehoud van de toepassing van artikel 32quaterdecies, eerste lid, en artikel 32quinquiesdecies, tweede lid, 3°, b)"},{"id":"e23","sourceId":"welfare-act-1996","passageId":"p-31b294cd6c055ab967ad5b9a","quote":"werden gehoord door de preventieadviseur, onder voorbehoud van de toepassing van artikel 32quaterdecies, tweede lid;"},{"id":"e24","sourceId":"welfare-act-1996","passageId":"p-1e77ab4128f3d83f938c894a","quote":"De werknemer die een formele psychosociale interventie verzoekt, ontvangt een kopie van zijn verzoek."},{"id":"e25","sourceId":"welfare-act-1996","passageId":"p-1e77ab4128f3d83f938c894a","quote":"In het kader van een formele psychosociale interventie voor feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk, ontvangen de aangeklaagde en de getuigen een kopie van hun verklaringen."},{"id":"e26","sourceId":"welfare-act-1996","passageId":"p-a53f6a25e9b7ba56709db55a","quote":"hij deelt aan de aangeklaagde de feiten mee die hem ten laste worden gelegd;"},{"id":"e27","sourceId":"welfare-act-1996","passageId":"p-a53f6a25e9b7ba56709db55a","quote":"delen de preventieadviseur en de vertrouwenspersoon aan de personen die eraan deelnemen de informatie mee die naar hun mening pertinent is voor het goede verloop van deze interventie;"}],"actor":{"text":"The prevention adviser and the confidential persons (professional secrecy, art. 32quinquiesdecies); the employer that receives the prevention adviser's opinion on a formal psychosocial request (copies of the opinion, art. 32sexiesdecies).","evidenceIds":["e1","e2"]},"action":{"text":"Give a copy of the opinion only to the worker towards whom measures changing working conditions are considered, and, where the formal request concerns violence, harassment or unwanted sexual behaviour at work, to the requester or the accused person named in it if they consider legal action; where the employer deems it necessary for applying the prevention measures, give the members of the requester's hierarchical line the elements of the opinion needed for that purpose.","evidenceIds":["e3","e4","e5","e11","e20"]},"conditions":[{"text":"By exception to secrecy, once the formal request is accepted the adviser tells the employer the requester's identity, except in the context of the information referred to in art. 32/2, § 3, second paragraph (a request about risks of a collective nature); informs the employer in writing of the risks of a collective nature arising from the request; and hands the employer a written opinion on the results of the impartial examination of the request (art. 32quinquiesdecies, second paragraph, 2° a) to c)).","evidenceIds":["e6","e12","e13","e14"]}],"exceptions":[{"text":"Art. 32septiesdecies, as worded, states that by derogation from art. 10 of the Act of 8 December 1992 (since repealed by art. 280 of the Act of 30 July 2018) the person concerned has no access to the personal data and their origin in: the adviser's and confidential person's notes of informal interviews (subject to the information they share with the participants), the formal request (but the requester receives a copy of it and, in cases of violence, harassment or unwanted sexual behaviour at work, the accused person is told the facts alleged), statements of persons heard (but in such cases the accused person and the witnesses receive a copy of their own statements), the adviser's opinion (subject to the disclosure rules) and special personal data noted by them. Its effect next to GDPR art. 15 and art. 23 was not verified.","evidenceIds":["e7","e8","e19","e21","e22","e23","e24","e25","e26","e27"]}],"timing":[{"text":"Wording of the Act of 28 February 2014, in force 1 September 2014.","evidenceIds":["e9","e10"]},{"text":"Art. 32quinquiesdecies as amended by the Act of 7 April 2023, art. 16 (in force 1 June 2023; points 3° a) and f)), and by the Act of 16 March 2026, art. 3 (in force 1 September 2026), which replaced 'artikel 458' by 'artikel 352' of the Criminal Code ('Strafwetboek') in the professional-secrecy sentence; the secrecy duty itself is unchanged in substance.","evidenceIds":["e15","e16","e17","e18"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Art. 32septiesdecies still refers to art. 10 of the repealed Act of 8 December 1992; how it applies alongside GDPR art. 15 and art. 23 restrictions was not checked. Relevance to Flie: psychosocial documents do not belong in Flie, and Flie's personal-data export must not be relied on for them.","Research proposition read against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-11: added the later amendments of art. 32quinquiesdecies from its archived footnotes and from art. 3 of the Act of 16 March 2026 (timing), the condition that the hierarchical line receives elements of the opinion only if the employer deems it necessary (art. 32sexiesdecies, second paragraph), the art. 32/2, § 3, second paragraph carve-out from the identity disclosure with quotes for 2° b) and c), and the repeal of the Act of 8 December 1992 by art. 280 of the Act of 30 July 2018 (title and exception now qualify the access exclusion). The title now says the employer 'gives' the copy only to the listed persons ('bezorgt uitsluitend aan'). Atomicity: the record still joins three articles with different actors (secrecy of adviser and confidential persons, the employer's copies, the access exclusion); the actor now names each, and a split was not made because the claims are short and consistent."]}
```

## lk-5e5dea03-dea9-439e-bda4-7d7273b4def7

- inputSha256: `ec7577b32d8dcf072a23e28d3e35d09dddb31f0485dc78c9952b9c8c41a6d5a6`
- dependencyDigests: `{}`
- passages: rsz-withholding-faq-invoice/p-39724ffff6e0abd8e3c59e11 (context), rsz-withholding-faq-invoice/p-3facccfc250e8073957717a1 (cited), rsz-withholding-faq-invoice/p-15bee4ef2a912785b70b9baa (cited), rsz-withholding-faq-invoice/p-950a1d0cbbf0d17303d83c3b (context), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (context), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (cited), social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5e5dea03-dea9-439e-bda4-7d7273b4def7","kind":"obligation","title":"Proof of consultation: no copy or screenshot needed; the RSZ and FOD Financiën public databases have probative force; the FOD attestation concerns the amount and payment of a tax withholding (from an invoice of EUR 7,143 the payer must by law invite the co-contractor to present one), not proof of the consultation","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-faq-invoice","passageId":"p-3facccfc250e8073957717a1","quote":"Moet ik een kopie / screenshot bewaren van mijn consultatie?\nNeen."},{"id":"e2","sourceId":"rsz-withholding-faq-invoice","passageId":"p-3facccfc250e8073957717a1","quote":"Voor het sociale luik: De databank heeft bewijskracht. U kunt ook de consultatiereferentie gebruiken."},{"id":"e3","sourceId":"rsz-withholding-faq-invoice","passageId":"p-3facccfc250e8073957717a1","quote":"Voor het fiscale luik: U moet een attest aanvragen bij de FOD Financiën."},{"id":"e4","sourceId":"rsz-withholding-faq-invoice","passageId":"p-3facccfc250e8073957717a1","quote":"Neen."},{"id":"e5","sourceId":"rsz-withholding-faq-invoice","passageId":"p-3facccfc250e8073957717a1","quote":"Gelieve de stappen te volgen die bij het fiscale luik worden vermeld."},{"id":"e6","sourceId":"rsz-withholding-faq-invoice","passageId":"p-15bee4ef2a912785b70b9baa","quote":"U moet een attest aanvragen bij de FOD Financiën en de inhouding betalen met de gestructureerde mededeling die in dit attest wordt vermeld."},{"id":"e7","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"stelt de Federale Overheidsdienst Financiën een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55."},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de"},{"id":"e9","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"Wanneer de opdrachtgever of aannemer met behulp van die gegevensbank vaststelt dat hij de in de paragrafen 1 en 2 vermelde inhoudingen moet doen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft."},{"id":"e10","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten."}],"actor":{"text":"Payer who consulted the withholding status.","evidenceIds":["e1"]},"action":{"text":"Need not keep a copy or screenshot of the consultation (RSZ guidance). Social part: the RSZ database has probative force (law, art. 30bis § 4; the guidance adds that the consultation reference can be used). Tax part: FOD Financiën's public database has probative force for arts. 54 and 55 (law, Recovery Code art. 55 § 5). The RSZ guidance's 'U moet een attest aanvragen bij de FOD Financiën' refers to the steps of the tax part for paying a withholding (the attestation gives the structured communication for the payment); it is guidance, not a legal proof-of-consultation duty; the statutory invitation to present an attestation is in the conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"The FOD Financiën attestation step applies when a tax withholding is to be paid (RSZ guidance).","evidenceIds":["e3","e5","e6"]},{"text":"By law (Recovery Code art. 55 § 5, second paragraph), a principal or contractor who establishes from FOD Financiën's database that it must withhold, on an invoice of EUR 7,143 or more, invites its co-contractor to present an attestation showing the amount of the debt. If the co-contractor confirms that the debts exceed the withholdings to be made, or does not present the attestation within a month of the request, the payer must withhold and pay over 15 percent of the amount it owes, excluding VAT.","evidenceIds":["e9","e10"]}],"limitations":["Source is an archived RSZ guidance web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","Flie relevance: storing the consultation reference with each counterparty check is supported by this guidance; retention periods are not stated.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","LR5 improvement 2026-12-11: the tax-part attestation was stated as a general proof requirement from guidance alone. Read with its context (e5, e6), the guidance ties it to paying a tax withholding with the attestation's structured communication; the law gives FOD Financiën's public database probative force (Recovery Code art. 55 § 5, e7) as it does RSZ's (art. 30bis § 4, e8). Register Q-f4b4d169 (closed) records that each database has probative force, that no text requires a kept copy, and that RSZ and RSVZ may ask for documents afterwards. Retention periods stay unknown."]}
```

## lk-6afcd544-60ba-4302-90b2-77d469514e3b

- inputSha256: `9097b7305ba619576dbaf21352c185ea6d60b970f54164bc200332470d874a37`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-5847f44b5dd9af406d03742f (context), wellbeing-at-work-code-2017/p-24cb3e6af08192803e42b43b (cited), wellbeing-at-work-code-2017/p-2b493694d273dbb5da7430c2 (context), wellbeing-at-work-code-2017/p-3a830ae57adb1306a5ce5577 (context), wellbeing-at-work-code-2017/p-313b5b0c043fce25b63a8ca8 (cited), wellbeing-at-work-code-2017/p-972d7ecd33390a2304ec0ce1 (cited), wellbeing-at-work-code-2017/p-9970137737a6eb60099c5dfa (context), wellbeing-at-work-code-2017/p-ee077b1b70ee34f7e9520e45 (context), wellbeing-at-work-code-2017/p-edf28d32bf0df7f72e2dab72 (cited), wellbeing-at-work-code-2017/p-e7005e9e7291c5af686c8f12 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6afcd544-60ba-4302-90b2-77d469514e3b","kind":"obligation","title":"Codex on well-being at work arts. VII.1-36, VII.1-39 and VII.1-40: workers and Committee members get sufficient training on biological risks, precautions, hygiene, protective equipment and incident measures, at the start of the work, adapted to new risks and repeated periodically where needed; written instructions, posted where appropriate, set the procedure for accidents or serious incidents and group 4 agents; workers and the Committee are informed immediately of any accident or incident possibly releasing an agent that can cause infection or serious disease, and as soon as possible of causes and measures","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-24cb3e6af08192803e42b43b","quote":"een voldoende en adequate opleiding op basis van alle beschikbare gegevens krijgen"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-24cb3e6af08192803e42b43b","quote":"worden gegeven bij de aanvang van het werk waarbij de werknemers met biologische agentia in aanraking komen;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-24cb3e6af08192803e42b43b","quote":"indien nodig, op gezette tijden worden herhaald."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-313b5b0c043fce25b63a8ca8","quote":"De werkgever verstrekt op de arbeidsplaats schriftelijke instructies, in voorkomend geval via aanplakbiljetten"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-313b5b0c043fce25b63a8ca8","quote":"er zich een ongeval of ernstig incident voordoet met een biologisch agens;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-972d7ecd33390a2304ec0ce1","quote":"onmiddellijk op de hoogte stellen van ieder ongeval of incident dat mogelijkerwijs heeft geleid tot het vrijkomen van een biologisch agens"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-972d7ecd33390a2304ec0ce1","quote":"zo snel mogelijk op de hoogte stellen van ieder ongeval of ernstig incident, de oorzaken ervan"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-24cb3e6af08192803e42b43b","quote":"worden aangepast aan de ontwikkeling van de risico"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-24cb3e6af08192803e42b43b","quote":"De werkgever neemt passende maatregelen opdat de werknemers en de leden van het Comit"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"Indien de resultaten van de risicoanalyse aantonen dat de werkzaamheid niet het welbewuste voornemen impliceert te werken met een biologisch agens of een dergelijk agens te gebruiken, maar wel onopzettelijke blootstelling van de werknemers aan een biologisch agens met zich kan brengen, zoals bij de werkzaamheden van de indicatieve lijst bedoeld bij het volgende lid"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"is de werkgever gehouden de maatregelen toe te passen van de artikelen VII.1-10 tot VII.1-13, VII.1-15 tot VII.1-17 en VII.1-33 tot VII.1-81, tenzij uit de risicobeoordeling blijkt dat dit niet noodzakelijk is."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"KB 2024-10-06/03, art. 1, 031; Inwerkingtreding : 31-10-2024"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"<KB 2024-10-06/03, art. 1, 031; Inwerkingtreding : 31-10-2024>"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-313b5b0c043fce25b63a8ca8","quote":"die ten minste de procedure vermelden die moet worden gevolgd ingeval:"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-313b5b0c043fce25b63a8ca8","quote":"er gewerkt wordt met een biologisch agens van groep 4."}],"actor":{"text":"Employers of workers exposed to biological agents.","evidenceIds":["e9"]},"action":{"text":"Train workers and Committee members; give written instructions at the workplace, posted where appropriate, stating at least the procedure to follow in case of an accident or serious incident with a biological agent and for work with a group 4 biological agent (art. VII.1-39); inform workers and Committee members immediately of any accident or incident that may have released a biological agent that can cause infection or serious human disease, and as soon as possible of any accident or serious incident, its causes and the measures taken or to be taken (art. VII.1-40).","evidenceIds":["e1","e4","e5","e6","e7","e15","e16"]},"exceptions":[{"text":"Unintentional exposure (art. VII.1-18, first paragraph, as replaced by the royal decree of 6 October 2024, in force 31 October 2024): where the risk analysis shows that the activity involves no deliberate intention to work with or use a biological agent but may involve unintentional exposure of workers, as in the activities of the indicative list of its second paragraph, the employer applies arts. VII.1-33 to VII.1-81, which include arts. VII.1-36, VII.1-39 and VII.1-40, unless the risk assessment shows that this is not necessary.","evidenceIds":["e10","e11","e12"]}],"timing":[{"text":"Training at the start of the work, adapted to new risks and repeated periodically where needed.","evidenceIds":["e2","e8","e3"]},{"text":"Inform workers and the Committee immediately of a possible release, and as soon as possible of causes and measures.","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-30aa1fb2b6778c3cda35e4dccadc0ea8 (wellbeing-at-work-code-2017). Assigned passages p-24cb3e6af08192803e42b43b, p-313b5b0c043fce25b63a8ca8, p-972d7ecd33390a2304ec0ce1.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","For Flie: an incident report on a work order with notification to the office is a plausible feature; Flie does not inform the Committee itself.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: added the art. VII.1-18 exception (p-edf28d32bf0df7f72e2dab72, e10 to e12): for activities with only unintentional exposure to biological agents these duties apply unless the employer's risk assessment shows them unnecessary. Construction work is not named in the non-exhaustive indicative list ('inzonderheid'); whether a site involves such exposure is for the employer's risk analysis; the in-force date 31 October 2024 is taken from the archived amendment note.","LR5 improvement 2026-12-10: added the art. VII.1-40 duty to inform (e6, e7, p-972d7ecd33390a2304ec0ce1) to the action, where it was stated only in the title and timing. Art. VII.1-17 (p-ee077b1b70ee34f7e9520e45) requires only the principles of good occupational safety and hygiene where the risk analysis shows exposure only to a group 1 agent without identifiable health risk; the text read does not state whether arts. VII.1-36, VII.1-39 and VII.1-40 then still apply, so that remains unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-31","evidenceIds":["e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. VII.1-18, Art. VII.1-36, Art. VII.1-39, Art. VII.1-40. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-79fb9466-be53-4844-bf4d-8cd297f01657

- inputSha256: `00f618598e87d3221e428d3600be4a6a904375d8167d34f8b22be2baf85110b0`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-1db3c3d98a6293750a5dd983 (context), wage-protection-act-1965/p-9b60b0cb5a9bb563c4311a5a (cited), wage-protection-act-1965/p-27c2e51343f7ce75089fcc09 (cited), wage-protection-act-1965/p-cb9b98830cf8341554c19cd8 (context), wage-protection-act-1965/p-a4f71a00949df3e8773d7344 (context), wage-protection-act-1965/p-3bcb2e46fb15c55c31980f3d (cited), wage-protection-act-1965/p-fc55ceb9bf0a226d98a5a442 (context), employment-contracts-act-1978/p-45b96be775c03d3b5544ce68 (context), employment-contracts-act-1978/p-747acc2dd3d0f91862af2a50 (cited), employment-contracts-act-1978/p-fc44a14c0d29e01167b72927 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79fb9466-be53-4844-bf4d-8cd297f01657","kind":"deadline","title":"Wage Protection Act art. 11: when employment ends, the remaining wage is paid without delay and at the latest on the first regular pay day after the end","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-9b60b0cb5a9bb563c4311a5a","quote":"Wanneer de dienstbetrekking een einde neemt, moet het nog verschuldigde loon onverwijld worden uitbetaald en uiterlijk op de eerste betaaldag die volgt op de datum waarop de dienstbetrekking eindigt"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-9b60b0cb5a9bb563c4311a5a","quote":"indien de werknemer het verzoekt, door tussenkomst van (DE POST) of een bank worden uitbetaald."},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-9b60b0cb5a9bb563c4311a5a","quote":"De post- of banktaks mag niet worden afgetrokken van het loon."},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-27c2e51343f7ce75089fcc09","quote":"De kwijting voor afrekening door de werknemer afgegeven bij het einde van de dienstbetrekking, sluit generlei afstand van zijn rechten in."},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-9b60b0cb5a9bb563c4311a5a","quote":"<W 1991-03-21/30, art. 130, 005; Inwerkingtreding : 01-10-1992>"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"Inwerkingtreding : 1 augustus 1965"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-9b60b0cb5a9bb563c4311a5a","quote":"onverminderd, wat betreft de handelsvertegenwoordigers, het bepaalde in de wet tot instelling van hun statuut."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-747acc2dd3d0f91862af2a50","quote":"is de werkgever gehouden, binnen de termijn van dertig dagen volgend op het einde van de overeenkomst, aan de handelsvertegenwoordiger het volledige bedrag van het commissieloon op alle aanvaarde orders uit te betalen."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-747acc2dd3d0f91862af2a50","quote":"Het in de artikelen 92 en 94 bedoelde commissieloon moet uiterlijk worden uitbetaald voor het einde, respectievelijk van de vierde en van de zevende maand volgende op het einde van de overeenkomst."}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Pays the wage still owed without delay when the employment ends.","evidenceIds":["e1"]},"conditions":[{"text":"At the worker's request payment goes through the post office or a bank, without deducting charges.","evidenceIds":["e2","e3"]},{"text":"Context (art. 12): a final-settlement receipt given by the worker is only a receipt and waives no rights.","evidenceIds":["e4"]}],"exceptions":[{"text":"Commercial representatives: art. 11 applies without prejudice to the rules of the act establishing their statute. Under art. 99 of the Employment Contracts Act of 3 July 1978 the employer pays them the full commission on all accepted orders within thirty days after the end of the contract; the commission of arts. 92 and 94 (certain later orders, and staggered deliveries) is paid at the latest before the end of the fourth and of the seventh month after the end of the contract respectively.","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"At the latest on the first pay day following the date the employment ends.","evidenceIds":["e1"]}],"limitations":["Research package rq-4a514a41b530d811d3f9ce412ce8173b; passages cited: p-27c2e51343f7ce75089fcc09, p-9b60b0cb5a9bb563c4311a5a; p-27c2e51343f7ce75089fcc09 is context.","Art. 12 (p-27c2e51343f7ce75089fcc09) is context.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1992-10-01","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 11, Art. 12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-933e74e0-8b43-485b-a879-9b69ce4d5f39

- inputSha256: `25cbd697c47fdb6446b8973142191986680277c0637c280e3c2327fb99977a97`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-ae1e8c3ca12d197ca7c4ad45 (context), wellbeing-at-work-code-2017/p-47f36fc23b1835e765ca1d44 (cited), wellbeing-at-work-code-2017/p-444a980b5e9180fe44cd4c72 (cited), wellbeing-at-work-code-2017/p-60054fd6a397ab82fee7ba0f (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-933e74e0-8b43-485b-a879-9b69ce4d5f39","kind":"obligation","title":"Codex on well-being at work arts. V.4-18 and V.4-19: a worker who did medium or heavy work at a relative overpressure above 1,200 hPa may return to a hyperbaric environment or to heavy or medium work within 12 hours after decompression only with the occupational physician's consent; a worker regularly working at an absolute overpressure above 1,200 hPa gets an uninterrupted rest period of 48 hours every week","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-47f36fc23b1835e765ca1d44","quote":"onder een relatieve overdruk van meer dan 1.200 hectopascal mag enkel met de toestemming van de"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-47f36fc23b1835e765ca1d44","quote":"binnen een termijn van 12 uur na de uitschutting opnieuw in een hyperbare omgeving worden toegelaten of met zwaar of halfzwaar werk worden belast."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-444a980b5e9180fe44cd4c72","quote":"De werkgever moet elke werknemer die geregeld onder een volstrekte overdruk van meer dan 1.200 hectopascal werkt, wekelijks een ononderbroken rustperiode van 48 uur toekennen."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-47f36fc23b1835e765ca1d44","quote":"De werknemer die halfzwaar of zwaar werk heeft verricht"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-47f36fc23b1835e765ca1d44","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer of workers in hyperbaric work.","evidenceIds":["e3","e4"]},"action":{"text":"Do not readmit the worker to a hyperbaric environment or assign the worker heavy or medium work within 12 hours of decompression without the occupational physician's consent; grant a weekly uninterrupted 48-hour rest to workers regularly above 1,200 hPa.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The 12-hour rule applies after medium or heavy work at a relative overpressure above 1,200 hPa.","evidenceIds":["e4","e1"]}],"timing":[{"text":"12 hours after decompression; 48 hours uninterrupted rest per week.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Overpressure above 1,200 hPa (relative in art. V.4-18, absolute in art. V.4-19, as the text says).","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-6c82e1501d9c3af1dc797c1c2f1775af (wellbeing-at-work-code-2017). Assigned passages p-444a980b5e9180fe44cd4c72, p-47f36fc23b1835e765ca1d44.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Art. V.4-18 says relative overpressure and art. V.4-19 absolute overpressure; the difference is reproduced as written and was not interpreted.","Interaction with working-time law (rest periods) was not examined.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. V.4-18, Art. V.4-19. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-97ef1089-7ae4-4f10-90ef-001d107603b8

- inputSha256: `81da1071ac5ad61d448a17b6bfb7ba42259d99e9aad493f5a8cdf730bd40cc5a`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-3474fdf43876c74eaf8a053b (context), subcontracting-act-2024-05-15/p-1740c7a92813cfe8a93dec38 (cited), subcontracting-act-2024-05-15/p-84a7113fb4adee4aa17f1235 (cited), subcontracting-act-2024-05-15/p-e3ddb0a734da9870ca4be8e1 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), social-security-act-1969-fr/p-7677ad5d50d6f6ce928fb75b (context), social-security-act-1969-fr/p-ed06699d7ae481a01cdfcdba (cited), social-security-act-1969-fr/p-bfb1029941142701b8ffea48 (context), rsz-withholding-overview/p-df7f2d54dac646ea892253a8 (context), rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (cited), rsz-withholding-overview/p-82748d2754e0597e53edb95b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-97ef1089-7ae4-4f10-90ef-001d107603b8","kind":"obligation","title":"Art. 30quinquies § 8: declaration of removals activities to RSZ before start","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1740c7a92813cfe8a93dec38","quote":"moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, door middel van een registratiesysteem dat beschikbaar is op de portaalsite van de sociale zekerheid, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1740c7a92813cfe8a93dec38","quote":"Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen."},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1740c7a92813cfe8a93dec38","quote":"Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1740c7a92813cfe8a93dec38","quote":"De aannemer stelt voornoemde Rijksdienst in kennis van de datum van begin en einde van de werken."},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1740c7a92813cfe8a93dec38","quote":"wordt geannuleerd, informeert de aannemer de Rijksdienst hiervan."},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1740c7a92813cfe8a93dec38","quote":"het adres van de plaats van waaruit de verhuisactiviteiten worden uitgevoerd of diens GPS-co"},{"id":"e7","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1740c7a92813cfe8a93dec38","quote":"het adres van de plaats waarnaar wordt verhuisd of de opslagplaats, bij gebrek daarvan diens GPS-co"},{"id":"e8","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1740c7a92813cfe8a93dec38","quote":"zijn KBO-nummer;"},{"id":"e9","sourceId":"subcontracting-act-2024-05-15","passageId":"p-84a7113fb4adee4aa17f1235","quote":"met een maximale bewaartermijn die "},{"id":"e10","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e11","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e12","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e13","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e14","sourceId":"social-security-act-1969-fr","passageId":"p-ed06699d7ae481a01cdfcdba","quote":"<L 2024-05-15/19, art. 201, 092; En vigueur : 01-01-2027>"},{"id":"e15","sourceId":"subcontracting-act-2024-05-15","passageId":"p-84a7113fb4adee4aa17f1235","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e16","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1740c7a92813cfe8a93dec38","quote":"- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990"},{"id":"e17","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e18","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"worden tijdelijk opgeschort."},{"id":"e19","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"De ketenaangifte;"}],"actor":{"text":"Contractor engaged by the principal for removals; each subcontractor that engages another subcontractor.","evidenceIds":["e1","e3"]},"action":{"text":"Before starting, the contractor declares to RSZ via the social-security portal registration system the information needed to assess the works and identify the principal and subcontractors, the start and end dates, later subcontractors (in advance) and cancellations; subcontractors inform the contractor in writing beforehand.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Data include identification of the principal and subcontractors (KBO number or alternatives) and the addresses or GPS coordinates of the departure and destination or storage places.","evidenceIds":["e6","e7","e8"]}],"exceptions":[{"text":"Art. 30quinquies, § 10: the article does not apply to a principal who is a natural person having the works carried out exclusively for private purposes. Whether the contractor's § 8 declaration then also falls away is not settled by the text: § 10 names only the principal, and § 8 lists identification data for a principal who is a private natural person.","evidenceIds":["e15","e16"]}],"timing":[{"text":"Before the activities start; additional subcontractors notified in advance.","evidenceIds":["e1","e2"]},{"text":"Entry into force: chapter 12 of the Act of 15 May 2024, which inserts art. 30quinquies (art. 201), enters into force on a date set by a royal decree deliberated in the Council of Ministers and at the latest on 1 January 2027 (art. 204). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns chapter 12, and the French Justel consolidation of the Act of 27 June 1969 gives 'En vigueur : 01-01-2027' for art. 30quinquies. Unless a start decree is published before that day, art. 30quinquies applies from 1 January 2027.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Conflicting official guidance, not law and not the default: a news item dated 23 October 2026 on the RSZ page about invoice withholding says that the execution of certain obligations for removal activities set by the Act of 15 May 2024 is temporarily suspended ('worden tijdelijk opgeschort'), naming the chain declaration (ketenaangifte), which corresponds to the § 8 declaration of this record. The notice cites no legal instrument, gives no end date and does not name art. 30quinquies; no act or royal decree postponing chapter 12 or amending art. 204 is archived. Under D-047877e9 the default stays the legal instrument's value (art. 30quinquies from 1 January 2027 at the latest); the RSZ reading is shown beside it, and the company decides with its own advisor which value it applies.","evidenceIds":["e17","e18","e19"]}],"quantities":[{"text":"Personal data retained no longer than necessary, with a maximum tied to one year after limitation of all claims (wording continues beyond the quote).","evidenceIds":["e9"]}],"limitations":["Removals counterpart of the construction declaration of works (art. 30bis, § 7). Quote e9 is truncated before an encoding-damaged character ('één jaar'). Royal decree on modalities and on start/end date definitions not found in the archive (see the follow-up of 10 December 2026).","Art. 30quinquies concerns removals activities (by reference to art. 4/2 of the royal decree of 22 January 2010), not construction; it mirrors art. 30bis for construction. Relevant to Flie by analogy or for companies that also perform removals.","Art. 201 sits in chapter 12, which enters into force on a date set by royal decree deliberated in the Council of Ministers, at the latest 1 January 2027 (art. 204, passage p-2d116f1cb6561a70e0193a9f). No such decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary); a listing cannot exclude a decree published after it was saved, so re-check before relying on 1 January 2027.","Archived Justel text of the Act of 15 May 2024 as saved; current consolidated wording, amendments and royal decrees made under art. 30quinquies itself were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition, read against the saved texts but not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) and the French Justel text of the Act of 27 June 1969 (social-security-act-1969-fr, legislation) were read. The list names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of chapter 12, so the statutory latest date of 1 January 2027 applies, which the French consolidation's footnote ('En vigueur : 01-01-2027') matches. 'Start decree not read' is corrected to 'no start decree listed'; the timing claim now cites these texts. Still open: the royal decree on the modalities of the § 8 declaration (art. 30quinquies, § 8, first paragraph: 'volgens de door de Koning bepaalde modaliteiten') and on the definition of the start and end dates; whether one exists is not settled. Such decrees would be made under the Act of 27 June 1969, not under the Act of 15 May 2024, so this list does not show them; Justel counts 287 implementing decrees for the 1969 Act, and they are not archived. Other claims unchanged."]}
```

## lk-bce06d57-3c25-4e3b-969a-e6a5c016af1b

- inputSha256: `fc71deb8e289657753e67aebff94b8ce8fe0b96befb08933e94198841d3228b6`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-cec8c37407e9febb72c504eb (context), social-security-act-1969/p-ce48f8bf9c2ce0e0b4b8a437 (cited), social-security-act-1969/p-35f772e8f248f90b23f82edb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bce06d57-3c25-4e3b-969a-e6a5c016af1b","kind":"financial","title":"Late payment of contributions: surcharge up to 10% and 7% late-payment interest; fixed fee for late advances (art. 28)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-ce48f8bf9c2ce0e0b4b8a437","quote":"De werkgever die de bijdragen niet binnen de door de Koning vastgestelde termijnen stort, is aan de inningorganisme van de socialezekerheidsbijdragen een bijdrageopslag en (een verwijlinterest van 7 pct. verschuldigd"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-ce48f8bf9c2ce0e0b4b8a437","quote":"De bijdrageopslag mag evenwel niet meer bedragen dan 10 pct. van de verschuldigde bijdragen"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-ce48f8bf9c2ce0e0b4b8a437","quote":"De werkgever die de voorschotten van bijdragen niet binnen de door de Koning vastgestelde termijn stort, is aan de inningorganisme van de socialezekerheidsbijdragen een vaste vergoeding verschuldigd"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-ce48f8bf9c2ce0e0b4b8a437","quote":"dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing."},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-ce48f8bf9c2ce0e0b4b8a437","quote":"<W 2015-07-20/13, art. 3, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-ce48f8bf9c2ce0e0b4b8a437","quote":"de werkgever vrijstelling of vermindering mag verlenen van de vaste vergoeding, de bijdrageopslag en de verwijlinteresten, voor zover de werkgever zich niet in een van de in artikel 38, § 3octies, eerste lid, van de voornoemde wet van 29 juni 1981 beschreven situaties bevindt."}],"actor":{"text":"An employer that does not pay contributions or advances within the terms set by the King.","evidenceIds":["e1","e3"]},"action":{"text":"Owes the collecting body a contribution surcharge and late-payment interest; for late advances, a fixed fee.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The King sets the conditions under which the collecting body may grant exemption from or reduction of the fixed fee, the surcharge and the interest, which is only possible if the employer is not in one of the situations of art. 38, § 3octies, first paragraph, of the Act of 29 June 1981; an appeal against a decision on exemption or reduction must be lodged within three months of notification, on pain of forfeiture.","evidenceIds":["e4","e6"]}],"quantities":[{"text":"Late-payment interest of 7%; surcharge capped at 10% of the contributions due.","evidenceIds":["e1","e2"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source and were not verified here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-09-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 28. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c8bd5893-1177-4075-94ac-944be24cb219

- inputSha256: `919b171e19838deaf9304d47937a19eeea40f6223942d2db2b3fc14338303d68`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-6cf1d3c210e7256c773b1650 (context), subcontracting-act-2024-05-15/p-d57dc85892447f3059d853f3 (cited), subcontracting-act-2024-05-15/p-973ace6a12a1f75abfb7d92e (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-395fbfc139c38c2a6c2e9791 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-ac77a407bfbb15bc1b8b2e39 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-7cee2da824e3d15a3b196ba7 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-8b17d2484ae1045d3b5bdad1 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-76e0edef65b72959877512c9 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-218d4803b037c7e835eeeef3 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-0bb23cd1cacfc6600a04d000 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-da6e4b6519e4f893e2a7c741 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-058b79be5daa37c466aee68e (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (cited), subcontracting-act-2024-05-15/p-70b20d3fbbe2e189be1bd630 (context), subcontracting-act-2024-05-15/p-1c1034a374b5e7dd7bf7ee48 (cited), subcontracting-act-2024-05-15/p-c4b939e401c34ba675154bfe (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context), social-penal-code-2010/p-33834809459aa3876bca6877 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c8bd5893-1177-4075-94ac-944be24cb219","kind":"amendment","title":"Social Penal Code art. 166/1 (new): failure to grant due eco-cheques on time punished at level 2 (Act of 15 May 2024, art. 80)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d57dc85892447f3059d853f3","quote":"Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die heeft nagelaten de werknemer de ecocheques toe te kennen die hij verschuldigd is, of die heeft nagelaten de ecocheques toe te kennen op de datum waarop dit moet gebeuren."},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d57dc85892447f3059d853f3","quote":"Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 2 bestaat uit hetzij een strafrechtelijke geldboete van 50 tot 500 euro, hetzij een administratieve geldboete van 25 tot 250 euro."},{"id":"e4","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-ac77a407bfbb15bc1b8b2e39","quote":"een strafrechtelijke geldboete van 400 tot 4000 euro;"},{"id":"e5","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-ac77a407bfbb15bc1b8b2e39","quote":"een administratieve geldboete van 200 tot 2000 euro."},{"id":"e6","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e7","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e8","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-76e0edef65b72959877512c9","quote":"worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e9","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34"},{"id":"e10","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e12","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:"},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1c1034a374b5e7dd7bf7ee48","quote":"Inwerkingtreding : 1 juli 2024"},{"id":"e14","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-ac77a407bfbb15bc1b8b2e39","quote":"Art. 21. Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e15","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e16","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e17","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."},{"id":"e18","sourceId":"social-penal-code-2010","passageId":"p-1fa7b17269a71bb96f79837b","quote":"geldt de regel zowel voor de strafrechtelijke"},{"id":"e19","sourceId":"social-penal-code-2010","passageId":"p-1fa7b17269a71bb96f79837b","quote":"De vermenigvuldigde geldboete mag niet meer dan het honderdvoud van de maximumgeldboete bedragen."}],"actor":{"text":"The employer, its appointee or mandatary.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level-2 sanction for not granting eco-cheques owed to a worker, or not granting them on the due date.","evidenceIds":["e1"]},"timing":[{"text":"Art. 101 as replaced by art. 45 of the Act of 15 May 2024 applied from 1 July 2024 (the Act's general entry into force in the Justel header; art. 45 has no date of its own) until 31 August 2026; art. 21 of the Act of 16 March 2026 replaces art. 101 'vervangen door de wet van 15 mei 2024' and names no amendment in between.","evidenceIds":["e12","e13","e14"]},{"text":"The replaced art. 101 applies from 1 September 2026: art. 64 of the Act of 16 March 2026 (Official Gazette of 1 April 2026) brings art. 21 into force on the day the Acts of 29 February 2024 introducing Books I and II of the Criminal Code enter into force, and those Acts, as amended, set that day at 1 September 2026 (art. 38 and art. 119).","evidenceIds":["e14","e9","e15","e16","e17"]}],"quantities":[{"text":"The fine is multiplied by the number of workers concerned; under art. 103 of the Social Penal Code the multiplication applies to the criminal and the administrative fine alike, and the multiplied fine may not exceed one hundred times the maximum fine.","evidenceIds":["e2","e18","e19"]},{"text":"Level 2 fines in art. 101, before surcharges: criminal fine EUR 50 to 500 or administrative fine EUR 25 to 250 until 31 August 2026 (Act of 15 May 2024, art. 45); criminal fine EUR 400 to 4,000 or administrative fine EUR 200 to 2,000 from 1 September 2026 (Act of 16 March 2026, art. 21), where the level 2 sanction may instead be a probation sentence, a work penalty or a penalty based on the gain.","evidenceIds":["e3","e4","e5"]},{"text":"Surcharge decimes (Act of 5 March 1952, art. 1) come on top of the art. 101 fines, and art. 102 of the Code applies them to administrative fines too: seventy decimes until 31 January 2026, ninety from 1 February 2026 (Act of 19 December 2025, art. 2) and 2.5 from 1 September 2026 (Act of 16 March 2026, art. 2, listed in its art. 64). The texts state the number of decimes, not a factor; read arithmetically (one decime is one tenth) the factors are 8, 10 and 1.25, as recorded in lk-1adcd478-c1e0-42ac-9565-71dbe735dbca.","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"limitations":["Amending Act of 15 May 2024 as archived from Justel (Gazette 21 June 2024); it amends other instruments. Verify the consolidated text of the amended instrument, the entry-into-force date of this article and later amendments before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Whether eco-cheques are owed depends on a sector or company agreement. In construction, the PC 124 sector eco-cheques for manual workers ended on 31 March 2026 (last grant in May 2026) for employers bound by the agreement of 19 March 2026 (199088/CO/124); for other PC 124 employers that end is unknown, because the agreement of 26 June 2023 was made generally binding by the royal decree of 12 September 2024 and no repeal of that decree is archived (lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa), while the PC 200 sector eco-cheques for white-collar staff continue (lk-2e2aca63-c412-4f4c-877f-2a95b418d83a).","Follow-up 2026-12-10: the Official Gazette text of the Act of 16 March 2026 (social-criminal-law-amendment-act-2026-03-16-gazette-nl), the Acts of 29 February 2024 introducing Books I and II of the Criminal Code, the Act of 19 December 2025 (social-penal-code-aggravation-act-2025-12-19) and the Act of 5 March 1952 (criminal-surcharges-act-1952-03-05), all legislation, were read. They settle the level 2 amounts in both periods and the change date: 1 September 2026 follows from art. 64 of the 2026 Act and the Criminal Code introduction Acts, not only from the Justel footnote, and the amounts before that date are those of art. 101 as replaced by art. 45 of the Act of 15 May 2024 (already archived, now cited). Quantity and timing claims were added; the existing claims are unchanged. Still open: how the change of penalty regime on 1 September 2026 applies to an offence committed before or across that date (art. 2 of the new Criminal Code; see lk-1adcd478-c1e0-42ac-9565-71dbe735dbca).","LR5 improvement 2026-12-11: the multiplier claim now includes the cap of art. 103 of the consolidated Social Penal Code (social-penal-code-2010, amendments to 1 June 2026): one hundred times the maximum fine, for criminal and administrative fines alike."]}
```

## lk-cbb0edbb-19cd-4d64-be28-8eca53a05867

- inputSha256: `a0a4347b5bfe032decb9912344b27e99f78f176ac6120cf020c8e31412efddb2`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-e6cfced2d1f894c91208feea (context), social-security-act-1969/p-fe024510a0909936d99ca467 (cited), social-security-act-1969/p-a7e18fd24956c6c51363b5c3 (cited), social-security-act-1969/p-feac0d03323e0caa0d8c9ae8 (cited), social-security-act-1969/p-a1cb29c9029b47b6918367b5 (context), social-security-act-1969/p-e83c0dd31932819cba7558be (cited), social-security-act-1969/p-0aebb1c26b50c28193ee1e49 (context), rsz-royal-decree-1969/p-a11574d2149afa86f0c4430f (cited), rsz-royal-decree-1969/p-e7ec5903e267bdeccab0c18c (cited), rsz-royal-decree-1969/p-698cba040adab6341618b842 (context), rsz-royal-decree-1969/p-1bb61bc59121d1554434762b (context), rsz-royal-decree-1969/p-5a267ed9c0bc49212df1983b (cited), rsz-royal-decree-1969/p-ec942b7da81af09616be6777 (context), rsz-royal-decree-1969/p-f6f8a621b9d2a6b068702a36 (context), rsz-royal-decree-1969/p-dee9fd1eab471f384e1abc6b (cited), rsz-royal-decree-1969/p-2a6f55279e40b70f33866d67 (cited), rsz-royal-decree-1969/p-eead89272e228e6c6b0d3644 (cited), rsz-royal-decree-1969/p-27ffd6e583844bf4c8371f00 (cited), social-security-act-1969/p-46dd4b219708563ffe8f0b0e (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cbb0edbb-19cd-4d64-be28-8eca53a05867","kind":"definition","title":"Act of 27 June 1969 applies to employees and employers bound by an employment contract (art. 1, § 1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-fe024510a0909936d99ca467","quote":"Deze wet vindt toepassing op de werknemers en de werkgevers die door een arbeidsovereenkomst zijn verbonden."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-fe024510a0909936d99ca467","quote":"a) de [1 leerlingen]1;"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-a7e18fd24956c6c51363b5c3","quote":"Deze wet is evenmin van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-fe024510a0909936d99ca467","quote":"b) de personen tot wie de Koning deze toepassing in uitvoering van artikel 2,"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-e83c0dd31932819cba7558be","quote":"de toepassing van deze wet uitbreiden tot de personen die, zonder door een arbeidsovereenkomst te zijn verbonden, tegen loon arbeidsprestaties onder het gezag van een ander persoon verrichten"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-e83c0dd31932819cba7558be","quote":"de toepassing van deze wet tot een of meer van de bij artikel 5 opgesomde regelingen beperken"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-e83c0dd31932819cba7558be","quote":"de bijzondere toepassingsmodaliteiten vastleggen, waarbij van zekere bepalingen van deze wet wordt afgeweken"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-e83c0dd31932819cba7558be","quote":"onder de voorwaarden die Hij bepaalt, aan de toepassing van deze wet onttrekken de categorie"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-e7ec5903e267bdeccab0c18c","quote":"Aan de toepassing van de wet worden onttrokken, de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor tewerkstelling van studenten"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-e7ec5903e267bdeccab0c18c","quote":"gedurende [7 650]7 aangegeven uren studentenarbeid per kalenderjaar gedurende de periodes van niet verplichte aanwezigheid in de onderwijsinstellingen"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-5a267ed9c0bc49212df1983b","quote":"De toepassing van de wet wordt beperkt tot de regeling betreffende de jaarlijkse vakantie van de werknemers, wat de leerlingen betreft, en dit tot 31 december van het jaar waarin ze de leeftijd van achttien jaar bereiken."},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-dee9fd1eab471f384e1abc6b","quote":"Aan de toepassing van de wet worden onttrokken, de werknemers die occasionele arbeid verrichten"},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-2a6f55279e40b70f33866d67","quote":"Aan de toepassing van de wet worden onttrokken de werknemers die arbeidsprestaties verrichten in het kader van een PWA-arbeidsovereenkomst"},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-eead89272e228e6c6b0d3644","quote":"Aan de toepassing van de wet worden onttrokken voor zover de bedoelde betrekking in de loop van een kalenderjaar 25 arbeidsdagen niet overschrijdt"},{"id":"e15","sourceId":"rsz-royal-decree-1969","passageId":"p-e7ec5903e267bdeccab0c18c","quote":"<W 2025-04-10/12, art. 2, 254; Inwerkingtreding : 01-01-2025>"},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-feac0d03323e0caa0d8c9ae8","quote":"<W 2020-12-24/08, art. 45, 078; Inwerkingtreding : 01-01-2021>"},{"id":"e17","sourceId":"social-security-act-1969","passageId":"p-e83c0dd31932819cba7558be","quote":"<W 2013-11-11/01, art. 2, 048; Inwerkingtreding : 01-10-2013>"},{"id":"e18","sourceId":"rsz-royal-decree-1969","passageId":"p-5a267ed9c0bc49212df1983b","quote":"<KB 2014-06-29/21, art. 2, 176; Inwerkingtreding : 01-07-2015. Zie ook art. 3>"},{"id":"e19","sourceId":"rsz-royal-decree-1969","passageId":"p-dee9fd1eab471f384e1abc6b","quote":"<KB 1987-08-24/30, art. 1, 018; Inwerkingtreding : 01-10-1987>"},{"id":"e20","sourceId":"rsz-royal-decree-1969","passageId":"p-2a6f55279e40b70f33866d67","quote":"<Ingevoegd bij KB 1999-06-13/53, art. 1; Inwerkingtreding : 01-01-2000>"},{"id":"e21","sourceId":"rsz-royal-decree-1969","passageId":"p-eead89272e228e6c6b0d3644","quote":"<KB 1987-11-19/31, art. 1, 020; Inwerkingtreding : 01-10-1987>"},{"id":"e22","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."},{"id":"e23","sourceId":"rsz-royal-decree-1969","passageId":"p-eead89272e228e6c6b0d3644","quote":"2° de [1 Vlaamse Radio- en Televisieomroep (VRT)]1"},{"id":"e24","sourceId":"rsz-royal-decree-1969","passageId":"p-eead89272e228e6c6b0d3644","quote":"In afwijking van het eerste lid, worden de werkgevers en de werknemers bedoeld in 1° en 3° tot en met 7° van het eerste lid onttrokken aan de toepassing van de wet, voor zover de bedoelde betrekking in de loop van een kalenderjaar niet meer dan:"},{"id":"e25","sourceId":"rsz-royal-decree-1969","passageId":"p-eead89272e228e6c6b0d3644","quote":"1° 300 uren overschrijdt, met een kwartaalplafond overeenstemmend met 190 uren tijdens het derde kwartaal en 100 uren voor de andere kwartalen van hetzelfde kalenderjaar, bij één of meer werkgevers"},{"id":"e26","sourceId":"rsz-royal-decree-1969","passageId":"p-eead89272e228e6c6b0d3644","quote":"2° In afwijking van de bepaling onder 1°, 450 uren overschrijdt, met een kwartaalplafond overeenstemmend met 285 uren tijdens het derde kwartaal en 150 uren voor de andere kwartalen van hetzelfde kalenderjaar, bij één of meer werkgevers voor de activiteiten die verband houden met de sportinitiatie of sportactiviteiten"},{"id":"e27","sourceId":"rsz-royal-decree-1969","passageId":"p-27ffd6e583844bf4c8371f00","quote":"Dit artikel is alleen toepasselijk zo de werkgever vóór elke tewerkstelling ervan aangifte doet bij de [3 Rijksdienst voor Sociale Zekerheid]3."},{"id":"e28","sourceId":"rsz-royal-decree-1969","passageId":"p-a11574d2149afa86f0c4430f","quote":"(5)<KB 2021-12-23/09, art. 1, 224; Inwerkingtreding : 01-01-2022>"}],"actor":{"text":"Employees and employers bound by an employment contract.","evidenceIds":["e1"]},"action":{"text":"The Act of 27 June 1969 (social security of employees) applies to them.","evidenceIds":["e1"]},"conditions":[{"text":"Apprentices are treated as employees and the persons employing apprentices as employers; the King defines apprentices.","evidenceIds":["e2"]},{"text":"Also treated as employees are the persons to whom the King extends the Act under article 2, § 1, 1° (persons who, without an employment contract, work for pay under another person's authority or in similar conditions), and as employers the persons the King designates under that provision.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Art. 1, § 4, still excludes persons under the Act of 24 December 2020 on association work, where the conditions of its article 42 are met; that Act ceased to have effect on 31 December 2021 (its art. 72), so the exclusion has no practical effect for work after that date. Further exclusions in art. 1, §§ 2 and 3 (merchant seamen, certain physicians) were not analysed.","evidenceIds":["e3","e22"]},{"text":"Under article 2, § 1, 2° to 4°, the King may, for categories of workers He determines, limit the Act to one or more of the schemes listed in article 5, set special rules derogating from the Act, or withdraw from the Act workers in ancillary or essentially short-term employment and their employers. The royal decree of 28 November 1969 (rsz-royal-decree-1969) uses these powers, among others: art. 17bis withdraws students under a student employment contract (title VII of the Act of 3 July 1978) for up to 650 declared hours of student work per calendar year during periods of non-compulsory attendance at educational institutions, provided the employer declared them in Dimona (art. 7 of the royal decree of 5 November 2002); art. 4 limits the Act for apprentices to the annual-holiday scheme until 31 December of the year they turn 18; arts. 16 and 16bis withdraw occasional household work and PWA (local employment agency) work; art. 17 withdraws certain listed employment, only if the employer declares it to the RSZ before each employment (§ 2): for the public broadcasters (§ 1, first paragraph, 2°) up to 25 working days per calendar year, and for the other listed categories (1° and 3° to 7°, for example socio-cultural and sports activities) since 1 January 2022 up to 300 hours per calendar year with one or more employers (at most 190 hours in the third quarter and 100 hours in each other quarter), or up to 450 hours (at most 285 and 150 hours) for activities connected with sports initiation or sports activities. This list is not complete: other articles of that decree and other instruments were not analysed (see also lk-e29db205-87ed-497b-b1dc-45c80714fc41 and lk-6d677893-398b-49d7-bfc4-69ba690ffaf4).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e23","e24","e25","e26","e27","e28"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Scope only. Whether a given worker is an employee (authority test, assimilations under art. 2 and royal decrees) was not assessed.","LR5 improvement 2026-12-12: added the assimilations of article 1, § 1, 1° b) and 2° b), and an exception for the King's powers under article 2, § 1, 2° to 4°, with the uses made of them in the royal decree of 28 November 1969 (students up to 650 declared hours under art. 17bis, apprentices limited to annual holidays under art. 4, arts. 16, 16bis and 17); the decree's conditions for each withdrawal were not analysed in full, the excluded categories listed are not exhaustive, and contributions owed under other instruments for withdrawn workers (for example a solidarity contribution on student work) were not assessed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e28"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 17bis, Art. 1, Art. 2, Art. 4, Art. 16, Art. 16bis, Art. 17. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cfd33865-c150-446c-87a8-20548505243c

- inputSha256: `7d73908e428d45fc2bbf9dbbffa12221065e5927a02fc6796391ce9ae6a109ca`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-d56a96736010119e27eedce0 (context), wage-protection-act-1965/p-2a9b99c42e724bb6b549b3f7 (cited), wage-protection-act-1965/p-babc0833fd791adb135df614 (cited), final-pay-statement-royal-decree-1966-09-27/p-e1776eb58d04b71edb22aa98 (context), final-pay-statement-royal-decree-1966-09-27/p-f1efd229c12c643d038c57ac (cited), final-pay-statement-royal-decree-1966-09-27/p-bb015348b19fff40ff78cf77 (cited), final-pay-statement-royal-decree-1966-09-27/p-5f3f2c3409dae2115b7b58be (cited), final-pay-statement-royal-decree-1966-09-27/p-35a2f3118c27d60ca4b06e7a (cited), final-pay-statement-royal-decree-1966-09-27/p-09514c77d1de627eb9e6fb5f (context), pay-statement-data-royal-decree-2009-09-20/p-8cfc2e9b524834d166735e47 (context), pay-statement-data-royal-decree-2009-09-20/p-a8107d617e106002a349e1f7 (cited), pay-statement-data-royal-decree-2009-09-20/p-7c453b01514b3258112d047c (cited), pay-statement-data-royal-decree-2009-09-20/p-6d46d237964290576e275a53 (cited), pay-statement-data-royal-decree-2009-09-20/p-ab1d610b1c04b42cc93ad192 (context), wage-protection-act-1965/p-f78b273552aebf88e0222b80 (cited), wage-protection-act-1965/p-15cabdc4401969fe1d11c126 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cfd33865-c150-446c-87a8-20548505243c","kind":"obligation","title":"Wage Protection Act art. 15: at each final wage payment the worker receives a pay statement on paper or electronically","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-2a9b99c42e724bb6b549b3f7","quote":"Bij elke definitieve betaling wordt aan de werknemer een afrekening overhandigd (, hetzij in papieren vorm, hetzij in elektronische vorm)."},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-2a9b99c42e724bb6b549b3f7","quote":"De Koning kan bepalen dat de afrekening bepaalde gegevens moet bevatten"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-2a9b99c42e724bb6b549b3f7","quote":"Binnen zes maanden na de inwerkingtreding van deze wet bepalen de paritaire comit"},{"id":"e4","sourceId":"final-pay-statement-royal-decree-1966-09-27","passageId":"p-f1efd229c12c643d038c57ac","quote":"dat op de datum waarop dit besluit in werking treedt geen beslissing heeft genomen bij toepassing van artikel 15, tweede lid, van die wet, of wiens beslissing op die datum niet algemeen verbindend is verklaard."},{"id":"e5","sourceId":"final-pay-statement-royal-decree-1966-09-27","passageId":"p-bb015348b19fff40ff78cf77","quote":"De afrekening die aan de werknemer bij elke definitieve betaling wordt overhandigd moet, voor zover ze niet overbodig zijn, de volgende gegevens bevatten:"},{"id":"e6","sourceId":"final-pay-statement-royal-decree-1966-09-27","passageId":"p-bb015348b19fff40ff78cf77","quote":"5. omvang van de prestaties (uren, dagen, maanden, aantal stuks, enz.);"},{"id":"e7","sourceId":"final-pay-statement-royal-decree-1966-09-27","passageId":"p-5f3f2c3409dae2115b7b58be","quote":"14. af te trekken bedragen (voorschotten, voordelen in natura, boeten, overdracht van en beslag op loon, enz.), zo nodig in bijlage gedetailleerd te vermelden;"},{"id":"e8","sourceId":"final-pay-statement-royal-decree-1966-09-27","passageId":"p-35a2f3118c27d60ca4b06e7a","quote":"Art. 3. Dit besluit treedt in werking op 1 januari 1967."},{"id":"e9","sourceId":"pay-statement-data-royal-decree-2009-09-20","passageId":"p-a8107d617e106002a349e1f7","quote":"het aantal overuren dat voor de betrokken betaalperiode geen recht geeft op een fiscale lastenverlaging;"},{"id":"e10","sourceId":"pay-statement-data-royal-decree-2009-09-20","passageId":"p-a8107d617e106002a349e1f7","quote":"het aantal overuren dat voor de betrokken betaalperiode recht geeft op een fiscale lastenverlaging."},{"id":"e11","sourceId":"pay-statement-data-royal-decree-2009-09-20","passageId":"p-a8107d617e106002a349e1f7","quote":"Deze gegevens moeten in aparte rubrieken worden onderverdeeld."},{"id":"e12","sourceId":"pay-statement-data-royal-decree-2009-09-20","passageId":"p-a8107d617e106002a349e1f7","quote":"het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comit"},{"id":"e13","sourceId":"pay-statement-data-royal-decree-2009-09-20","passageId":"p-7c453b01514b3258112d047c","quote":"het bedrag van de sociale werkbonus"},{"id":"e14","sourceId":"pay-statement-data-royal-decree-2009-09-20","passageId":"p-7c453b01514b3258112d047c","quote":"het bedrag van de fiscale werkbonus"},{"id":"e15","sourceId":"pay-statement-data-royal-decree-2009-09-20","passageId":"p-7c453b01514b3258112d047c","quote":"(1)<Ingevoegd bij KB 2024-03-05/05, art. 2, 002; Inwerkingtreding : 01-04-2024>"},{"id":"e16","sourceId":"pay-statement-data-royal-decree-2009-09-20","passageId":"p-6d46d237964290576e275a53","quote":"Art. 2. Dit besluit heeft uitwerking met ingang van 1 juli 2009."},{"id":"e17","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht"},{"id":"e18","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"§ 2. De werkgevers zijn gedurende een door de Koning bepaalde periode vrijgesteld van het opstellen van de afrekening bedoeld in artikel 15 voor zover zij, gedurende de periode van tewerkstelling bedoeld in paragraaf 1, 1°, van dit artikel, aan de door de Koning aangewezen ambtenaren, op hun verzoek, bezorgen :"},{"id":"e19","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"zijn zij ertoe gehouden de in artikel 15 bedoelde afrekening op te stellen en bij te houden."},{"id":"e20","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"§ 5. Na afloop van de door de Koning krachtens § 2 vastgestelde periode zijn de werkgevers verplicht de in artikel 15 bedoelde afrekening op te stellen overeenkomstig ditzelfde artikel."},{"id":"e21","sourceId":"wage-protection-act-1965","passageId":"p-f78b273552aebf88e0222b80","quote":"van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht"},{"id":"e22","sourceId":"wage-protection-act-1965","passageId":"p-f78b273552aebf88e0222b80","quote":"§ 2. De werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer zijn vrijgesteld van het opstellen van de afrekening bedoeld in artikel 15."}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Hands the worker a pay statement (afrekening) at every final payment, on paper or in electronic form.","evidenceIds":["e1"]},"conditions":[{"text":"The King may prescribe data that the statement must contain and how they are grouped in headings (power, not a direct rule); the joint committees determine which data the document must contain, and the Act provides that the King acts on the National Labour Council's advice where they fail to do so or no joint committee exists.","evidenceIds":["e2","e3"]},{"text":"Royal decree of 27 September 1966 (private sector): the statement must contain, as far as they are not superfluous, fifteen items, among them the employer's name and address, the worker's name and registration number with the employer, the period covered, the extent of the performances (hours, days, months, pieces), the base wage, the sums due in cash (for work done, overtime supplements, public holidays and compensatory rest, maintained wage during suspension, premiums) and benefits in kind, the gross total, social-security deductions, the taxable amount, the withholding tax, the net sum, the amounts to deduct (advances, benefits in kind, fines, assignment and attachment of wage) and the net amount to pay. By its art. 1 this decree applies only to employers for whom no joint committee exists or whose joint committee had, on 1 January 1967, taken no decision under art. 15, second paragraph, of the Act, or none declared generally binding.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Royal decree of 20 September 2009 (all statements under art. 15, where applicable): the statement shows, in separate headings, the number of overtime hours of the pay period that give no right to a tax reduction and the number that do; overtime here means the overtime of art. 29 of the Labour Act and also the hours for which a wage supplement is granted under art. 7, § 1, second paragraph, of royal decree no. 213 on working time in construction (PC 124). Since 1 April 2024 it also shows, in separate headings, the amount of the social work bonus and of the fiscal work bonus.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15"]}],"exceptions":[{"text":"Art. 15bis: an employer whose undertaking carries on real, substantial activities in a country other than Belgium and who temporarily employs workers in Belgium is exempt from drawing up this statement for a period set by the King, provided it supplies the designated officials, on request, with the comparable pay documents of the country where it is established and/or a translation. It must draw up the statement if it does not supply the requested documents, and after that period. The conditions are recorded in lk-5a37d7d7-c3be-41b7-8ca4-05985ef10b23.","evidenceIds":["e17","e18","e19","e20"]},{"text":"Art. 15ter: an employer established abroad with real, substantial activities there who employs drivers in Belgium temporarily in the road-transport sector is exempt from drawing up this statement (§ 2).","evidenceIds":["e21","e22"]}],"timing":[{"text":"The 1966 decree entered into force on 1 January 1967; the 2009 decree has effect from 1 July 2009; its art. 1bis (work bonus) from 1 April 2024.","evidenceIds":["e8","e16","e15"]}],"limitations":["Research package rq-4a514a41b530d811d3f9ce412ce8173b; passages cited: p-2a9b99c42e724bb6b549b3f7.","9 December 2026, archived texts: the royal decrees of 27 September 1966 (final-pay-statement-royal-decree-1966-09-27) and 20 September 2009 (pay-statement-data-royal-decree-2009-09-20) were read and added. Whether the 1966 list applies to a PC 124 employer depends on whether the Joint Committee for Construction had a generally binding decision under art. 15 on 1 January 1967; no such decision is in the archive, so that point stays open. The 2009 decree names the royal decree no. 213 hours explicitly and has no such scope limit.","9 December 2026, later saved texts: a PC 124 rule on pay-slip content is now saved with its binding decree. The royal decree of 10 April 2015 (pc124-travel-cao-binding-2015-04-10) declares generally binding the agreement of 12 June 2014 on travel costs, whose art. 9 says the pay slip states the amount of the mobility allowance and that a monthly written per-day detail of kilometres is handed over with the pay slip; this is recorded in lk-4cdca7b6-f3cc-464e-8882-cf817b56965f and, for the 2019 agreement, lk-c065dfa8-d7d3-4033-aba4-daff86430744, and is not repeated here. It is an agreement on travel costs, not a decision of the joint committee under art. 15 on the content of the pay statement, so the question whether the 1966 list applies to a PC 124 employer stays open.","For Flie: pay statements come from the payroll provider; Flie does not issue them. The split of overtime hours by tax treatment is a payroll matter; Flie's export can only carry the hours and the kind of overtime the company recorded.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94

- inputSha256: `0af69d1f7d9fcd37366473db50684d50e407e3bc4d12f0558f341b0df8c920a8`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-8899f3390ee9a107ba7d658a (context), social-security-act-1969/p-607c26f11d8a3271ab153e8c (cited), social-security-act-1969/p-932230bae82cddc3a1f7442d (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), social-security-act-1969/p-c50b6145b1048f05bb01948d (context), social-security-act-1969/p-e912ae67d2080c9e4ec2ce1c (cited), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94","kind":"threshold","title":"Debt certificate for invoices of EUR 7,143 or more; 35% of the invoice if not supplied within a month (art. 30bis, § 4)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst."},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-607c26f11d8a3271ab153e8c","quote":"hoger is dan of gelijk aan 7 143,00 euro"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008>"}],"actor":{"text":"A principal or contractor that finds, using RSZ's public database (which has evidential force), that it must withhold on invoices of its co-contractor.","evidenceIds":["e1"]},"action":{"text":"Invites the co-contractor to provide a certificate stating its debt (contributions, surcharges, civil sanction, interest and legal costs).","evidenceIds":["e2"]},"conditions":[{"text":"If the co-contractor confirms debts above the withholding, or does not provide the certificate, the principal or contractor withholds 35% of the invoice amount and pays it to RSZ.","evidenceIds":["e4"]}],"timing":[{"text":"The certificate reflects the debt on the day it is drawn up; the King sets its validity. It must be provided within the month after the request.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Applies where the invoice amount is greater than or equal to EUR 7,143.00; the King may adjust that amount. The future-law version keeps EUR 7,143.00.","evidenceIds":["e2","e5","e6"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","The text does not say whether the EUR 7,143 is including or excluding VAT; RSZ guidance (not law) says excluding VAT.","The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source and were not verified here.","Flie's withholding feature only records counterparty checks by hand (ADR 0041); this proposition does not authorise any automatic withholding, payment or block."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e8","e7"],"note":"Start of the wording quoted in this record: Justel shows art. 30bis as replaced from 1 January 2008 and prints no later amendment mark in § 4, from which all quoted parts come; amendment (11), from 1 April 2019, marks other paragraphs of the article. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1

- inputSha256: `519aa0704316309fddef0f1e5f9c4edba27c5c8ca49fd7cb3d6f7331bb46388e`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-585b03addb79fc83d8697dbf (context), subcontracting-act-2024-05-15/p-995d9c210ad6d865ec04df83 (cited), subcontracting-act-2024-05-15/p-3474fdf43876c74eaf8a053b (cited), subcontracting-act-2024-05-15/p-1740c7a92813cfe8a93dec38 (context), subcontracting-act-2024-05-15/p-84a7113fb4adee4aa17f1235 (cited), subcontracting-act-2024-05-15/p-e3ddb0a734da9870ca4be8e1 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), social-security-act-1969-fr/p-7677ad5d50d6f6ce928fb75b (context), social-security-act-1969-fr/p-ed06699d7ae481a01cdfcdba (cited), social-security-act-1969-fr/p-bfb1029941142701b8ffea48 (context), rsz-withholding-overview/p-df7f2d54dac646ea892253a8 (context), rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (cited), rsz-withholding-overview/p-82748d2754e0597e53edb95b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1","kind":"financial","title":"Act of 27 June 1969 art. 30quinquies §§ 1-2, 4-6 and 10 (Act of 15 May 2024 art. 201): joint liability for social debts in removals, released by correct 35% withholding","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"De opdrachtgever die voor de in "},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"vermelde activiteiten een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant."},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"vermelde activiteiten een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant."},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de activiteiten toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde."},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst."},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"geldt ook voor de sociale schulden van de vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap die optreedt als aannemer of onderaannemer."},{"id":"e7","sourceId":"subcontracting-act-2024-05-15","passageId":"p-84a7113fb4adee4aa17f1235","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in "},{"id":"e8","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e9","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e10","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e11","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e12","sourceId":"social-security-act-1969-fr","passageId":"p-ed06699d7ae481a01cdfcdba","quote":"<L 2024-05-15/19, art. 201, 092; En vigueur : 01-01-2027>"},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"Men verstaat onder eigen sociale schulden, de sommen die verschuldigd kunnen zijn aan de Rijksdienst voor sociale zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor sociale zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor sociale zekerheid. De Koning stelt hiervan een lijst op."},{"id":"e14","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"Voor de toepassing van paragraaf 2, zevende lid, wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die:"},{"id":"e15","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"iste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;"},{"id":"e16","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"niet meer dan 2.500 euro verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten."},{"id":"e17","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning."},{"id":"e18","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in "},{"id":"e19","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"bedoelde hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e20","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in "},{"id":"e21","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld."},{"id":"e22","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"In geval van toepassing van de hoofdelijke aansprakelijkheid bedoeld in paragraaf 2, mogen de gevorderde bedragen in het kader van deze hoofdelijke aansprakelijkheid en de bijslagen niet hoger zijn dan het bedrag van de schuld van de medecontractant voor dewelke de hoofdelijke aansprakelijkheid werd ingeroepen."},{"id":"e23","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"Als sociale schulden worden ook beschouwd de sommen die opge"},{"id":"e24","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"ist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid."},{"id":"e25","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"opdrachtgever: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;"},{"id":"e26","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e27","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e28","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"worden tijdelijk opgeschort."},{"id":"e29","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden."}],"actor":{"text":"Principal (anyone who gives an order to have work carried out for a price, § 1, 2°) engaging a removals contractor, and contractor engaging a subcontractor.","evidenceIds":["e1","e2","e3","e25"]},"action":{"text":"Is jointly liable for its co-contractor's social debts where that co-contractor has social debts when the contract is concluded, including debts arising during performance and debts of partners in a temporary, silent or ordinary partnership acting as (sub)contractor.","evidenceIds":["e2","e3","e5","e6"]},"conditions":[{"text":"The co-contractor has social debts at the time the contract is concluded (§ 2, first and second paragraphs). § 2, seventh paragraph defines own social debts ('eigen sociale schulden') as the sums that may be owed to the NSSO (RSZ); an employer that has not sent the NSSO all required declarations up to and including those for the penultimate expired quarter is a debtor, and the King draws up a list of debtors and may set an amount below which an employer is not a debtor. § 2, eighth paragraph adds that sums claimed under the joint liability in the situations of the fifth and sixth paragraphs also count as social debts. The archived text read does not say expressly that the seventh-paragraph definition governs 'sociale schulden' in the first and second paragraphs. For the seventh paragraph an employer is not a debtor if it has sent all required declarations up to and including those for the penultimate expired quarter and owes no more than EUR 2,500 in contributions, surcharges, fixed indemnities, late-payment interest or legal costs (§ 4).","evidenceIds":["e2","e3","e13","e23","e24","e14","e15","e16"]}],"exceptions":[{"text":"Not applicable to a natural-person principal having the work done exclusively for private purposes (§ 10).","evidenceIds":["e7"]},{"text":"The § 2 joint liability is not applied where the withholding and payment of § 5 were correctly made at every payment of part or all of the price to a contractor or subcontractor that had social debts at the time of payment (§ 5, fourth paragraph). Under § 5, first and second paragraphs, the principal or contractor must at such a payment withhold 35% of the amount it owes, excluding VAT, and pay it to the NSSO, under arrangements set by the King; the withholding and payment are limited, where applicable, to the amount of the debts of the contractor or subcontractor at the time of payment (third paragraph). That withholding duty is described here only as the condition of this release.","evidenceIds":["e17","e18","e19","e26"]}],"timing":[{"text":"Entry into force: chapter 12 of the Act of 15 May 2024, which inserts art. 30quinquies (art. 201), enters into force on a date set by a royal decree deliberated in the Council of Ministers and at the latest on 1 January 2027 (art. 204). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns chapter 12, and the French Justel consolidation of the Act of 27 June 1969 gives 'En vigueur : 01-01-2027' for art. 30quinquies. Unless a start decree is published before that day, art. 30quinquies applies from 1 January 2027.","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"Conflicting official guidance, not law and not the default: a news item dated 23 October 2026 on the RSZ page about invoice withholding says that the execution of certain obligations for removal activities set by the Act of 15 May 2024 is temporarily suspended ('worden tijdelijk opgeschort'), naming the invoice withholding for social debts and the joint liability for social debts, both stated in this record. The notice cites no legal instrument, gives no end date and does not name art. 30quinquies; no act or royal decree postponing chapter 12 or amending art. 204 is archived. Under D-047877e9 the default stays the legal instrument's value (art. 30quinquies from 1 January 2027 at the latest); the RSZ reading is shown beside it, and the company decides with its own advisor which value it applies.","evidenceIds":["e27","e28","e29"]}],"quantities":[{"text":"Liability capped at the total price of the activities entrusted, excluding VAT.","evidenceIds":["e4"]},{"text":"Where the withholding and payment were not correctly made at every payment, any amounts paid to the NSSO are deducted from the amount for which the principal or contractor is held liable under § 2 (§ 5, fifth paragraph).","evidenceIds":["e20","e21"]},{"text":"When the § 2 joint liability is applied, the amounts claimed under it and the surcharges may not exceed the debt of the co-contractor for which the liability is invoked (§ 6, second paragraph).","evidenceIds":["e22"]}],"limitations":["Quote e7 is truncated before an encoding-damaged character; full § 10 wording ends 'uitsluitend voor privédoeleinden laat uitvoeren'. Contractors without staff or identified without own debts can be listed as debtor after 30 days from a registered notice (§ 2, fifth and sixth paragraphs).","Art. 30quinquies concerns removals activities (by reference to art. 4/2 of the royal decree of 22 January 2010), not construction; it mirrors art. 30bis for construction. A construction company that orders such removals activities for a price from a contractor is itself a principal under § 2 (§ 1, 2°), and a company that performs removals is a contractor; it is not relevant only by analogy.","Art. 201 sits in chapter 12, which enters into force on a date set by royal decree deliberated in the Council of Ministers, at the latest 1 January 2027 (art. 204, passage p-2d116f1cb6561a70e0193a9f). No such decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary); a listing cannot exclude a decree published after it was saved, so re-check before relying on 1 January 2027.","Archived Justel text of the Act of 15 May 2024 as saved; current consolidated wording, amendments and royal decrees made under art. 30quinquies itself were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition read against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) and the French Justel text of the Act of 27 June 1969 (social-security-act-1969-fr, legislation) were read. The list names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of chapter 12, so the statutory latest date of 1 January 2027 applies, which the French consolidation's footnote ('En vigueur : 01-01-2027') matches. 'Start decree not read' is corrected to 'no start decree listed'; the timing claim now cites these texts. Still open: whether any royal decree implementing art. 30quinquies itself exists. Such decrees would be made under the Act of 27 June 1969, not under the Act of 15 May 2024, so this list does not show them; Justel counts 287 implementing decrees for the 1969 Act, and they are not archived. Other claims unchanged.","LR5 improvement 2026-12-11: added from the archived art. 30quinquies (passages p-995d9c210ad6d865ec04df83 and p-3474fdf43876c74eaf8a053b) the definition of social debts (§ 2, seventh paragraph) and the EUR 2,500 / filed-declarations test (§ 4) as a condition, the release from § 2 liability by correct 35% withholding and payment at every payment (§ 5, first to fourth paragraphs) as an exception, and the deduction of amounts paid (§ 5, fifth paragraph) and the cap on claimed amounts and surcharges (§ 6, second paragraph) as quantities; title widened accordingly. Quotes e18 to e21 stop before and start after the encoding-damaged section sign in 'de in § 2 bedoelde'; e15 starts after the damaged letter in 'gevraagde'. Paragraph numbers were counted in the archived text. Other claims unchanged; the royal decrees on the withholding arrangements and the list of debtors were not read.","LR5 improvement 2026-12-11: the condition now says that § 2, seventh paragraph defines own social debts ('eigen sociale schulden') rather than presenting it as the general meaning of the § 2 trigger, and adds § 2, eighth paragraph (sums claimed under joint liability in the situations of the fifth and sixth paragraphs also count as social debts; quotes e23 and e24 stop at and start after the damaged letter in 'opgeëist'); the actor quotes the § 1, 2° definition of principal, and the second limitation, which said the article was relevant 'by analogy or for companies that also perform removals', now says that a construction company ordering removals activities is itself a principal. This record overlaps with lk-8fe7085e, lk-15d6c77e, lk-796e26dc and lk-61327fd3; no relationships were recorded for that overlap."]}
```

## lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d

- inputSha256: `24b3405ef4f8dc0c8382c587d42f64a416962a78bf248eaf9d7f0894d93f61c9`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-b7666f49430ee2ba2d624a82 (context), work-rules-act-1965/p-2b5a10c4824fcdd6bcf8c73b (cited), work-rules-act-1965/p-6ae8df0f967e47c7af5eac72 (cited), work-rules-act-1965/p-d4815a8e7abd01dc64bde7ef (cited), work-rules-act-1965/p-31e57246bfbaa2fb6c9b5461 (context), wage-protection-act-1965/p-60af25f9313e0b864898ba9a (context), wage-protection-act-1965/p-3f69170cd77c1eb8dee69627 (cited), wage-protection-act-1965/p-10b75928abddb5d21c000b01 (context), work-rules-act-1965/p-ab9259e574e50e6d29c546af (context), work-rules-act-1965/p-3544c67f2f558086927ae262 (cited), work-rules-act-1965/p-b870cd2065df1fdddc351c1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d","kind":"threshold","title":"Fines under the work rules: total per day at most one fifth of the daily wage, and the proceeds used for the benefit of the workers, after consulting the works council where one exists (Work Rules Act arts. 18, 19 and 19bis)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-2b5a10c4824fcdd6bcf8c73b","quote":"Indien de straf bestaat in een geldboete mag het totaal van de per dag opgelegde boeten een vijfde van het dagloon niet overschrijden."},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-6ae8df0f967e47c7af5eac72","quote":"De opbrengst van de geldboeten moet worden aangewend ten voordele van de werknemers."},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-6ae8df0f967e47c7af5eac72","quote":"Waar een ondernemingsraad bestaat, moet de bestemming van de opbrengst der geldboeten na overleg met deze worden vastgelegd."},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-d4815a8e7abd01dc64bde7ef","quote":"De artikelen 16 tot 19 van deze wet zijn niet van toepassing op de openbare diensten die, voor de inwerkingtreding van deze bepaling, niet onder het toepassingsgebied van deze wet vielen."},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-d4815a8e7abd01dc64bde7ef","quote":"<Ingevoegd bij W 2002-12-18/55, art. 8; Inwerkingtreding : 01-07-2003>"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"de krachtens het werkplaatsreglement opgelegde geldboeten;"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"van het bij elke uitbetaling verschuldigde loon in specie na aftrek van de inhoudingen op grond van de belastingwetgeving, van de wetgeving op de sociale zekerheid"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"Op het loon van de werknemer mogen alleen in mindering worden gebracht:"},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"Deze beperking is echter niet van toepassing wanneer de werknemer bedrog heeft gepleegd of v"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"bedoelde vergoedingen en schadeloosstellingen vrijwillig zijn dienstbetrekking heeft be"},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"<W 2018-01-15/02, art. 7, 029; Inwerkingtreding : 15-02-2018>"},{"id":"e12","sourceId":"work-rules-act-1965","passageId":"p-3544c67f2f558086927ae262","quote":"Inwerkingtreding : 1 juni 1965"},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-d4815a8e7abd01dc64bde7ef","quote":"<Ingevoegd bij W 2002-12-18/55, art. 8; Inwerkingtreding : 01-07-2003>"},{"id":"e14","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"en van particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid."}],"actor":{"text":"Employer that imposes fines as penalties under its work rules.","evidenceIds":["e1","e2"]},"action":{"text":"Keeps the total of fines imposed per day within one fifth of the daily wage and uses the proceeds of fines for the benefit of the workers.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where a works council exists, the use of the proceeds is decided after consulting it.","evidenceIds":["e3"]},{"text":"Fines imposed under the work rules are among the only deductions allowed from wages (art. 23, first paragraph, 2° of the Wage Protection Act), and the total of the deductions of art. 23 is capped at one fifth of the cash wage due at each payment, after the deductions under tax law, social-security law and private or collective agreements on supplementary social-security benefits.","evidenceIds":["e8","e6","e7","e14"]}],"exceptions":[{"text":"Arts. 16 to 19 do not apply to public services that were outside the Act before art. 19bis entered into force (inserted by the Act of 18 December 2002, in force 1 July 2003).","evidenceIds":["e4","e5"]},{"text":"The art. 23 cap of one fifth on all deductions together does not apply when the worker has committed fraud or has ended his employment voluntarily before the indemnities of art. 23, first paragraph, 3° were settled (Wage Protection Act art. 23).","evidenceIds":["e9","e10"]}],"quantities":[{"text":"At most one fifth of the daily wage in fines per day.","evidenceIds":["e1"]},{"text":"Second cap: all art. 23 deductions together at most one fifth of the cash wage due at each payment, after the deductions under tax law, social-security law and private or collective agreements on supplementary social-security benefits (Wage Protection Act art. 23).","evidenceIds":["e7","e14"]}],"limitations":["Research package rq-7dcfe4fadca89533de970d30f743e923 (p-6ae8df0f967e47c7af5eac72, p-d4815a8e7abd01dc64bde7ef). Art. 18 (p-2b5a10c4824fcdd6bcf8c73b) lies outside the package and is cited for the cap.","Archived Justel consolidated text of the Act of 8 April 1965 establishing work rules (work-rules-act-1965, LEGISLATION, registry VERIFIED; Justel header: published 5 May 1965, in force 1 June 1965, text updated to 1 June 2026). Amendments after that date and the authentic Belgian Official Gazette text were not checked. The extraction replaces some characters (section sign, degree sign, accents) with placeholders.","9 December 2026 follow-up: art. 23 of the Wage Protection Act (wage-protection-act-1965) was read: work-rules fines are a permitted deduction and fall under its own cap of one fifth of the cash wage per payment, after the deductions under tax law, social-security law and private or collective agreements on supplementary social-security benefits. The two caps stand side by side (per day on the daily wage in art. 18; per payment on the cash wage after those deductions in art. 23). 'Dagloon' (daily wage) is still not defined in arts. 18 to 19bis, and how it is computed for hourly-paid PC 124 workers was not found in a saved text.","For Flie: no fine or wage-deduction feature exists; a payroll export must not compute fines automatically.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-02-15","evidenceIds":["e11","e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 23, Art. 18, Art. 19, Art. 19bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa

- inputSha256: `bf6ebbfc868f1157cb5f86a8e84eb9fdc3eb17e755663881c9c5c0a606b66e8d`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-0e12552061c601bb9ce167ed (context), wellbeing-at-work-code-2017/p-3d60d2d9bd035017904681f4 (cited), wellbeing-at-work-code-2017/p-326a95144945babc1fb4d3fa (cited), wellbeing-at-work-code-2017/p-0c107c1f71e1ccd68ad25317 (context), wellbeing-at-work-code-2017/p-d695d723f611a7a35a610896 (cited), wellbeing-at-work-code-2017/p-f3a0737f90dc168cbe7e7a5f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa","kind":"obligation","title":"Workers hired for a safety function, heightened-vigilance function or specific-risk activity, or moved to one in which they were not previously employed, need a prior health assessment, decided before they actually start (possibly as the last recruitment step before the contract), and a periodic assessment after 12 months (Code arts. I.4-25 and I.4-26)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"De werkgever onderwerpt de volgende werknemers aan een voorafgaande gezondheidsbeoordeling :"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"de werknemers die in dienst worden genomen om te worden tewerkgesteld in een veiligheidsfunctie, een functie met verhoogde waakzaamheid of een activiteit met welbepaald risico;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"waarin zij voorheen niet waren tewerkgesteld"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"De bepaling van het eerste lid, 2"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-326a95144945babc1fb4d3fa","quote":"vooraleer de werknemer effectief tewerkgesteld wordt in de desbetreffende functie of aan de desbetreffende activiteit;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-326a95144945babc1fb4d3fa","quote":"voor zover deze gezondheidsbeoordeling de laatste stap is in de procedure van werving en selectie"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"worden in elk geval na 12 maanden aan een periodieke gezondheidsbeoordeling onderworpen"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"<KB 2019-05-14/07, art. 8, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"is niet van toepassing indien de wijziging van functie het gevolg is van de toepassing van de bepalingen van hoofdstuk VI van deze titel."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"Vervolgens geldt de vastgelegde frequentie in functie van het risico zoals bedoeld in bijlage I.4-5."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d695d723f611a7a35a610896","quote":"mag de in artikel I.4-25 bedoelde kandidaten en werknemers vrijstellen van alle of een deel van de handelingen die deel uitmaken van de voorafgaande gezondheidsbeoordeling indien zij deze onlangs hebben ondergaan, mits :"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d695d723f611a7a35a610896","quote":"hij in kennis wordt gesteld van het resultaat van deze handelingen;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d695d723f611a7a35a610896","quote":"de tijdspanne die verstreken is sinds de uitvoering van die handelingen niet groter is dan het tijdsverloop tussen de periodieke gezondheidsbeoordelingen die worden voorzien voor de werknemers die een gelijkaardige werkpost bezetten of een gelijkaardige activiteit met welbepaald risico uitoefenen en onderworpen zijn aan het gezondheidstoezicht."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"<KB 2019-05-14/07, art. 8, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-326a95144945babc1fb4d3fa","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d695d723f611a7a35a610896","quote":"<KB 2019-05-14/07, art. 9, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"de werknemers die in dienst zijn en aan wie een andere functie wordt toegewezen in de onderneming of inrichting, waardoor zij worden tewerkgesteld in een veiligheidsfunctie, een functie met verhoogde waakzaamheid of een activiteit met welbepaald risico, waarin zij voorheen niet waren tewerkgesteld of waardoor zij voor het eerst in dergelijke functie of aan dergelijke activiteit worden tewerkgesteld."}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Subject to a prior health assessment the workers hired to work in a safety function, a heightened-vigilance function or an activity with a specific risk, and workers already employed who are assigned another function in the undertaking by which they work in such a function or activity in which they were not previously employed, or by which they work in such a function or activity for the first time. A worker who moves from one such function or activity to another in which that worker was not previously employed is therefore included.","evidenceIds":["e2","e3","e17"]},"exceptions":[{"text":"The internal-transfer rule does not apply where the change of function results from the chapter VI rules on the physician's decisions.","evidenceIds":["e4","e9"]},{"text":"The occupational physician may exempt the candidates and workers of art. I.4-25 from all or part of the acts of the prior assessment that they recently underwent, provided he is informed of their results and the time since they were performed does not exceed the interval between periodic assessments for workers in a similar post or similar specific-risk activity (art. I.4-28). The exemption is the physician's decision; Flie should record the outcome, not infer an exemption.","evidenceIds":["e11","e12","e13"]}],"timing":[{"text":"The physician decides and informs worker and employer before the worker actually starts in the function (or before the change of function takes effect); the assessment may precede the contract when it is the last step of recruitment and the contract is concluded subject to the decision.","evidenceIds":["e5","e6"]},{"text":"Workers who had a prior assessment get a periodic assessment after 12 months in any case, then at the frequency of annex I.4-5; § 2 from the royal decree of 14 May 2019, in force 21 June 2019.","evidenceIds":["e7","e8","e10"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Which functions are safety or vigilance functions or specific-risk activities follows the employer's risk analysis and Code definitions not read here. The content of the assessment (art. I.4-27) is medical and was not proposed. Flie could hold the due date and the physician's outcome, not medical data.","LR5 improvement 2026-12-10: the art. I.4-28 exemption by the occupational physician (recent prior-assessment acts, results known, within the periodic interval for similar posts) was added as an exception with evidence e11-e13.","Research proposition read against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e14","e15","e16"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.4-25, Art. I.4-26, Art. I.4-28. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e97c56f9-e876-40c1-8b41-72296f86874f

- inputSha256: `bf89775ffa67a4876f71c680bd49dffa1d3e1326e17fcde2fd59fc447dd3de0a`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-5-1978/p-c847b606b0b0e2a774767360 (context), social-documents-royal-decree-5-1978/p-4895e13181969609dff5a391 (cited), social-documents-royal-decree-5-1978/p-99dc3c419a78aaf744b81134 (cited), social-documents-royal-decree-5-1978/p-1701321579b8bfee4dbd8c17 (cited), social-documents-royal-decree-5-1978/p-b766be45c2b4e56bcf23d7ee (context), social-documents-royal-decree-5-1978/p-ec874f21bc42eb6baa4901f7 (context), social-documents-royal-decree-5-1978/p-e13a2ba62fd61918ac4d298c (cited), social-documents-royal-decree-5-1978/p-069be02c28ce966915df1223 (context), association-work-act-2020-12-24/p-0bd272afcd481055e8b3e118 (context), association-work-act-2020-12-24/p-082d03eff04406c129fa0396 (cited), association-work-act-2020-12-24/p-b104184fe21b7ce18a03fd18 (context), association-work-act-2020-12-24/p-04461c2a0417b40358d67f38 (context), association-work-act-2020-12-24/p-a31665523c48217474816975 (cited), association-work-act-2020-12-24/p-bc0b67bdb5da275e4128b71d (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e97c56f9-e876-40c1-8b41-72296f86874f","kind":"definition","title":"Royal decree No. 5 of 23 October 1978, articles 1 to 3: scope of the social documents rules","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"Dit besluit is van toepassing op de werkgevers en op de werknemers"},{"id":"e2","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"a) de personen die, anders dan krachtens een arbeidsovereenkomst arbeid verrichten onder het gezag van een ander persoon"},{"id":"e3","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"b) de personen die geen arbeid verrichten onder het gezag van een ander persoon maar die geheel of gedeeltelijk onderworpen zijn aan de sociale zekerheidswetgeving van de werknemers;"},{"id":"e4","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"c) de leerlingen."},{"id":"e5","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"werkgevers: de personen die de onder 1"},{"id":"e6","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018"},{"id":"e7","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-1701321579b8bfee4dbd8c17","quote":"Dit besluit is niet van toepassing op de aan een statuut onderworpen werknemers die zijn tewerkgesteld door het Rijk, de provincies, de agglomeraties, de federaties van gemeenten en de gemeenten."},{"id":"e8","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-1701321579b8bfee4dbd8c17","quote":"De Koning kan, na advies van de Nationale Arbeidsraad, hetzij eenvoudigweg, hetzij met inachtneming van bepaalde regels, sommige categorie"},{"id":"e9","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-99dc3c419a78aaf744b81134","quote":"De personen die de hoedanigheid van werkgever in de zin van artikel 1 hebben gehad, blijven onderworpen aan de hen betreffende bepalingen van dit besluit."},{"id":"e10","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"behoudens de personen die worden tewerkgesteld in toepassing van artikel 17"},{"id":"e11","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1"},{"id":"e12","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"(1)<W 2018-07-18/03, art. 35, 018; Inwerkingtreding : 20-02-2018>"},{"id":"e13","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"(3)<W 2022-03-17/11, art. 10, 022; Inwerkingtreding : 01-01-2022>"},{"id":"e14","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"alsmede op de personen bepaald door de Koning in uitvoering van artikel 4,"},{"id":"e15","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"of die met werkgevers worden gelijkgesteld in de gevallen en onder de voorwaarden bepaald bij de sociale zekerheidswetgeving."},{"id":"e16","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4895e13181969609dff5a391","quote":"<W 2022-03-17/11, art. 10, 022; Inwerkingtreding : 01-01-2022>"},{"id":"e17","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-e13a2ba62fd61918ac4d298c","quote":"Inwerkingtreding : 1 januari 1981"},{"id":"e18","sourceId":"association-work-act-2020-12-24","passageId":"p-082d03eff04406c129fa0396","quote":"ingevoegd bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof"},{"id":"e19","sourceId":"association-work-act-2020-12-24","passageId":"p-a31665523c48217474816975","quote":"In artikel 1, tweede lid, van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten wordt de bepaling onder 1°, a), aangevuld met de woorden"},{"id":"e20","sourceId":"association-work-act-2020-12-24","passageId":"p-a31665523c48217474816975","quote":"behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet."},{"id":"e21","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."}],"actor":{"text":"Employers and workers.","evidenceIds":["e1"]},"action":{"text":"The decree applies to employers and workers and to the persons designated by the King under article 4, § 2. Assimilated to workers are persons working under another's authority other than under an employment contract, persons not working under another's authority but wholly or partly subject to workers' social-security legislation, and apprentices; assimilated to employers are the persons who employ them or who are assimilated to employers under social-security legislation.","evidenceIds":["e1","e14","e2","e3","e4","e5","e15"]},"conditions":[{"text":"Persons who were employers remain subject to the provisions concerning them.","evidenceIds":["e9"]}],"exceptions":[{"text":"Not assimilated to workers under item a): persons employed under article 17, § 1, of the royal decree of 28 November 1969 in compliance with all conditions of that article (footnote: Act of 17 March 2022, in force 1 January 2022; the item numbers of article 17 are in the passage).","evidenceIds":["e10","e13"]},{"text":"Exclusions that must not be relied on for current periods: (1) the consolidated text still prints an exclusion for persons performing services within chapters 1 and 2 of title 2 of the Act of 18 July 2018 where the conditions of its article 26 are met, and for persons providing services for the allowance under article 90, first paragraph, 1°bis of the Income Tax Code 1992 (footnote: Act of 18 July 2018, in force 20 February 2018), but the Constitutional Court annulled provisions of that Act by judgment 53/2020 (its extent and effect in time are in the limitations); (2) the exclusion for association work that article 51 of the Act of 24 December 2020 added from 1 January 2021 (conditions of its article 42) ended when that Act ceased to be in force on 31 December 2021.","evidenceIds":["e6","e11","e12","e18","e19","e20","e21"]},{"text":"Statutory staff of the State, provinces, agglomerations, federations of municipalities and municipalities are excluded; the King may exempt further categories after advice of the National Labour Council.","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-b0c18e728742a4cc86f09533901e19bb (p-1701321579b8bfee4dbd8c17, p-4895e13181969609dff5a391). Context passages outside the package: p-99dc3c419a78aaf744b81134.","Judgment 53/2020 of the Constitutional Court of 23 April 2020 is not archived. As read on the Court's website on 24 December 2026, it annuls the Act of 18 July 2018 as a whole, so also its article 35, which inserted the first exclusion, and keeps the effects of the annulled provisions for activities performed up to and including 31 December 2020. The archived Act of 24 December 2020 confirms only that provisions inserted by the 2018 Act were annulled by that judgment; Justel's text of article 1 does not mark the annulment. Footnote (2) of article 1 (Act of 24 December 2020, article 51, in force 1 January 2021) has no marker in the extracted text because the words it added are no longer printed. The royal decree of 28 November 1969 named in the exclusion was not read for this record.","Flie relevance: a construction company employing workers is within scope; former employers remain subject, which matters for retention after a company stops using Flie.","9 December 2026, archived texts: Justel's page of royal decree No. 5 as retrieved on 9 December 2026 (social-documents-royal-decree-5-1978-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 11 July 2022; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of royal decree No. 5 of 23 October 1978 on keeping social documents (Gazette 2 December 1978, text update to 11 July 2022); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 3, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ffd0e074-058b-4a32-af04-7b59c8050628

- inputSha256: `a5415315c1b968aa91ad6fffc6331b223d85a79f0ad8efac384dd832ed722be9`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-a063ae74e768efe03f789929 (context), work-rules-act-1965/p-10d5d216c57db84506d3ed7b (cited), work-rules-act-1965/p-b02893c9d9d5bcbbfb842842 (cited), work-rules-act-1965/p-68d67576153180eaabb523d6 (context), work-rules-act-1965/p-48a6757a7bf9ea857c74271e (context), work-rules-act-1965/p-53e118b1a4f71c40a5cc9329 (cited), work-rules-act-1965/p-6570aad551552c3a6f6946f0 (context), labour-act-2026-05-18/p-14ab15153e444c56e1c751bc (context), labour-act-2026-05-18/p-d7136951964ac595320683ee (cited), labour-act-2026-05-18/p-1b288f306174d95be2235327 (context), work-rules-act-1965/p-b849f16b65bd55ee87954a50 (context), work-rules-act-1965/p-7d86ce5d023ec0adfa04ea80 (cited), work-rules-act-1965/p-b02ac756b6b83d0db22bbfa4 (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ffd0e074-058b-4a32-af04-7b59c8050628","kind":"exception","title":"Work Rules Act arts. 6/1 § 3, 12bis, 12ter and 12ter/1: collective agreements on night work, flexible hours, flexitime or longer reference periods amend the work rules from their deposit","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-10d5d216c57db84506d3ed7b","quote":"In afwijking van de artikelen 11 en 12, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 46"},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-10d5d216c57db84506d3ed7b","quote":"in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"waarbij een regeling van flexibele uurroosters wordt ingevoerd in de zin van artikel 20bis van de arbeidswet van 16 maart 1971"},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"voor zover deze collectieve arbeidsovereenkomst alle bij artikel 6, 1"},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"mag, in afwijking van de artikelen 11 en 12, de werkgever het arbeidsreglement aanpassen"},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"een procedure tot wijziging van het arbeidsreglement voorzien die afwijkt van de artikelen 11 en 12"},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"die de referteperiodes verlengen bedoeld bij de artikelen 26bis van de arbeidswet van 16 maart 1971 en 11bis van de wet van 3 juli 1978"},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"voor zover deze invoeging nodig is ter naleving van het bepaalde in artikel 6.]1"},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen"},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"gesloten op het niveau van de onderneming krachtens artikel 20ter van de arbeidswet van 16 maart 1971"},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"op voorwaarde dat alle vermeldingen bepaald bij"},{"id":"e12","sourceId":"labour-act-2026-05-18","passageId":"p-d7136951964ac595320683ee","quote":"wordt het eerste lid vervangen als volgt:"},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"In geval van toepassing van de bij artikel 20bis van de arbeidswet van 16 maart 1971 bedoelde afwijking, moet het daarenboven melding maken van"},{"id":"e14","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e15","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"en dit ten vroegste vanaf het ogenblik van neerlegging"},{"id":"e16","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"Indien de collectieve arbeidsovereenkomst gesloten is in een paritair orgaan en niet voldoet aan de bij § 1 bepaalde voorwaarden, maar duidelijk de arbeidsduur, de berekening ervan en het verschil tussen de alternatieve uurroosters en de gewone uurroosters bepaalt"},{"id":"e17","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"voorwaarden vastgelegd in § 1]1 niet is voldaan, mag de collectieve arbeidsovereenkomst, gesloten in een paritair orgaan en waarbij een regeling van flexibele uurroosters wordt ingevoerd zoals bepaald in artikel 20bis van de arbeidswet van 16 maart 1971, een procedure tot wijziging van het arbeidsreglement voorzien die afwijkt van de artikelen 11 en 12 van deze wet om het in overeenstemming te brengen met het bepaalde in artikel 6, 1°, vierde lid van deze wet."}],"actor":{"text":"Employers bound by the relevant collective agreements.","evidenceIds":["e1","e3"]},"action":{"text":"The work rules are amended without the art. 11 or 12 procedure: provisions of a CAO introducing night-work arrangements under national CAO no. 46, flexible hours under art. 20bis Labour Act, flexitime under art. 20ter, or longer reference periods under art. 26bis Labour Act / art. 11bis Employment Contracts Act are inserted into the work rules from the CAO's deposit at the registry.","evidenceIds":["e1","e2","e3","e7","e9"]},"conditions":[{"text":"For art. 20bis flexible hours the CAO must contain all entries required by art. 6, 1°, fourth paragraph; for art. 20ter flexitime (art. 6/1 § 3) the CAO must be concluded at company level and contain all the entries of art. 6/1 § 1; for longer reference periods, only as far as insertion is needed to comply with art. 6.","evidenceIds":["e4","e10","e11","e8"]},{"text":"The 'fourth paragraph' of art. 6, § 1, 1° that art. 12ter refers to is, in the consolidated text, the paragraph with the entries for the art. 20bis derogation (average weekly working time, reference period, alternative schedules): it follows the paragraphs on the hours or framework, on shifts and on variable part-time schedules. The Act of 18 May 2026, art. 2, replaced only the first paragraph of 1° from 1 June 2026, so the reference still points to those entries.","evidenceIds":["e12","e13","e14"]}],"exceptions":[{"text":"If a joint-committee CAO on flexible hours lacks those entries but clearly sets working time, its calculation and the difference between alternative and normal schedules, the employer may adapt the work rules itself to art. 6, 1°, fourth paragraph, at the earliest from the CAO's deposit (art. 12ter, § 3).","evidenceIds":["e5","e16","e15"]},{"text":"Separately, whenever the conditions of art. 12ter, § 1 are not met, a joint-committee CAO introducing flexible hours under art. 20bis of the Labour Act may lay down its own procedure, departing from arts. 11 and 12, for amending the work rules to bring them into line with art. 6, 1°, fourth paragraph (art. 12ter, § 4); that paragraph does not require the CAO to set clearly the working time, its calculation and the difference between the schedules.","evidenceIds":["e6","e17"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-10d5d216c57db84506d3ed7b, p-53e118b1a4f71c40a5cc9329, p-b02893c9d9d5bcbbfb842842.","Whether a PC 124 sectoral CAO (for example the 10-hour-day regime) falls under art. 12ter was not checked; see lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12 and lk-7bc9df00-84f8-451b-ac49-becd3d3b838f for that regime's own adhesion procedure.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","LR5 improvement 2026-12-11: art. 12ter, § 3 now says 'at the earliest from the deposit'. The Labour Act holds parallel derogations from Work Rules Act arts. 11 and 12 that are not covered here: art. 20bis/1, § 4 (four-day-week CAO inserted from its registration; inserted by the Act of 3 October 2022, in force 20 November 2022; p-66070b577cdd04f21eae9bf8), art. 36, third paragraph (CAO on work between 20h and 6h for e-commerce logistics, inserted from its deposit; p-68390c1a6cd21b2ae1e8f0d2) and art. 38, §§ 1 and 2 (night-work CAOs, inserted from their deposit; p-a6d7aa774c8c5d647972f888), arts. 36 and 38 as replaced by the Act of 18 May 2026 (W 2026-05-18/10, arts. 14 and 16, in force 1 June 2026).","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wage-protection-act-1965 p-2ec43794bc4c2929648b4bcb (context by lk-1d464a31-d961-4a1a-bb96-94b8707180e4, lk-30491791-cb74-4e13-a1c7-a16fa35a6506)

```text
Art. 18. (.....) Het is de werkgever verboden aan de geheel of gedeeltelijk met fooien of bedieningsgeld betaalde werknemer, bij zijn indiensttreding, tijdens zijn dienstbetrekking of bij het beëindigen ervan, onder enige benaming van kosten of anderzins, en voor welk doel ook, stortingen op de te zijnen behoeve overhandigde fooien of bedieningsgeld op te leggen of hierop andere dan wettelijke toegelaten inhoudingen te doen, of de dienstbetrekking of de voortzetting ervan afhankelijk te stellen van enigerlei storting. <KB 1-3-1971, art. 16, 4° en 5°.>
§ 2. (.....) <KB 1-3-1971, art. 16, 5°.>
HOOFDSTUK III. _ Meting van de arbeid.
```

### wage-protection-act-1965 p-2463e37a1f35e143bfa7c2ef (cited by lk-1d464a31-d961-4a1a-bb96-94b8707180e4)

```text
Art. 19. <W 16-6-1970/27, art. 32, § 7, 1°> Wanneer bij het meten van de arbeid der werknemers voor de bepaling van hun loon gebruik wordt gemaakt van lengte-, vlakte-, inhouds- of volume-eenheden, is het verboden andere eenheden te bezigen dan die welke zijn vastgesteld bij of krachtens de wet betreffende de meeteenheden, de meetstandaarden en de meetwerktuigen.
Overeenkomstig de bepalingen van die wet en de bepalingen die ter uitvoering ervan zijn vastgesteld, worden de gebezigde meetwerktuigen geijkt en voorzien van merken of tekens, of zijn zij vergezeld van getuigschriften ten bewijze van die ijking.
```

### wage-protection-act-1965 p-18ec40f5ac68970a4e5c5856 (cited by lk-1d464a31-d961-4a1a-bb96-94b8707180e4)

```text
Art. 20. <W 16-6-1970/27, art. 32, § 7, 2°> Met het oog op de bepaling van het loon der werknemers kan de Koning, na advies van de Nationale Arbeidsraad:
a) voor bepaalde bedrijfstakken het gebruik verbieden van meeteenheden die niet behoren tot het wettelijk stelsel van de meeteenheden;
b) de ijking voor andere dan de in artikel 19 vermelde meetwerktuigen, alsook het aanbrengen van merken of tekens of het afgeven van getuigschriften ten bewijze van die ijking voorschrijven;
c) voor bepaalde bedrijfstakken het gebruik van bijzondere meetwerktuigen opleggen.
De wijze van ijking van de werktuigen, bedoeld in het eerste lid, b en c, alsook de eisen waaraan zij moeten voldoen, worden door de Koning vastgesteld.
```

### wage-protection-act-1965 p-e5064abaf3bc68fe3275e1cd (context by lk-1d464a31-d961-4a1a-bb96-94b8707180e4)

```text
Art. 21. <W 16-6-1970, art. 32, § 7, 3°> De in de artikelen 19 en 20 bedoelde verrichtingen worden gedaan door hen die belast zijn met de uitvoering van de wet betreffende de meeteenheden, de meetstandaarden en de meetwerktuigen.
```

### wage-protection-act-1965 p-60af25f9313e0b864898ba9a (cited by lk-1d464a31-d961-4a1a-bb96-94b8707180e4, lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d)

```text
Art. 22. Niettegenstaande elke strijdige overeenkomst heeft de werknemer altijd het recht toezicht uit te oefenen op het meten, het wegen of elke andere verrichting dienend om de hoeveelheid of de hoedanigheid van de verrichte arbeid vast te stellen en alzo het bedrag van het loon te bepalen.
HOOFDSTUK IV. - Inhoudingen op het loon.
```

### wage-protection-act-1965 p-3f69170cd77c1eb8dee69627 (cited by lk-1d464a31-d961-4a1a-bb96-94b8707180e4, lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d)

```text
Art. 23.Op het loon van de werknemer mogen alleen in mindering worden gebracht:
1° de inhoudingen krachtens de belastingwetgeving, de wetgeving op de sociale zekerheid en krachtens particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid;
2° de krachtens het werkplaatsreglement opgelegde geldboeten;
(3° de vergoedingen en schadeloosstellingen, verschuldigd ter uitvoering van artikel 18 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, en van artikel 24 van de wet van 1 april 1936 op de arbeidsovereenkomst wegens dienst op binnenschepen en van artikel 5 van de wet van 10 februari 2003 betreffende de aansprakelijkheid van en voor personeelsleden in dienst van openbare rechtspersonen.) <W 2003-02-10/34, art. 7, 012; Inwerkingtreding : 09-03-2003>
4° de voorschotten in geld verstrekt door de werkgever;
5° de gestelde borg voor het nakomen der verplichtingen van de werknemer;
[1 6° het loon dat teveel werd betaald aan de werknemer tewerkgesteld met een glijdend uurrooster als bedoeld in artikel 20ter van de arbeidswet van 16 maart 1971, die de uren die hij minder heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur, niet tijdig heeft ingehaald op het einde van de referteperiode of wanneer de arbeidsovereenkomst een einde neemt.]1
[2 Op voorstel van het bevoegde paritair comité kan de Koning toelaten dat een bijdrage van de werknemer voor het verschaffen van de soorten voordelen zoals limitatief opgesomd bij artikel 6 wordt ingehouden op het loon. In dat geval en overeenkomstig het voorstel van het bevoegde paritair comité, bepaalt Hij de wijze waarop de waarde van het betrokken voordeel en van de bijdrage wordt geraamd.
Worden van de toepassing van het voorgaande lid uitgesloten, de seizoenarbeiders die onderdaan zijn van een derde land, in de zin van artikel 3, b), van de richtlijn 2014/36/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de voorwaarden voor toegang en verblijf van onderdanen van derde landen met het oog op tewerkstelling als seizoenarbeider, en die huur betalen voor huisvesting door of via de werkgever geregeld in de zin van artikel 20, lid 2, a), van diezelfde richtlijn.]2
Het totaal van de inhoudingen [3 bedoeld in de vorige leden]3 mag niet meer bedragen dan één vijfde van het bij elke uitbetaling verschuldigde loon in specie na aftrek van de inhoudingen op grond van de belastingwetgeving, van de wetgeving op de sociale zekerheid en van particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid.
Deze beperking is echter niet van toepassing wanneer de werknemer bedrog heeft gepleegd of vóór de afrekening van de in het eerste lid, 3°, bedoelde vergoedingen en schadeloosstellingen vrijwillig zijn dienstbetrekking heeft beëindigd.
----------
(1)<W 2017-03-05/03, art. 73, 028; Inwerkingtreding : 01-02-2017>
(2)<W 2018-01-15/02, art. 6, 029; Inwerkingtreding : 15-02-2018>
(3)<W 2018-01-15/02, art. 7, 029; Inwerkingtreding : 15-02-2018>
HOOFDSTUK V. - (.....) <W 10-10-1967, art. 2, art. 35, 31°>.
```

### welfare-act-1996 p-9980687cec1f2040c117d7ca (context by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 48. De bepalingen van dit hoofdstuk zijn niet toepasselijk op de inrichtingen en instellingen waarvan het personeel onderworpen is aan wettelijke of reglementaire bepalingen die hun syndicaal statuut vaststellen en die in maatregelen betreffende overleg inzake veiligheid, gezondheid en verfraaiing van de werkplaatsen voorzien.
Afdeling 2. - Oprichting.
```

### welfare-act-1996 p-4ebbb5d030129a22cc5405a5 (cited by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 49.Comités worden ingesteld in al de ondernemingen die gewoonlijk gemiddeld ten minste 50 werknemers tewerkstellen. In de mijnen, graverijen en ondergrondse groeven worden deze Comités ingesteld, zodra zij gewoonlijk gemiddeld 20 werknemers tewerkstellen.
Onverminderd de bepalingen van artikel 69 [1 en van artikel 76bis]1, dient voor de toepassing van deze afdeling te worden verstaan onder :
1° onderneming : de technische bedrijfseenheid, bepaald (in het kader van deze wet) op grond van de economische en sociale criteria; in geval van twijfel primeren de sociale criteria; <W 2003-05-03/37, art. 6, 009; Inwerkingtreding : 01-06-2003>
(2° werknemers : de personen die tewerkgesteld zijn krachtens een arbeidsovereenkomst of leerovereenkomst; de Koning kan, in de gevallen die Hij bepaalt, bepaalde categorieën van personen die, zonder verbonden te zijn door een arbeids- of een leerovereenkomst, arbeidsprestaties leveren onder het gezag van een andere persoon, gelijkstellen met werknemers; de onderzoekers aangeworven door het Nationaal Fonds voor Wetenschappelijk Onderzoek alsmede door de Fondsen geassocieerd met het Nationaal Fonds voor Wetenschappelijk Onderzoek, worden beschouwd als werknemers van de instelling waar zij hun onderzoeksopdracht uitoefenen.) <W 2003-05-03/37, art. 6, 009; Inwerkingtreding : 01-06-2003>
De Koning schrijft een procedure voor die moet worden gevolgd om het begrip technische bedrijfseenheid paritair te bepalen.
(Om het aantal werknemers, bedoeld in deze afdeling, vast te stellen, kan de Koning bepaalde categorieën van werknemers die tijdelijk werknemers van de onderneming vervangen, uitsluiten.) <W 1999-03-05/32, art. 15, 2°, 004; Inwerkingtreding : 28-03-1999>
----------
(1)<W 2013-05-27/15, art. 52, 024; Inwerkingtreding : 01-08-2013>
```

### welfare-act-1996 p-a9b5ab0a6dfc922d600c3bd7 (cited by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 50. § 1. De onderneming is er ook toe verplicht een Comité op te richten wanneer ze als juridische entiteit ten minste 50 werknemers tewerkstelt, welke ook het aantal werknemers is tewerkgesteld in ieder van de zetels.
Voor de toepassing van het eerste lid worden in de mijnen, graverijen en ondergrondse groeven ten minste 20 werknemers in aanmerking genomen.
§ 2. De Koning kan alle maatregelen treffen om voor alle werknemers van de betrokken technische bedrijfseenheden de deelneming aan de verkiezingen en de werking van de Comités te waarborgen.
§ 3. (Meerdere juridische entiteiten worden vermoed, tot het tegendeel wordt bewezen, een technische bedrijfseenheid te vormen, indien het bewijs kan worden geleverd :
(1) dat ofwel deze juridische entiteiten deel uitmaken van eenzelfde economische groep of beheerd worden door eenzelfde persoon of door personen die onderling een economische band hebben,
ofwel dat deze juridische entiteiten éénzelfde activiteit hebben of activiteiten die op elkaar afgestemd zijn;
(2) en dat er elementen bestaan die wijzen op een sociale samenhang tussen deze juridische entiteiten, zoals met name een gemeenschap van mensen verzameld in dezelfde gebouwen of in nabije gebouwen, een gemeenschappelijk personeelsbeheer, een gemeenschappelijk personeelsbeleid, een arbeidsreglement of collectieve arbeidsovereenkomsten die gemeenschappelijk zijn of die gelijkaardige bepalingen bevatten.
Wanneer het bewijs wordt geleverd van één van de voorwaarden bedoeld in (1) en het bewijs van bepaalde elementen bedoeld in (2), zullen de betrokken juridische entiteiten beschouwd worden als vormend een enkele technische bedrijfseenheid behalve indien de werkgever(s) het bewijs levert(en) dat het personeelsbeheer en -beleid geen sociale criteria aan het licht brengen, kenmerkend voor het bestaan van een technische bedrijfseenheid in de zin van artikel 49.) <W 1999-03-05/32, art. 16, 004; Inwerkingtreding : 28-03-1999>
(Dat vermoeden mag geen weerslag hebben op de continuïteit, de werking en de bevoegdheidssfeer van de nu bestaande organen en mag enkel worden ingeroepen door de werknemers en de organisaties die hen vertegenwoordigen in de zin van artikel 3, § 2, eerste lid.) <W 2003-05-03/37, art. 7, 009; Inwerkingtreding : 01-06-2003>
```

### welfare-act-1996 p-38800c82a51751affcca50c9 (context by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 51. De Koning kan, bij een in Ministerraad overlegd besluit, de verplichting om een Comité op te richten uitbreiden tot de werkgevers die gewoonlijk gemiddeld minder dan 50 werknemers tewerkstellen. Hij bepaalt de bevoegdheid van voornoemde Comités en regelt er de werkingsmodaliteiten van.
```

### welfare-act-1996 p-d69d4f9dff0449e2d535919f (context by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 51bis.[1 De berekening van het gemiddeld aantal gewoonlijk tewerkgestelde werknemers, bedoeld in de artikelen 49, 50 en 51, wordt uitgevoerd op basis van een door de Koning vastgestelde referentieperiode; in geval van overgang van onderneming krachtens overeenkomst, in de zin van afdeling 6 van dit hoofdstuk of in geval van overdracht onder gerechtelijk gezag, in de zin van afdeling 7 van dit hoofdstuk, tijdens deze referentieperiode, wordt er enkel rekening gehouden met het deel van de referentieperiode na de overgang krachtens overeenkomst of na de overdracht onder gerechtelijk gezag.]1
----------
(1)<W 2013-05-27/15, art. 53, 024; Inwerkingtreding : 01-08-2013>
```

### welfare-act-1996 p-b5b30a3430e48f925edb56d3 (cited by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 52. Wanneer in de onderneming geen Comité is opgericht, is de vakbondsafvaardiging ermee belast de opdrachten van de Comités uit te oefenen.
In dat geval genieten de leden van de vakbondsafvaardiging, onverminderd de bepalingen van de collectieve arbeidsovereenkomsten die voor hen gelden, dezelfde bescherming als de personeelsafgevaardigden in de Comités, zoals die wordt bepaald in de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden. Deze bescherming vangt aan op de datum van het begin van hun opdracht en eindigt op de datum waarop de bij de volgende verkiezingen verkozen kandidaten worden aangesteld als lid van het Comité.
(Het eerste lid is niet van toepassing op hoofdstuk VIII, afdeling 4, onderafdeling 2, van deze wet.) <L 2008-04-23/31, art. 2, 018; Inwerkingtreding : 16-05-2008>
```

### welfare-act-1996 p-caf16be21a8675f3b111cbbd (context by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 53. In de ondernemingen waar noch een Comité, noch een vakbondsafvaardiging bestaat, nemen de werknemers zelf rechtstreeks deel aan de behandeling van vraagstukken die betrekking hebben op het welzijn van de werknemers bij de uitvoering van hun werk.
De Koning bepaalt, bij een in Ministerraad overlegd besluit, op welke wijze deze deelneming gebeurt.
```

### welfare-act-1996 p-e2ae8ef631628a7b1a0b7977 (context by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 57.<W 1999-03-05/32, art. 18, 004; Inwerkingtreding : 28-03-1999> De preventieadviseur [1 of de vertrouwenspersoon]1 die deel uitmaakt van het personeel van de onderneming waar hij zijn functie uitoefent kan noch werkgevers-, noch personeelsafgevaardigde zijn.
----------
(1)<W 2015-06-02/09, art. 31, 031; Inwerkingtreding : 22-06-2015>
```

### welfare-act-1996 p-a347347c8f07235fd9b73c56 (cited by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 58. (Deze organisaties zijn gerechtigd om een volmacht te geven voor de neerlegging van deze kandidatenlijsten. Ze mogen slechts een volmacht geven voor één enkele kandidatenlijst per werknemerscategorie waaraan éen of meerdere mandaten werden toegekend.) (Deze organisaties zijn gerechtigd om een volmacht te geven voor de neerlegging van deze kandidatenlijsten. Ze mogen slechts een volmacht geven voor één enkele kandidatenlijst per werknemerscategorie waaraan éen of meerdere mandaten werden toegekend.) <W 2003-05-03/37, art. 9, 009; Inwerkingtreding : 01-06-2003>
De Koning bepaalt de voorwaarden van kiesrecht, alsmede de verkiezingsprocedure.
De verkiezingen voor de Comités worden om de vier jaar gehouden.
De Koning stelt de periode vast waarin die verkiezingen zullen plaats hebben, alsmede de verplichtingen van de werkgevers op dit vlak.
Wanneer een onderneming tussen twee van deze periodes het gemiddelde aantal tewerkgestelde werknemers bereikt, zoals bepaald bij artikel 49 of krachtens artikel 51, moeten de verkiezingen slechts worden gehouden in de loop van de eerstvolgende periode vastgesteld door de Koning en voor zover de onderneming op dat ogenblik nog steeds gemiddeld het vereiste aantal werknemers tewerkstelt.
```

### welfare-act-1996 p-34dec4539801f05026207b0c (context by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Art. 59.§ 1. Om als personeelsafgevaardigde bij de Comités verkiesbaar te zijn, moeten de werknemers op de datum van de verkiezingen aan de volgende voorwaarden voldoen :
1° ten minste 18 jaar oud zijn. De afgevaardigden van de jonge werknemers moeten evenwel ten minste 16 jaar oud zijn en mogen de leeftijd van 25 jaar niet hebben bereikt;
(2° geen deel uitmaken van het leidinggevend personeel, noch de hoedanigheid hebben van preventieadviseur van de interne dienst voor preventie en bescherming op het werk [1 of vertrouwenspersoon]1. De Koning bepaalt wat onder leidinggevend personeel moet worden verstaan;) <W 2003-05-03/37, art. 10, 009; Inwerkingtreding : 01-06-2003>
3° ofwel minstens zes maanden ononderbroken tewerkgesteld zijn in de juridische entiteit waar de onderneming toe behoort of in de technische bedrijfseenheid, gevormd door verschillende juridische entiteiten in de zin van artikel 50;
ofwel tewerkgesteld geweest zijn in een juridische entiteit waartoe de onderneming behoort of in de technische bedrijfseenheid, gevormd door verschillende juridische entiteiten in de zin van artikel 50 in het jaar dat voorafgaat aan dit waarin de verkiezingen plaatsvinden, gedurende in totaal minstens negen maanden tijdens verscheidene periodes; voor de berekening van deze periode van negen maanden, wordt rekening gehouden met alle periodes gedurende welke de werknemer tewerkgesteld is geweest, hetzij krachtens een arbeids- of een leerovereenkomst, hetzij onder gelijkaardige voorwaarden als bedoeld in artikel 49, vierde lid.;
4° de leeftijd van vijfenzestig jaar niet hebben bereikt.
(Voor de berekening van de anciënniteit bedoeld in het eerste lid, 3°, wordt er rekening gehouden met de periodes gedurende welke de onderzoeker van het Nationaal Fonds voor Wetenschappelijk Onderzoek of van de Fondsen geassocieerd met het Nationaal Fonds voor Wetenschappelijk Onderzoek, zijn onderzoeksopdracht heeft uitgeoefend in de instelling, alsmede met de periodes gedurende welke een werknemer voor een beroepsopleiding in de onderneming geplaatst is door de gemeenschapsinstellingen bevoegd voor de beroepsopleiding.) <W 2003-05-03/37, art. 10, 009; Inwerkingtreding : 01-06-2003>
De oorzaken van schorsing van de uitvoering van de overeenkomst hebben geen invloed op de anciënniteitsvoorwaarden.
§ 2. Het is verboden eenzelfde kandidatuur op meer dan één lijst voor te dragen.
§ 3. De werknemer die in strijd met de bepalingen van de wet van 19 maart 1991 werd ontslagen, mag als kandidaat worden voorgedragen.
§ 4. (opgeheven) <W 2006-12-27/32, art. 187, 014; Inwerkingtreding : 07-01-2007>
----------
(1)<W 2014-02-28/21, art. 32, 029; Inwerkingtreding : 01-09-2014>
```

### welfare-act-1996 p-95ec4dea753830ad44beb6ad (context by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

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
Dossiernummer : 1996080400
Naar boven
Naar boven
```

### welfare-act-1996 p-39fcd8bccb18fe1c8f5a7e0f (cited by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Titel
1996012650
4 AUGUSTUS 1996. - Wet betreffende het welzijn van de werknemers bij de uitvoering van hun werk. (NOTA 1 : art. 3; 31bis tot en met 31septies gewijzigd in de toekomst bij W 2012-12-27/12, art. 2 tot en met 10, 026; Inwerkingtreding : onbepaald . Artikelen 2 tot en met 10 ingetrokken door W 2013-12-08/07, art. 15; Inwerkingtreding : 20-12-2013)(NOTA : Raadpleging van vroegere versies vanaf 18-09-1996 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 18 september 1996
Nummer: 1996012650
bladzijde: 24309
Dossiernummer: 1996-08-04/00
Inwerkingtreding : 1 oktober 1996
Deze tekst heeft de volgende teksten gewijzigd:
1971063001 1952061001 1919091501
50 gearchiveerde versies
276 uitvoeringbesluiten
```

### welfare-act-1996 p-f78f250008fe7a10c8500c44 (context by lk-20cffc52-5887-45ff-84c7-ec9fce35f550)

```text
Inhoudstafel
```

### wage-protection-act-1965 p-f78b273552aebf88e0222b80 (cited by lk-30491791-cb74-4e13-a1c7-a16fa35a6506, lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 15ter. [1 § 1. Voor de toepassing van dit artikel moet worden begrepen onder :
1° werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer : de werkgevers in de zin van artikel 1, van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, en die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002;
2° bestuurders : werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België;
3° substantiële activiteiten : activiteiten verricht door een onderneming, andere dan uitsluitend intern beheer of administratieve activiteiten, in de zin van artikel 2, 3°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan.
§ 2. De werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer zijn vrijgesteld van het opstellen van de afrekening bedoeld in artikel 15.
§ 3. De werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer zijn ertoe gehouden na de detacheringsperiode, op uitdrukkelijk verzoek van de door de Koning aangewezen ambtenaren, en uiterlijk acht weken na de datum van het verzoek, een kopie te verstrekken van de documenten betreffende het loon, zoals bepaald bij de wetgeving van het land waar de werkgever gevestigd is en die gelijkwaardig zijn met de in artikel 15 bedoelde afrekening. Zowel het verzoek van de voormelde ambtenaren als de aan hen te verstrekken documenten moet gebeuren via de openbare interface die verbonden is met het informatiesysteem interne markt "IMI" in de zin van de Verordening (EU) nr. 1024/2012. De voormelde ambtenaren hebben toegang tot de meegedeelde gegevens via deze verbonden openbare interface. De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de verwerking wat betreft de eigen verwerking van de gegevens die gegenereerd worden door deze toegang.
Indien de werkgever die gevestigd is in een andere lidstaat van de Europese Unie of in het Verenigd Koninkrijk, de bovenstaande documenten niet binnen de bepaalde termijn verstrekt of indien de door de Koning aangewezen ambtenaren het verzoek niet kunnen sturen omdat de werkgever geen gebruikersaccount heeft aangemaakt op de openbare interface die verbonden is met het informatiesysteem interne markt "IMI" in de zin van de Verordening (EU) nr. 1024/2012, kunnen de voormelde ambtenaren via het voormelde informatiesysteem interne markt "IMI" om bijstand van de bevoegde autoriteiten van de lidstaat van vestiging van de werkgever verzoeken.
In afwijking van het eerste lid, wanneer de werkgever gevestigd is in een land dat geen lid is van de Europese Unie, noch het Verenigd Koninkrijk is, gebeurt zowel het verzoek van de door de Koning aangewezen ambtenaren, als de door de werkgever te verstrekken documenten per post of via e-mail.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 19, 034; Inwerkingtreding : 11-07-2022>
```

### wage-protection-act-1965 p-15cabdc4401969fe1d11c126 (cited by lk-30491791-cb74-4e13-a1c7-a16fa35a6506, lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 16. Zelfs op grond van een volmacht of van een mondelinge of schriftelijke, algemene of bijzondere, al dan niet beloonde lastgeving, is het verboden:
1° aan de werkgever, aan zijn echtgenoot, aan zijn kinderen of de personen die bij hem inwonen, of aan zijn aangestelden het loon van de werknemer te overhandigen aan:
a) de exploitant, de houder, de zaakvoerder of de vergunninghouder van een kantine, van een lokaal waar dranken, eetwaren of enigerlei goederen worden verkocht, of van een vermaakgelegenheid;
b) de echtgenoot, de kinderen of de personen die bij hem inwonen, of de aangestelden van de onder a) bedoelde personen;
c) ieder die bij een van de onder a) genoemde personen inwoont;
2° aan de onder 1°, a), b) en c), bedoelde personen het loon van de werknemer in ontvangst te nemen.
```

### wage-protection-act-1965 p-eb6bb5351a200a37b10ff0f2 (cited by lk-30491791-cb74-4e13-a1c7-a16fa35a6506)

```text
Art. 17. Het is aan een ieder verboden, zelfs indien hij handelt op grond van een volmacht of van een mondelinge of schriftelijke, algemene of bijzondere lastgeving:
1° er een gewoonte van te maken aan de werknemer zelfs om niet een geldvoorschot te geven en vervolgens van de werkgever of van zijnentwege het loon van die werknemer in ontvangst te nemen;
2° er een gewoonte van te maken tegen vergoeding het loon van de werknemer in ontvangst te nemen.
```

### wage-protection-act-1965 p-a4f71a00949df3e8773d7344 (context by lk-30491791-cb74-4e13-a1c7-a16fa35a6506, lk-79fb9466-be53-4844-bf4d-8cd297f01657)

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
Dossiernummer : 1965041204
Naar boven
Naar boven
```

### wage-protection-act-1965 p-3bcb2e46fb15c55c31980f3d (cited by lk-30491791-cb74-4e13-a1c7-a16fa35a6506, lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Titel
1965041207
12 APRIL 1965. - Wet betreffende de bescherming van het loon der werknemers. (NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 14-04-2026)
Publicatie: 30 april 1965
Nummer: 1965041207
bladzijde: 4710
Dossiernummer: 1965-04-12/04
Inwerkingtreding : 1 augustus 1965
36 gearchiveerde versies
35 uitvoeringbesluiten
```

### wage-protection-act-1965 p-fc55ceb9bf0a226d98a5a442 (context by lk-30491791-cb74-4e13-a1c7-a16fa35a6506, lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Inhoudstafel
HOOFDSTUK I. _ Werkingssfeer
```

### wellbeing-at-work-code-2017 p-73bd2121d39f9470dea8614f (context by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95)

```text
Art. III.1-59. Wanneer de werknemers in aanraking komen met vuil of indien er een risico bestaat op intoxicatie of besmetting moeten de werknemers, vooraleer zij de refter binnenkomen, de handen wassen en hetzij zich omkleden, hetzij overkleding aantrekken.
Afdeling 6. - Rustlokalen
```

### wellbeing-at-work-code-2017 p-fa1f56790a630683192bb86e (cited by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95)

```text
Art. III.1-60. Wanneer uit de risicoanalyse blijkt dat het voor bepaalde functies noodzakelijk is dat de werknemers rustpauzes nemen of wanneer dit blijkt uit de toepassing van specifieke bepalingen van de codex stelt de werkgever een rustlokaal te hunner beschikking.
Dit is inzonderheid het geval indien:
1� de werknemers worden blootgesteld aan thermische omgevingsfactoren die tot gevolg hebben dat periodes van aanwezigheid op de werkpost worden afgewisseld met rusttijden;
2� de werknemers worden blootgesteld aan lawaai of trillingen;
3� de werknemers werk verrichten dat een energieverbruik van meer dan 410 Watt tot gevolg heeft;
4� de werknemers werk verrichten dat een verhoogde blootstelling aan psychosociale risico's op het werk veroorzaakt;
5� de werknemers werk verrichten dat wachtdiensten inhoudt;
6� de arbeidstijd verdeeld over de dag wordt onderbroken;
7� de bevoegde preventieadviseur en het Comit� dit nodig achten.
```

### wellbeing-at-work-code-2017 p-baca40cafc8fd46cd00d1c54 (cited by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95)

```text
Art. III.1-61. Het rustlokaal mag hetzij een bijgebouw zijn van de refter, hetzij ondergebracht zijn in een lokaal dat eventueel ook een ander doel dient.
Het is beschermd tegen de hinder die tot de inrichting van het rustlokaal aanleiding gaf.
De rustlokalen zijn uitgerust met voldoende tafels en stoelen met rugleuning, rekening houdend met het aantal werknemers.
Het aantal rustzitplaatsen, aangepast aan de bestemming van het lokaal, is gelijk aan het aantal werknemers dat er gelijktijdig moet over beschikken.
De plaats waar het rustlokaal zich bevindt wordt gesignaleerd overeenkomstig de bepalingen inzake de veiligheids- en gezondheidssignalering op het werk van titel 6 van dit boek.
Afdeling 7. - Lokaal voor de zwangere werkneemsters en de werkneemsters die borstvoeding geven
```

### wellbeing-at-work-code-2017 p-a3373b0c25772573d32fb690 (context by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95)

```text
Art. III.1-62. Zonder afbreuk te doen aan de toepassing van de bepalingen van een in de Nationale Arbeidsraad gesloten collectieve arbeidsovereenkomst die algemeen verbindend is verklaard bij koninklijk besluit, stelt de werkgever een onopvallend en gesloten lokaal ter beschikking van:
1� de zwangere werkneemsters, waar zij in liggende positie kunnen rusten in aangepaste omstandigheden wat het comfort betreft;
2� de werkneemsters die borstvoeding geven om hen de mogelijkheid te geven om:
a) borstvoeding te geven, indien de aanwezigheid van het kind op de arbeidsplaats niet verboden is gelet op de risico's;
b) melk af te kolven en deze te bewaren in hygi�nische omstandigheden.
Dit lokaal is tevens uitgerust met een voorziening om zich te wassen.
Afdeling 8. - Dranken
```

### wellbeing-at-work-code-2017 p-ff5861b406fdf77e4959d701 (context by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95)

```text
Art. II.9-47. Het ondervoorzitterschap van de Hoge Raad wordt waargenomen door de leidend ambtenaar HUA of de leidend ambtenaar TWW.
De in het eerste lid bedoelde personen vervullen de opdrachten van de voorzitter wanneer deze verhinderd is, volgens de volgorde bepaald in het huishoudelijke reglement."
BOEK III. - ARBEIDSPLAATSEN
TITEL 1. - BASISEISEN BETREFFENDE ARBEIDSPLAATSEN
HOOFDSTUK I. - Toepassingsgebied en algemene beginselen
```

### wellbeing-at-work-code-2017 p-aa0e03bae59da47b0a11d80b (cited by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95)

```text
Art. III.1-1. Deze titel is van toepassing op elke plaats die bestemd is als locatie voor werkplekken in gebouwen van de onderneming of inrichting, met inbegrip van elke andere plaats op het terrein van de onderneming of inrichting waartoe de werknemer in het kader van de uitvoering van zijn werk toegang heeft.
Deze titel is niet van toepassing op:
1� buiten de onderneming of inrichting gebruikte transportmiddelen, noch op de arbeidsplaatsen binnen transportmiddelen;
2� tijdelijke of mobiele bouwplaatsen;
3� winningsindustrie�n;
4� vissersvaartuigen;
5� velden, bossen en andere terreinen die deel uitmaken van een landbouwbedrijf of bosbouwbedrijf doch buiten het bebouwde gebied van dat bedrijf gelegen zijn.
```

### wellbeing-at-work-code-2017 p-9a97cb8c4a9b7c252f002552 (context by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95)

```text
Art. III.1-2. Onverminderd de toepassing van specifieke maatregelen die voortvloeien uit de risicoanalyse, is de werkgever er toe gehouden de nodige maatregelen te treffen opdat de arbeidsplaatsen te allen tijde zouden beantwoorden aan de bepalingen van deze titel.
De werkgever vraagt het voorafgaand advies van het Comit� over de maatregelen die getroffen worden in toepassing van deze titel.
Hij verstrekt tevens alle informatie aan het Comit� en aan de werknemers betreffende de maatregelen die getroffen worden in toepassing van deze titel.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95, lk-6afcd544-60ba-4302-90b2-77d469514e3b, lk-933e74e0-8b43-485b-a879-9b69ce4d5f39)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95, lk-6afcd544-60ba-4302-90b2-77d469514e3b, lk-933e74e0-8b43-485b-a879-9b69ce4d5f39)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95, lk-6afcd544-60ba-4302-90b2-77d469514e3b, lk-933e74e0-8b43-485b-a879-9b69ce4d5f39)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-3067a632b80098a1ba8021d0 (context by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95)

```text
Art. III.1-38. � 1. De arbeidsplaatsen waar werkposten zijn ingericht zijn thermisch voldoende ge�soleerd, rekening houdend met de aard van de activiteit van de onderneming of instelling.
Ramen, bovenlichtvoorzieningen en glazen wanden zijn zodanig geconstrueerd dat, rekening houdend met de aard van het werk en de aard van de arbeidsplaats, overmatige zonnestraling op de arbeidsplaats wordt vermeden.
� 2. De temperatuur op de arbeidsplaats is gedurende de arbeidstijd afgestemd op het menselijk organisme, rekening houdend met de factoren bedoeld in artikel V.1-1, � 1.
� 3. De temperatuur in de lokalen waarin zich sociale voorzieningen bevinden is afgestemd op de specifieke bestemming van deze lokalen.
HOOFDSTUK VI. - Sociale voorzieningen
Afdeling 1. - Algemene bepalingen
```

### wellbeing-at-work-code-2017 p-35d7c8bc2703d7cb0b12bcc9 (cited by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95)

```text
Art. III.1-39.De werkgever stelt de volgende sociale voorzieningen ter beschikking van de werknemers:
1� sanitaire installaties, inzonderheid kleedkamers, wastafels, douches en toiletten;
2� een refter;
3� een rustlokaal;
4� een lokaal voor de zwangere werkneemsters en de werkneemsters die borstvoeding geven.
Hij bepaalt de ligging, de inrichting en de uitrusting van de sociale voorzieningen na advies van de [1 preventieadviseur-arbeidsarts]1 en het Comit�.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-ef86947d74fde23782eb21a6 (context by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95)

```text
Art. III.1-40. De sociale voorzieningen en de lokalen waarin ze zich bevinden beantwoorden aan de minimumvoorschriften opgenomen in bijlage III.1-1.
De in het eerste lid bepaalde minimumvoorschriften zijn evenwel niet van toepassing indien aan ��n van de volgende voorwaarden wordt voldaan:
1� er bestaat een regelgeving die van toepassing is in een specifieke sector en die specifieke voorschriften betreffende de sociale voorzieningen voorziet;
2� uit de risicoanalyse blijkt dat de toepassing van andere maatregelen leidt tot een gelijkwaardig of beter resultaat.
```

### wellbeing-at-work-code-2017 p-8c9ed949bab88deffd214006 (context by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95)

```text
Art. III.1-45. Er wordt voorzien in aparte kleedkamers, douches en toiletten voor mannen en vrouwen.
Wanneer er enkel wastafels aanwezig zijn, omdat er geen douches vereist zijn, wordt er voorzien in aparte wastafels voor mannen en vrouwen.
```

### wellbeing-at-work-code-2017 p-75a904cafe8e8d0d928d838d (cited by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95)

```text
Art. III.1-46. � 1. De sociale voorzieningen die deel uitmaken van de woning van de werkgever, mogen de sociale voorzieningen bedoeld in artikel III.1-39 vervangen onder de volgende voorwaarden:
1� het aantal werknemers dat van deze voorzieningen gebruik moet maken is niet groter dan vijf;
2� er is geen specifiek risico op bevuiling, intoxicatie of besmetting vastgesteld;
3� deze woning omvat de arbeidsplaats zelf of ligt er onmiddellijk naast;
4� deze voorzieningen worden daadwerkelijk ter beschikking gesteld van de werknemers;
5� de bevoegde preventieadviseur heeft hierover een gunstig advies verstrekt en de werkgever geeft hem tijdens de werkuren toegang tot deze voorzieningen;
6� de werkgever geeft aan de met het toezicht belaste ambtenaar tijdens de werkuren toegang tot deze voorzieningen.
� 2. Indien er meerdere werkgevers eenzelfde onroerend goed gebruiken, mogen de sociale voorzieningen gemeenschappelijk voor al deze werkgevers ingericht worden.
In dat geval bevinden deze sociale voorzieningen zich in een gemeenschappelijk lokaal en werken de werkgevers samen voor de bepaling van de regels betreffende de ligging, de uitrusting, het onderhoud en het gebruik van deze voorzieningen.
Afdeling 2. - Kleedkamers
```

### wellbeing-at-work-code-2017 p-7a1b3ab0f14bc80c377c9fcc (context by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95)

```text
Art. III.1-47. De werkgever stelt een kleedkamer ter beschikking van de werknemers, wanneer deze werknemers van kledij dienen te wisselen.
Wanneer er geen kleedkamers vereist zijn, moet elke werknemer kunnen beschikken over een plaats om zijn kledij op te hangen.
```

### welfare-act-1996 p-0373747d51a8a9d409566d1d (cited by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
----------
(1)<W 2014-02-28/21, art. 24, 029; Inwerkingtreding : 01-09-2014>
(2)<W 2023-04-07/29, art. 16, 045; Inwerkingtreding : 01-06-2023>
(3)<W 2026-03-16/16, art. 3, 050; Inwerkingtreding : 01-09-2026>
```

### welfare-act-1996 p-805e51fe8380e290232af35e (cited by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 32sexiesdecies.[1 De werkgever bezorgt uitsluitend aan de volgende personen een afschrift van het advies van de preventieadviseur bedoeld in artikel 32quinquiesdecies, tweede lid, 2°, c) :
1° de werknemer ten aanzien van wie de werkgever in toepassing van dit hoofdstuk overweegt maatregelen te nemen die de arbeidsvoorwaarden van de werknemer kunnen wijzigen;
2° de persoon die een verzoek tot formele psychosociale interventie voor feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk heeft ingediend of de in dit verzoek vermelde aangeklaagde, in de hypothese dat zij overwegen een rechtsvordering in te stellen.
Indien de werkgever het noodzakelijk acht met het oog op de toepassing van de preventiemaatregelen, bezorgt hij aan de leden van de hiërarchische lijn van de verzoeker, de elementen van het advies die noodzakelijk zijn om deze doelstelling te bereiken.
De wetgeving betreffende de openbaarheid van bestuur is niet van toepassing :
1° op het in het eerste lid bedoelde afschrift van het advies van de preventieadviseur ten aanzien van de werkgever die een administratieve overheid is in de zin van deze wetgeving;
2° op de documenten van het individueel dossier van het verzoek die in het bezit zijn van de met het toezicht belaste ambtenaar.]1
----------
(1)<W 2014-02-28/21, art. 25, 029; Inwerkingtreding : 01-09-2014>
```

### welfare-act-1996 p-31b294cd6c055ab967ad5b9a (cited by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 32septiesdecies.<ingevoegd bij W 2007-01-10/33, art. 14; Inwerkingtreding : 16-06-2007> [1 ...]1 In afwijking van artikel 10 van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens, [1 heeft de betrokken persoon]1 geen toegang tot de persoonsgegevens en de oorsprong van de gegevens die opgenomen zijn in de volgende documenten :
1°de notities die de preventieadviseur en de vertrouwenspersoon hebben gemaakt tijdens de gesprekken gevoerd [1 in het kader van een informele psychosociale interventie]1, onder voorbehoud van de toepassing van artikel 32quinquiesdecies, tweede lid, 1°
2° [1 het verzoek tot formele psychosociale interventie, onder voorbehoud van de toepassing van artikel 32quaterdecies, eerste lid, en artikel 32quinquiesdecies, tweede lid, 3°, b)]1;
3° de documenten die de verklaringen bevatten van de personen die, tijdens het onderzoek van [1 het verzoek tot formele psychosociale interventie]1, werden gehoord door de preventieadviseur, onder voorbehoud van de toepassing van artikel 32quaterdecies, tweede lid;
4° [1 het advies van de preventieadviseur, onder voorbehoud van de toepassing van artikel 32quinquiesdecies, tweede lid, 2°, c), d), e), en artikel 32sexiesdecies]1;
5° de bijzondere gegevens van persoonlijke aard vastgesteld door de [1 preventieadviseur bedoeld in artikel 32sexies, § 1]1 of de vertrouwenspersoon naar aanleiding van de stappen die zij hebben ondernomen en die uitsluitend aan hen zijn voorbehouden.
----------
(1)<W 2014-02-28/21, art. 26, 029; Inwerkingtreding : 01-09-2014>
```

### welfare-act-1996 p-1e77ab4128f3d83f938c894a (cited by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 32quaterdecies.[1 De werknemer die een formele psychosociale interventie verzoekt, ontvangt een kopie van zijn verzoek.
In het kader van een formele psychosociale interventie voor feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk, ontvangen de aangeklaagde en de getuigen een kopie van hun verklaringen.]1
----------
(1)<W 2014-02-28/21, art. 23, 029; Inwerkingtreding : 01-09-2014>
```

### welfare-act-1996 p-a53f6a25e9b7ba56709db55a (cited by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 32quinquiesdecies.[1 De preventieadviseur bedoeld in artikel 32sexies, § 1, en de vertrouwenspersonen zijn gehouden door het beroepsgeheim bedoeld in [3 artikel 352]3 van het Strafwetboek.
In afwijking van deze verplichting gelden de volgende bepalingen :
1° in het kader van een informele psychosociale interventie delen de preventieadviseur en de vertrouwenspersoon aan de personen die eraan deelnemen de informatie mee die naar hun mening pertinent is voor het goede verloop van deze interventie;
2° in het kader van het onderzoek van het verzoek van een werknemer tot formele psychosociale interventie :
a) deelt de preventieadviseur, van zodra het verzoek werd aanvaard, de identiteit van de verzoeker mee aan de werkgever, behalve in het kader van de informatie bedoeld in artikel 32/2, § 3, tweede lid;
b) informeert de preventieadviseur, met toepassing van artikel 32/2, § 3, tweede lid, schriftelijk de werkgever over de risico's met een collectief karakter die voortvloeien uit het verzoek en, in voorkomend geval verstrekt hij in toepassing van artikel 32/2, § 3, vijfde lid, schriftelijk aan de werkgever de voorstellen voor individuele maatregelen;
c) overhandigt de preventieadviseur een schriftelijk advies dat handelt over de resultaten van het onpartijdig onderzoek van het verzoek en waarvan de inhoud wordt vastgesteld door de Koning, aan de werkgever en aan de vertrouwenspersoon wanneer hij op informele wijze in dezelfde situatie is tussengekomen;
d) verstrekt de preventieadviseur schriftelijk aan de verzoeker en aan de andere rechtstreeks betrokken persoon de voorstellen van preventiemaatregelen die betrekking hebben op de specifieke arbeidssituatie en die vervat zijn in het advies bedoeld in punt c) evenals hun verantwoording, waarbij deze laatste moet toelaten de situatie gemakkelijker te begrijpen en de afloop van de procedure gemakkelijker te aanvaarden;
e) verstrekt de preventieadviseur die deel uitmaakt van een externe dienst voor preventie en bescherming op het werk, op schriftelijke wijze, aan de preventieadviseur van de interne dienst voor preventie en bescherming op het werk, de voorstellen van preventiemaatregelen die betrekking hebben op de specifieke arbeidssituatie, de voorstellen die tot doel hebben elke herhaling van de feiten in andere arbeidssituaties te voorkomen die vervat zijn in het advies bedoeld in punt c) evenals hun verantwoording, waarbij deze laatste hem moet toelaten zijn coördinatieopdrachten uit te voeren;
3° onverminderd de bepaling van 2° verstrekt de preventieadviseur in het kader van het onderzoek van het verzoek van een werknemer tot formele psychosociale interventie voor feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk, de volgende inlichtingen :
a) hij deelt aan de werkgever de identiteit mee van de getuigen bedoeld in artikel [2 32terdecies/1, eerste lid, 2°, voor zover zij hebben ingestemd met deze mededeling]2;
b) hij deelt aan de aangeklaagde de feiten mee die hem ten laste worden gelegd;
c) hij deelt aan de werkgever voorstellen voor bewarende maatregelen mee vóór de overhandiging van het advies bedoeld in 2°, c, indien de ernst van de feiten het vereist;
d) hij verstrekt aan ieder die een belang kan aantonen een kopie van het document waarbij de werkgever op de hoogte wordt gebracht van het feit dat een verzoek tot formele psychosociale interventie voor feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk werd ingediend evenals een kopie van het verzoek tot interventie van de met het toezicht belaste ambtenaar bedoeld in artikel 32septies;
e) hij deelt aan het Centrum voor gelijkheid van kansen en voor racismebestrijding en aan het Instituut voor de gelijkheid van vrouwen en mannen het advies mee bedoeld in 2°, c), evenwel zonder dat het Centrum en het Instituut het advies mogen overmaken aan de werknemer, wanneer deze instellingen hierom schriftelijk verzoeken en voor zover de werknemer over dit verzoek schriftelijk zijn akkoord heeft gegeven;
[2 f) hij informeert de werkgever over het feit dat het verzoek melding maakt van feiten van geweld of pesterijen op het werk die al dan niet verband houden met een discriminatiegrond zoals bedoeld in artikel 32ter, tweede lid, of van feiten van ongewenst seksueel gedrag op het werk;]2
4° de preventieadviseur houdt het individueel dossier van het verzoek, met inbegrip van de documenten die de verklaringen bevatten van de personen die in het kader van een formele psychosociale interventie werden gehoord door de preventieadviseur, ter beschikking van de met het toezicht belaste ambtenaar;
5° de preventieadviseur houdt het individueel dossier van het verzoek, met inbegrip van de documenten die de verklaringen bevatten van de personen die in het kader van een formele psychosociale interventie werden gehoord door de preventieadviseur, ter beschikking van het openbaar ministerie, voor zover deze personen in hun verklaring schriftelijk hebben toegestemd met deze overdracht;
6° de preventieadviseur en de vertrouwenspersoon kunnen met de preventieadviseur-arbeidsgeneesheer de informatie uitwisselen die naar hun mening noodzakelijk is opdat geschikte maatregelen zouden kunnen genomen worden ten aanzien van de werknemer die meent schade ten gevolge van psychosociale risico's op het werk te ondervinden, op voorwaarde dat de werknemer schriftelijk heeft toegestemd met deze uitwisseling;
7° de preventieadviseur en de vertrouwenspersoon wisselen met elkaar de informatie uit die nodig is voor het vervullen van hun opdrachten.]1
```

### welfare-act-1996 p-17e023384f688c0bcde3f409 (context by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 32octiesdecies.<ingevoegd bij W 2007-01-10/33, art. 15; Inwerkingtreding : 16-06-2007> De griffier van de arbeidsrechtbank en deze van het arbeidshof, stellen de door de Koning aangeduide dienst [2 ...]2 in kennis van de beslissingen die werden genomen krachtens artikel 578, 11° van het Gerechtelijk wetboek.
De griffiers van de correctionele rechtbank en deze van het hof van beroep stellen de door de Koning aangeduide dienst [2 ...]2 in kennis van de beslissingen betreffende misdrijven [1 die voortvloeien uit de toepassing van dit hoofdstuk]1.
De griffier van de Raad van State, [2 afdeling bestuursrechtspraak]2, stelt de door de Koning aangeduide dienst [2 ...]2 in kennis van de arresten die betrekking hebben op zaken waarin middelen worden ingeroepen betreffende de toepassing van dit hoofdstuk.
----------
(1)<W 2014-02-28/21, art. 27, 029; Inwerkingtreding : 01-09-2014>
(2)<W 2023-04-07/29, art. 17, 045; Inwerkingtreding : 01-06-2023>
```

### social-criminal-law-amendment-act-2026-03-16 p-c5d5cfd0758a573963a998bf (context by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 2. In artikel 1 van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd door de wet van 19 december 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
2° in het tweede lid, worden de woorden "wet of van de bijzondere" vervangen door de woorden "wetten en" en worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
3° tussen het tweede en het derde lid wordt er een lid ingevoegd, luidende:
"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### social-criminal-law-amendment-act-2026-03-16 p-2af3c7ea6c46fcd72dd5ed20 (cited by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 3. In artikel 32quinquiesdecies, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 10 januari 2007 en vervangen bij de wet van 28 februari 2014 worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
HOOFDSTUK 4. - Wijziging van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap
```

### social-criminal-law-amendment-act-2026-03-16 p-724887f8365fba921e77e149 (context by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 4. Artikel 13 van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap, wordt opgeheven.
HOOFDSTUK 5. - Wijziging van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht
```

### privacy-act-2018 p-f1b99d6ba2c4c445b99f74fa (context by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 279. In artikel 111 van dezelfde wet wordt het tweede lid vervangen als volgt :
"Een toetreding tot een bij een beraadslaging van een sectoraal comité verleende algemene machtiging blijft mogelijk mits diegene die om toetreding verzoekt een geschreven en ondertekende verbintenisverklaring bezorgt aan hetzij het Sectoraal comité van het Rijksregister hetzij het Sectoraal comité van de Sociale Zekerheid en van de Gezondheid of, eens de wet een einde heeft gesteld aan deze comités, aan het orgaan dat door de wetgever wordt opgericht om beraadslagingen te verlenen met betrekking tot de uitwisseling van persoonsgegevens of het gebruik van het Rijksregisternummer, waarin hij bevestigt zich aan te sluiten bij de voorwaarden van de desbetreffende beraadslaging en dit onverminderd de controlebevoegdheden die de Gegevensbeschermingsautoriteit kan uitoefenen. De toetredingen tot de algemene machtigingen worden bekend gemaakt op de website van het orgaan dat belast is met de ontvangst ervan.".
HOOFDSTUK II. - Opheffingsbepalingen
```

### privacy-act-2018 p-8415742218e520eda236434b (cited by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 280. De wet van 8 december 1992 tot bescherming van de persoonlijke levensfeer ten opzichte van de verwerking van persoonsgegevens wordt opgeheven.
Het koninklijk besluit van 13 februari 2001 ter uitvoering van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens wordt opgeheven.
Het koninklijk besluit van 17 december 2003 tot vaststelling van de nadere regels met betrekking tot de samenstelling en de werking van bepaalde sectorale comités opgericht binnen de Commissie voor de bescherming van de persoonlijke levenssfeer wordt opgeheven.
```

### privacy-act-2018 p-4e45a3f582a2fc1f704de13e (context by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Artikel 15, § 3, van de wet van 25 december 2016 betreffende de verwerking van passagiersgegevens wordt opgeheven.
HOOFDSTUK III. - Inwerkingtreding en overgangsbepalingen
```

### welfare-act-1996 p-bf0c3515befbaf1c2ba7af1f (context by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
(1)<Ingevoegd bij W 2023-04-07/29, art. 15, 045; Inwerkingtreding : 01-06-2023>
Afdeling 3. [1 - Mededeling van informatie en toegang tot documenten.]1
----------
(1)<W 2014-02-28/21, art. 22, 029; Inwerkingtreding : 01-09-2014>
```

### rsz-withholding-faq-invoice p-39724ffff6e0abd8e3c59e11 (context by lk-5e5dea03-dea9-439e-bda4-7d7273b4def7)

```text
Wat het begrip ‘sociale schuld’ in het sociale statuut der zelfstandigen betreft, geldt de verplichting alleen voor werken in onroerende staat (Wet van 22/12/2023, wijziging Koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen).
Wat zijn de risico’s bij het niet toepassen van de inhouding op factuur voor sociale/fiscale schulden?
Opdrachtgevers, aannemers en onderaannemers riskeren:
een administratieve boete;
hoofdelijk aansprakelijk te worden gesteld voor het betalen van de fiscale en sociale schulden van hun medecontractant.
Hoe en wanneer moet het sociale en fiscale statuut van ondernemingen worden geconsulteerd?
De consultatie kan individueel worden uitgevoerd op checkinhoudingsplicht.be Nieuw venster, of via de webservice BillRetainment voor een groot aantal ondernemingen of op een geautomatiseerde manier, aan de hand van het identificatienummer van de onderneming (KBO-nummer, intracommunautair btw-nummer, of andere buitenlandse identificatiegegevens).
De consultatie moet zowel bij het aangaan van een contract als vóór elke betaling van een factuur worden uitgevoerd.
Wat betekenen de verschillende antwoorden die ik krijg wanneer ik de webapplicatie checkinhoudingsplicht.be of de webservice Billretainment consulteer?
Groen scherm/noObligation: de onderneming is in orde, dus er moet geen inhouding op de factuur worden toegepast.
Rood scherm/Obligation: de situatie van de onderneming is niet in orde, dus de inhouding op de factuur moet worden toegepast volgens het weergegeven percentage.
Grijs scherm/NotInDomain: de informatie wordt gevraagd voor een onderneming die niet onder het toepassingsgebied valt; er moet dus geen inhouding op de factuur worden toegepast.
Technische foutmelding: er is een probleem opgetreden bij het analyseren van de gegevens. Probeer het later opnieuw.
Welk percentage moet worden toegepast voor inhoudingen op facturen?
Het mechanisme van inhouding op factuur bestaat uit twee afzonderlijke luiken:
Het fiscale luik vermeldt het statuut inzake inhouding voor fiscale schulden. Hier wordt een inhouding van 15% toegepast.
Het sociale luik vermeldt het statuut inzake inhouding voor sociale schulden. Hier zijn meerdere toe te passen percentages mogelijk:
35%: statuut RSZ (en/of PDOK/FZBZ)
15%: statuut RSVZ
50%: som van bovengenoemde statuten
```

### rsz-withholding-faq-invoice p-3facccfc250e8073957717a1 (cited by lk-5e5dea03-dea9-439e-bda4-7d7273b4def7)

```text
Een inhouding mag de drempelwaarde van 50% niet overschrijden. Het systeem houdt hier, aan de hand van een algoritme, rekening mee bij het weergeven van het statuut door de situatie bij het RSVZ (15%) te neutraliseren wanneer het drempelbedrag wordt overschreden.
De geneutraliseerde schuld blijft verschuldigd, maar wordt tijdelijk niet weergegeven.
Deze geneutraliseerde inhouding (15%) zal echter opnieuw zichtbaar zijn van zodra de gepubliceerde situatie dit toelaat, zonder de drempel van 50% te overschrijden.
Ik wil consultaties uitvoeren voor een groot aantal ondernemingen of ik wil het automatiseren. Hoe ga ik te werk?
Wilt u graag de statuten van een groot aantal ondernemingen nagaan of wilt u deze informatie in uw facturatiesysteem integreren, dan kunt u een aanvraag indienen om toegang te krijgen tot de webservice BillRetainment door een e-mail te sturen naar billretainment30bis@rsz.fgov.be.
Raadpleeg alle informatie over deze toegang op onze website: https://www.socialsecurity.be/site_nl/employer/applics/30bis/introduction/webservice.htm.
Opgelet: de consultatie van deze gegevens is beperkt tot de wettelijke bepalingen en elk gebruik voor financiële doeleinden, prospectie, of exploitatie is uitgesloten.
Wanneer wordt de databank van checkinhoudingsplicht.be bijgewerkt en tot wanneer is deze geldig?
De databank wordt maandelijks bijgewerkt op elke vrijdag die volgt op de laatste donderdag van de maand.
Geldigheidsdatum van de maandelijkse bijwerking:
Een groen statuut (in orde) blijft geldig tot de volgende bijwerking.
Een rood statuut (inhoudingsplicht) kan op elk moment veranderen (naar groen).
Een grijs statuut (niet binnen het toepassingsgebied) blijft geldig tot de volgende bijwerking.
Moet ik een kopie / screenshot bewaren van mijn consultatie?
Neen.
Voor het sociale luik: De databank heeft bewijskracht. U kunt ook de consultatiereferentie gebruiken.
Voor het fiscale luik: U moet een attest aanvragen bij de FOD Financiën. Gelieve de stappen te volgen die bij het fiscale luik worden vermeld.
Hoe bereid ik de betaling van de inhouding op factuur voor?
Voor het sociale luik:
U kunt de betaling van de inhouding voorbereiden via de webapplicatie checkinhoudingsplicht.be Nieuw venster of via de webservice ‘BillRetainment’.
```

### rsz-withholding-faq-invoice p-15bee4ef2a912785b70b9baa (cited by lk-5e5dea03-dea9-439e-bda4-7d7273b4def7)

```text
Aan het einde van de voorbereiding krijgt u een gestructureerde mededeling. Deze stelt ons in staat om de situatie van de onderneming waarvoor de inhouding werd toegepast en de reden ervan te achterhalen. Vermeld de gestructureerde mededeling bij de betaling van de inhouding.
Opmerking: gebruik een gestructureerde mededeling niet voor meerdere voorbereidingen, want elke mededeling is uniek (doordat ze specifieke informatie op basis van de voorbereiding bevat).
Voor het fiscale luik:
U moet een attest aanvragen bij de FOD Financiën en de inhouding betalen met de gestructureerde mededeling die in dit attest wordt vermeld.
Op welke rekening moet de inhouding op factuur worden gestort en wanneer?
De inhouding op factuur voor het sociale luik moet worden gestort op de rekening ‘Retenue Sociale Inhoudingen’:
BE76 6790 0001 9295; BIC: GEBABEBB.
De inhouding op factuur voor het fiscale luik moet worden gestort op de rekening van de FOD Financiën:
BE63 6792 0036 4008; BIC: GEBABEBB
In beide gevallen moet de betaling onmiddellijk, op hetzelfde moment als de betaling van de factuur, worden uitgevoerd.
Waarom is het aangewezen om gebruik te maken van de gestructureerde mededeling die door ‘checkinhoudingsplicht’ wordt gegenereerd?
Het gebruiken van de gestructureerde mededeling is voordelig voor beide partijen. De betaling wordt namelijk sneller verwerkt.
De gestructureerde mededeling bevat alle informatie die nodig is om zowel de onderneming die de betaling heeft uitgevoerd als de onderneming waarvoor deze inhouding werd toegepast, te identificeren.
De onderneming waarop de inhouding van toepassing is, ontvangt via e-Box Enterprise of per post een melding van de betaling.
Hoe wordt een inhouding op factuur verwerkt?
De inhouding op factuur wordt gebruikt om de vervallen schulden van de onderneming die aan de inhoudingsplicht onderworpen is te dekken.
Beperking van de inhouding op factuur
Het is mogelijk om een attest aan te vragen voor de beperking van de inhouding op factuur wanneer het factuurbedrag hoger is dan 7143 euro (excl. btw). Met dit attest kunt u voorkomen dat de toegepaste inhouding niet in verhouding staat tot het werkelijke bedrag dat uw (onder)aannemer verschuldigd is.
Het attest moet worden aangevraagd door de onderneming waarvoor een inhouding zou moeten worden toegepast.
Voor het sociale luik:
```

### rsz-withholding-faq-invoice p-950a1d0cbbf0d17303d83c3b (context by lk-5e5dea03-dea9-439e-bda4-7d7273b4def7)

```text
Stappen:
De onderneming waarvoor een inhouding verplicht is, dient online een aanvraag in voor een attest voor het beperken van de inhouding via de website https://www.socialsecurity.be/site_nl/employer/infos/attests/invoices-limitation.html;
De onderneming waarvoor een inhouding verplicht is, bezorgt dit attest aan de opdrachtgever;
De opdrachtgever van de factuur bereidt de inhouding op factuur voor op de gebruikelijke wijze en ontvangt een gestructureerde mededeling;
Op het moment van de betaling stort de opdrachtgever het bedrag dat op het attest vermeld wordt, vergezeld van de gestructureerde mededeling die werd verkregen in de vorige stap.
De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen voorziet geen beperking.
Gebruik de gestructureerde mededeling bij het uitvoeren van de betaling.
Voor het fiscale luik:
De aanvraag moet online worden ingediend door uw (onder)aannemer via de website van de FOD Financiën: Fiscaal Attest Nieuw venster.
Dit attest is 20 dagen geldig. Als u binnen deze 20 dagen betaalt, zijn er 2 mogelijkheden:
het verschuldigd bedrag op het attest is minder dan 15% van het te betalen bedrag (excl. btw): u moet de inhouding beperking tot het bedrag dat op het attest vermeld wordt.
Het verschuldigd bedrag op het attest is meer dan 15% van het te betalen bedrag (excl. btw) u moet 15% van het totaalbedrag van de factuur (excl. btw) inhouden.
Contactgegevens voor vragen inzake de inhoudingsplicht
Fiscaal luik:
FOD Financiën:
cpic.finwithholdingobligation@minfin.fed.be,
tel: 02 572 57 57
Sociale luik:
RSZ:
inhoudingen@rsz.fgov.be
```

### recovery-code-art-55 p-bb3b7b39b51fa15c5cb201df (context by lk-5e5dea03-dea9-439e-bda4-7d7273b4def7)

```text
§ 4. Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in paragrafen 1 en 2 bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
```

### recovery-code-art-55 p-2bba2ae34f1f7d38f95a79c2 (cited by lk-5e5dea03-dea9-439e-bda4-7d7273b4def7)

```text
§ 5. Teneinde het bestaan van fiscale en niet-fiscale schulden in hoofde van de medecontractant te kunnen vaststellen, stelt de Federale Overheidsdienst Financiën een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55.
Wanneer de opdrachtgever of aannemer met behulp van die gegevensbank vaststelt dat hij de in de paragrafen 1 en 2 vermelde inhoudingen moet doen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft. Dit attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten.
```

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (context by lk-5e5dea03-dea9-439e-bda4-7d7273b4def7, lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94)

```text
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° [4 ...]4
§ 2. [4 ...]4
§ 3. De opdrachtgever die voor de in § 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 § 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
```

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-5e5dea03-dea9-439e-bda4-7d7273b4def7, lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94; excerpt; retrieve the complete passage with source.passages)

```text
[... 2288 characters before]
den en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de §§ 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en modaliteiten inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid, van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aa
[... 24 characters after]
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (context by lk-5e5dea03-dea9-439e-bda4-7d7273b4def7, lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94)

```text
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [14 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]14 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [14 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.]14;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
```

### wellbeing-at-work-code-2017 p-5847f44b5dd9af406d03742f (context by lk-6afcd544-60ba-4302-90b2-77d469514e3b)

```text
Art. VII.1-35. De werkgever moet ervoor zorgen dat:
1� de werkkledij en de beschermende uitrusting, met inbegrip van de in artikel VII.1-34, tweede lid bedoelde passende beschermende kledij of andere geschikte bijzondere kledij, die door biologische agentia verontreinigd kunnen zijn, bij het verlaten van de werkzone worden uitgetrokken en, alvorens de onder punt 2� bedoelde maatregelen worden genomen, van andere kledij gescheiden worden bewaard;
2� dergelijke kledij en beschermende uitrusting ontsmet en gereinigd of zo nodig vernietigd wordt.
De kosten van de hygi�nische maatregelen mogen niet ten laste komen van de werknemers.
HOOFDSTUK IX. - Opleiding en voorlichting van de werknemers en hun vertegenwoordigers
```

### wellbeing-at-work-code-2017 p-24cb3e6af08192803e42b43b (cited by lk-6afcd544-60ba-4302-90b2-77d469514e3b)

```text
Art. VII.1-36. De werkgever neemt passende maatregelen opdat de werknemers en de leden van het Comit� een voldoende en adequate opleiding op basis van alle beschikbare gegevens krijgen, met name in de vorm van voorlichting en instructies met betrekking tot:
1� mogelijke risico's voor de gezondheid;
2� voorzorgsmaatregelen om blootstelling te voorkomen;
3� hygi�nische voorschriften;
4� het dragen en gebruiken van beschermende uitrusting en kledij;
5� de door de werknemers te nemen maatregelen in geval van en ter voorkoming van incidenten.
Deze opleiding moet:
1� worden gegeven bij de aanvang van het werk waarbij de werknemers met biologische agentia in aanraking komen;
2� worden aangepast aan de ontwikkeling van de risico's en aan het ontstaan van nieuwe risico's;
3� indien nodig, op gezette tijden worden herhaald.
```

### wellbeing-at-work-code-2017 p-2b493694d273dbb5da7430c2 (context by lk-6afcd544-60ba-4302-90b2-77d469514e3b)

```text
Art. VII.1-37. De leden van het Comit� krijgen inzage in anonieme collectieve informatie.
```

### wellbeing-at-work-code-2017 p-3a830ae57adb1306a5ce5577 (context by lk-6afcd544-60ba-4302-90b2-77d469514e3b)

```text
Art. VII.1-38. De werkgever verstrekt de leden van het Comit� de in de artikelen VII.1-75 en VII.1-81 bedoelde informatie.
HOOFDSTUK X. - Maatregelen inzake informatie voor specifieke situaties
```

### wellbeing-at-work-code-2017 p-313b5b0c043fce25b63a8ca8 (cited by lk-6afcd544-60ba-4302-90b2-77d469514e3b)

```text
Art. VII.1-39. De werkgever verstrekt op de arbeidsplaats schriftelijke instructies, in voorkomend geval via aanplakbiljetten, die ten minste de procedure vermelden die moet worden gevolgd ingeval:
1� er zich een ongeval of ernstig incident voordoet met een biologisch agens;
2� er gewerkt wordt met een biologisch agens van groep 4.
```

### wellbeing-at-work-code-2017 p-972d7ecd33390a2304ec0ce1 (cited by lk-6afcd544-60ba-4302-90b2-77d469514e3b)

```text
Art. VII.1-40. De werkgever moet de werknemers en de leden van het Comit� onmiddellijk op de hoogte stellen van ieder ongeval of incident dat mogelijkerwijs heeft geleid tot het vrijkomen van een biologisch agens dat een infectie of ernstige ziekte bij de mens kan veroorzaken.
Bovendien moet de werkgever de werknemers en de leden van het Comit� zo snel mogelijk op de hoogte stellen van ieder ongeval of ernstig incident, de oorzaken ervan en van de genomen of te nemen maatregelen om de situatie te verhelpen.
```

### wellbeing-at-work-code-2017 p-9970137737a6eb60099c5dfa (context by lk-6afcd544-60ba-4302-90b2-77d469514e3b)

```text
Art. VII.1-41.De werknemers delen elk ongeval of incident met een biologisch agens mee aan de werkgever, de bevoegde preventieadviseur of de [1 preventieadviseur-arbeidsarts]1.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK XI. - Gezondheidstoezicht
```

### wellbeing-at-work-code-2017 p-ee077b1b70ee34f7e9520e45 (context by lk-6afcd544-60ba-4302-90b2-77d469514e3b)

```text
Art. VII.1-17. Indien de resultaten van de risicoanalyse aantonen dat de blootstelling of de eventuele blootstelling verband houdt met een biologisch agens van groep 1 zonder identificeerbaar risico voor de gezondheid van de werknemers, inclusief de levende, verzwakte vaccins, is de werkgever ertoe gehouden de principes voor een goede arbeidsveiligheid en -hygi�ne na te leven.
```

### wellbeing-at-work-code-2017 p-edf28d32bf0df7f72e2dab72 (cited by lk-6afcd544-60ba-4302-90b2-77d469514e3b)

```text
Art. VII.1-18.[1 Indien de resultaten van de risicoanalyse aantonen dat de werkzaamheid niet het welbewuste voornemen impliceert te werken met een biologisch agens of een dergelijk agens te gebruiken, maar wel onopzettelijke blootstelling van de werknemers aan een biologisch agens met zich kan brengen, zoals bij de werkzaamheden van de indicatieve lijst bedoeld bij het volgende lid, is de werkgever gehouden de maatregelen toe te passen van de artikelen VII.1-10 tot VII.1-13, VII.1-15 tot VII.1-17 en VII.1-33 tot VII.1-81, tenzij uit de risicobeoordeling blijkt dat dit niet noodzakelijk is.]1
De in het eerste lid bedoelde werkzaamheden zijn inzonderheid:
1� werk in de voedingsindustrie;
2� werk in de landbouw;
3� werkzaamheden waarbij sprake is van contact met dieren of producten van dierlijke oorsprong;
4� werk in de gezondheidszorg, met inbegrip van werk in isolatie- en post-mortem-eenheden;
5� werk in klinische, veterinaire en diagnoselaboratoria, met uitsluiting van microbiologische diagnoselaboratoria;
6� werkzaamheden in diensten voor sociale hulp, noodhulp en in strafinrichtingen;
7� werk in vuilverwerkingsbedrijven;
8� werk in installaties voor de zuivering van afvalwater.
----------
(1)<KB 2024-10-06/03, art. 1, 031; Inwerkingtreding : 31-10-2024>
```

### wellbeing-at-work-code-2017 p-e7005e9e7291c5af686c8f12 (context by lk-6afcd544-60ba-4302-90b2-77d469514e3b)

```text
Art. VII.1-19.In diensten op het gebied van de gezondheidszorg en de diergeneeskunde omvatten de maatregelen voor een adequate bescherming van [1 het welzijn]1 van de betrokken werknemers inzonderheid:
1� de omschrijving van passende ontsmettings- en desinfectieprocedures;
2� de uitwerking van procedures voor veilige omgang met en verwijdering van besmette afvalmaterialen.
----------
(1)<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>
```

### wage-protection-act-1965 p-1db3c3d98a6293750a5dd983 (context by lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Art. 10. <W 2002-06-26/55, art. 82, 011; Inwerkingtreding : 01-07-20005> Voor het loon is van rechtswege rente verschuldigd met ingang van het tijdstip waarop het eisbaar wordt.
Die rente wordt berekend op het loon, vooraleer de in artikel 23 bedoelde inhoudingen in mindering zijn gebracht.
```

### wage-protection-act-1965 p-9b60b0cb5a9bb563c4311a5a (cited by lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Art. 11. Wanneer de dienstbetrekking een einde neemt, moet het nog verschuldigde loon onverwijld worden uitbetaald en uiterlijk op de eerste betaaldag die volgt op de datum waarop de dienstbetrekking eindigt, onverminderd, wat betreft de handelsvertegenwoordigers, het bepaalde in de wet tot instelling van hun statuut.
In zodanig geval moet de uitbetaling van het nog verschuldigde loon, indien de werknemer het verzoekt, door tussenkomst van (DE POST) of een bank worden uitbetaald. <W 1991-03-21/30, art. 130, 005; Inwerkingtreding : 01-10-1992>
De post- of banktaks mag niet worden afgetrokken van het loon.
```

### wage-protection-act-1965 p-27c2e51343f7ce75089fcc09 (cited by lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Art. 12. De kwijting voor afrekening door de werknemer afgegeven bij het einde van de dienstbetrekking, sluit generlei afstand van zijn rechten in.
Zij geldt slechts als ontvangstbewijs.
```

### wage-protection-act-1965 p-cb9b98830cf8341554c19cd8 (context by lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Art. 13. Het loon moet derwijze worden uitbetaald dat de werknemer zich niet tijdens een gewone rustdag moet verplaatsen.
```

### employment-contracts-act-1978 p-45b96be775c03d3b5544ce68 (context by lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Art. 98. Bij ontstentenis van contractuele bepalingen, is het commissieloon eisbaar vijftien dagen na de afgifte van de staat en eventueel van de in artikel 97 bedoelde documenten.
Wanneer het loon geheel of gedeeltelijk uit een vaste wedde bestaat, wordt deze maandelijks uitbetaald.
```

### employment-contracts-act-1978 p-747acc2dd3d0f91862af2a50 (cited by lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Art. 99. Ingeval de overeenkomst een einde neemt, (...), is de werkgever gehouden, binnen de termijn van dertig dagen volgend op het einde van de overeenkomst, aan de handelsvertegenwoordiger het volledige bedrag van het commissieloon op alle aanvaarde orders uit te betalen. <W 1985-07-17/41, art. 14, 010>
Het in de artikelen 91 en 93, tweede lid, bedoelde commissieloon moet worden uitbetaald binnen dertig dagen volgende op de aanvaarding van de order.
Het in de artikelen 92 en 94 bedoelde commissieloon moet uiterlijk worden uitbetaald voor het einde, respectievelijk van de vierde en van de zevende maand volgende op het einde van de overeenkomst.
```

### employment-contracts-act-1978 p-fc44a14c0d29e01167b72927 (context by lk-79fb9466-be53-4844-bf4d-8cd297f01657)

```text
Art. 100. Het commissieloon verschuldigd tijdens de uitvoering, gedurende de schorsing of na het einde van de overeenkomst, brengt rechtens intrest op vanaf de datum van de eisbaarheid ervan.
Wanneer het loon geheel of gedeeltelijk uit een vaste wedde bestaat, brengt het rechtens intrest op vanaf de normale betaaldag.
```

### wellbeing-at-work-code-2017 p-ae1e8c3ca12d197ca7c4ad45 (context by lk-933e74e0-8b43-485b-a879-9b69ce4d5f39)

```text
Art. V.4-16.De betrokken werknemer wordt onderworpen aan een [1 ...]1 periodieke gezondheidsbeoordeling.
Die beoordeling bestaat in een algemeen klinisch onderzoek dat, naar gelang van het geval wordt aangevuld met gerichte onderzoeken met het oog op de vroegtijdige opsporing van aandoeningen die het gevolg zijn van blootstelling in een hyperbare omgeving.
Die gerichte onderzoeken omvatten :
1� een onderzoek van de ademhalingsorganen en van de longfunctie;
2� een onderzoek van de keel-, neus- en oorholten met daarbij in het bijzonder een audiometrie;
3� een bloedonderzoek;
4� een radiologisch onderzoek van de bovenste en onderste ledematen. Dit onderzoek wordt om de vijf jaar herhaald wanneer de gezondheidstoestand van de werknemer en zijn medische antecedenten dit rechtvaardigen.
----------
(1)<KB 2019-05-14/07, art. 19, 008; Inwerkingtreding : 21-06-2019>
Art.V.4-17 .Zodra de [2 preventieadviseur-arbeidsarts]2 de [1 ...]1 periodieke gezondheidsbeoordeling heeft verricht, stelt hij aan de werkgever de gepaste individuele en collectieve preventiemaatregelen voor die ten aanzien van elke werknemer moeten worden genomen.
De individuele maatregelen kunnen, in voorkomend geval, bestaan in een verbod voor de betrokken werknemer om werkzaamheden in een hyperbare omgeving uit te voeren. Zij worden genomen overeenkomstig de bepalingen van boek I, titel 4, hoofdstuk V.
----------
(1)<KB 2019-05-14/07, art. 19, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 5. - Werkhervatting
```

### wellbeing-at-work-code-2017 p-47f36fc23b1835e765ca1d44 (cited by lk-933e74e0-8b43-485b-a879-9b69ce4d5f39)

```text
Art. V.4-18.De werknemer die halfzwaar of zwaar werk heeft verricht, zoals bepaald in artikel V.1-1, � 1, eerste lid, 5�, onder een relatieve overdruk van meer dan 1.200 hectopascal mag enkel met de toestemming van de [1 preventieadviseur-arbeidsarts]1 binnen een termijn van 12 uur na de uitschutting opnieuw in een hyperbare omgeving worden toegelaten of met zwaar of halfzwaar werk worden belast.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-444a980b5e9180fe44cd4c72 (cited by lk-933e74e0-8b43-485b-a879-9b69ce4d5f39)

```text
Art. V.4-19. De werkgever moet elke werknemer die geregeld onder een volstrekte overdruk van meer dan 1.200 hectopascal werkt, wekelijks een ononderbroken rustperiode van 48 uur toekennen.
Afdeling 6.
<Opgeheven bij KB 2018-02-07/05, art. 2, 003; Inwerkingtreding : 08-03-2018>
```

### wellbeing-at-work-code-2017 p-60054fd6a397ab82fee7ba0f (context by lk-933e74e0-8b43-485b-a879-9b69ce4d5f39)

```text
Art. V.4-20.
<Opgeheven bij KB 2018-02-07/05, art. 2, 003; Inwerkingtreding : 08-03-2018>
HOOFDSTUK III. - Bepalingen betreffende de duikwerkzaamheden
Afdeling 1. - Toepassingsgebied en definities
```

### subcontracting-act-2024-05-15 p-3474fdf43876c74eaf8a053b (cited by lk-97ef1089-7ae4-4f10-90ef-001d107603b8, lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen na de verzending van een aangetekende ingebrekestelling te vereffenen.
§ 4. Voor de toepassing van paragraaf 2, zevende lid, wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die:
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2.500 euro verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten.
§ 5. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1, 1°, vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 2 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 2 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer, met behulp van de bij artikel 184 van deze wet bedoelde gegevensbank, vaststelt dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 procent van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7.143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en nadere regels inzake de toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan de voornoemde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de nadere regels van de terugbetaling of de aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 6. De opdrachtgever en de aannemer die de in § 5, eerste of tweede lid, bedoelde storting niet verricht hebben, zijn, benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
In geval van toepassing van de hoofdelijke aansprakelijkheid bedoeld in paragraaf 2, mogen de gevorderde bedragen in het kader van deze hoofdelijke aansprakelijkheid en de bijslagen niet hoger zijn dan het bedrag van de schuld van de medecontractant voor dewelke de hoofdelijke aansprakelijkheid werd ingeroepen.
De opdrachtgever of de aannemer, bedoeld in het eerste lid, kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
```

### subcontracting-act-2024-05-15 p-1740c7a92813cfe8a93dec38 (cited by lk-97ef1089-7ae4-4f10-90ef-001d107603b8, lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.
§ 7. De vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke maatschap, de stille maatschap of de maatschap verschuldigd zijn.
§ 8. Alvorens de activiteiten, bedoeld in § 1, 1°, aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, door middel van een registratiesysteem dat beschikbaar is op de portaalsite van de sociale zekerheid, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen. Deze gegevens worden opgenomen in een databank.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
De aannemer stelt voornoemde Rijksdienst in kennis van de datum van begin en einde van de werken. De Koning bepaalt wat wordt verstaan onder datum van begin en einde van de werken.
Evenzo, wanneer de tussenkomst van een onderaannemer, die werd aangemeld bij voornoemde Rijksdienst, wordt geannuleerd, informeert de aannemer de Rijksdienst hiervan.
De Rijksdienst voor Sociale Zekerheid is de verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) met betrekking tot de verwerking van de in lid 6 en 7 van dit artikel genoemde gegevens voor de in lid 8 van dit artikel genoemde doeleinden.
De gegevens met betrekking tot de opdrachtgever zijn
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres;
De gegevens met betrekking tot de arbeidsplaats zijn:
- het adres van de plaats van waaruit de verhuisactiviteiten worden uitgevoerd of diens GPS-coördinaten;
- het adres van de plaats waarnaar wordt verhuisd of de opslagplaats, bij gebrek daarvan diens GPS-coördinaten;
De gegevens met betrekking tot de onderaannemer zijn:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres.
De registratie van gegevens bedoeld in deze paragraaf heeft tot doel de veiligheid van de natuurlijke personen te verbeteren, zwartwerk en sociale fraude te bestrijden en de correcte toepassing van de hoofdelijke aansprakelijkheid en de inhouding op facturen bedoeld in de paragrafen 2 tot 6 van dit artikel, evenals de aanwezigheidsregistratie.
```

### subcontracting-act-2024-05-15 p-84a7113fb4adee4aa17f1235 (cited by lk-97ef1089-7ae4-4f10-90ef-001d107603b8, lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
Voor de doeleinden bedoeld in het achtste lid, worden de in deze paragraaf bedoelde persoonsgegevens niet langer bewaard dan noodzakelijk, met een maximale bewaartermijn die één jaar na de verjaring van alle vorderingen die tot de bevoegdheid van de verwerkingsverantwoordelijken behoren en, in voorkomend geval, de integrale betaling van alle hiermee verbonden bedragen niet mag overschrijden.
Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité, bedoeld in artikel 41 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het vorige lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, na advies van de Gegevensbeschermingsautoriteit en bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaronder de eigen gegevens in de gegevensbank kunnen geraadpleegd en rechtgezet worden door elke natuurlijke persoon;
De Koning kan, na het advies van de Gegevensbeschermingsautoriteit, bepalen op welke wijze en onder welke voorwaarden de Rijksdienst voor Sociale Zekerheid verplicht is om zijn informatieplicht overeenkomstig Hoofdstuk 2 van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens na te leven zodat elke persoon wordt ingelicht wanneer gegevens die op hem betrekking hebben, worden opgeslagen of wanneer het voornemen bestaat deze gegevens aan derden door te geven. In de verstrekte mededeling moet de identiteit van de voor de verwerking van de gegevens verantwoordelijke instantie worden gepreciseerd, alsook het type verwerkte gegevens en de redenen voor zulke verrichtingen.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in artikel 16, 1°, van het Sociaal Strafwetboek, die erom vragen.
§ 9. De aannemer die zich niet schikt naar de verplichtingen van § 8, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het tweede lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 8, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of de in artikel 1.798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.".
```

### subcontracting-act-2024-05-15 p-e3ddb0a734da9870ca4be8e1 (context by lk-97ef1089-7ae4-4f10-90ef-001d107603b8, lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
Art. 202. In artikel 12 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden volgende wijzigingen aangebracht:
1° in paragraaf 2 worden de woorden ", waarvan hij de verwerkingsverantwoordelijke is," ingevoegd tussen de woorden "gegevensbanken" en de woorden "ter beschikking";
2° het wordt aangevuld met een paragraaf 4, luidende:
" § 4. De gegevensbanken bedoeld in paragraaf 2 kunnen enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die hoofdelijk aansprakelijk kunnen worden gesteld in de zin van de bepalingen van deze wet. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de gegevensbank, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van werkzaamheden, niet voldoet aan de in België toepasselijke voorwaarden inzake betaling van sociale zekerheidsbijdragen, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van de bepalingen van deze wet.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze gegevensbanken.
Elke onderneming die de gegevensbanken raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de gegevensbanken raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze gegevensbanken is onderworpen aan de naleving van het beleid inzake het gebruik van de gegevensbanken.
Voor bewijsdoeleinden krijgt de onderneming die de gegevensbanken raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de gegevensbanken en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kunnen de databanken niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden uitsluitend voor privédoeleinden doet uitvoeren of overweegt te doen uitvoeren.".
```

### subcontracting-act-2024-05-15 p-2c5f937d295b9ef02b8dfd34 (context by lk-97ef1089-7ae4-4f10-90ef-001d107603b8, lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
Art. 203. In artikel 30bis van voornoemde wet van 27 juni 1969 wordt een paragraaf 7/1 ingevoegd, luidende:
" § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.".
```

### subcontracting-act-2024-05-15 p-2d116f1cb6561a70e0193a9f (cited by lk-97ef1089-7ae4-4f10-90ef-001d107603b8, lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027.
HOOFDSTUK 13. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### subcontracting-act-2024-05-15 p-10b21b47cc5244507bb995d3 (context by lk-97ef1089-7ae4-4f10-90ef-001d107603b8, lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
Art. 205. In artikel 30bis, § 7, vijfde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen bij de wet van 27 april 2007 en gewijzigd bij de wetten van 23 december 2009, 8 december 2013 en 20 juli 2015, worden de volgende wijzigingen aangebracht:
1° in de bepaling onder b) worden de woorden ", met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen," ingevoegd tussen de woorden "iedere aannemer" en de woorden "die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert";
2° de bepaling onder b) wordt aangevuld met de woorden ", met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.".
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-4fb78a9c7236cf39b788a9b8 (cited by lk-97ef1089-7ae4-4f10-90ef-001d107603b8, lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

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
Numac : 2024202958
2 uitvoeringbesluiten
7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen
Gepubliceerd op : 13 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg - Sociale Zekerheid - Economie, KMO, Middenstand en Energie
13 januari 2025
2024206073
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-cd4095fd792ea9057a7199fe (cited by lk-97ef1089-7ae4-4f10-90ef-001d107603b8, lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comité van de Sociale Inlichtingen- en Opsporingsdienst
Gepubliceerd op : 31 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg
31 januari 2025
2024205691
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### social-security-act-1969-fr p-7677ad5d50d6f6ce928fb75b (context by lk-97ef1089-7ae4-4f10-90ef-001d107603b8, lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
L'Office national de sécurité sociale peut accorder une exonération totale des majorations en cas de force majeure ou lorsque le donneur d'ordre et l'entrepreneur ou l'entrepreneur et le sous-traitant n'a pas de dettes sociales au moment de l'application de la majoration.
Le recours contre la décision de l'Office national de sécurité sociale doit, à peine de déchéance, être introduit dans les trois mois de la notification de la décision.
§ 7. Les associés d'une société simple momentanée, d'une société interne ou d'une société simple sont solidairement responsables entre eux pour le paiement des sommes dont la société momentanée, la société interne ou la société simple est redevable en exécution de cet article.
§ 8. Pour les activités visées au § 1er, 1°, l'entrepreneur à qui le donneur d'ordre a fait appel doit, avant de commencer les activités, communiquer, à l'Office national précité, à l'aide de l'application disponible sur le site portail de la sécurité sociale toutes les informations exactes nécessaires destinées à en évaluer la nature et l'importance ainsi qu'à en identifier le donneur d'ordre et, le cas échéant, les sous-traitants, à quelque stade que ce soit. Si, au cours de l'exécution des activités, d'autres sous-traitants interviennent, cet entrepreneur doit en avertir l'Office national précité au préalable. Les données en question sont enregistrées dans une base de données.
A cette fin, chaque sous-traitant, qui fait à son tour appel à un autre sous-traitant, doit préalablement en avertir, par écrit, l'entrepreneur et lui fournir les informations exactes nécessaires destinées à l'Office national précité, telles que définies par le Roi.
L'entrepreneur informe l'Office national précité de la date de début et de fin des travaux. Le Roi définit ce que l'on entend par date de début et de fin des travaux.
De même, lorsque l'intervention d'un sous-traitant, qui avait été déclarée à l'Office national précité, est annulée, l'entrepreneur en informe l'Office national précité.
L'Office national de sécurité sociale est le responsable du traitement visé à l'article 4, 7), du règlement 2016/679 du Parlement européen et du Conseil du 27 avril 2016 relatif à la protection des personnes physiques à l'égard du traitement des données à caractère personnel et à la libre circulation de ces données et abrogeant la directive 95/46/CE (règlement général sur la protection des données) s'agissant du traitement des données identifiées aux alinéas 6 et 7 du présent article pour les finalités identifiées à l'alinéa 8 du présent article.
Les données relatives au donneur d'ordre sont:
- lorsqu'il s'agit d'une entité enregistrée auprès de la Banque-Carrefour des Entreprises, son numéro BCE;
- lorsqu'il s'agit d'une entreprise étrangère établie dans un pays-membre de l'Union européenne le numéro d'identification du pays d'origine ou, à défaut, le nom de l'entreprise, sa forme juridique et son adresse;
- lorsqu'il s'agit d'un particulier, personne physique, un des numéros d'identification visés à l'article 8, § 1er, de la loi du 15 janvier 1990 relative à l'institution et à l'organisation d'une Banque-carrefour de la sécurité sociale ou, à défaut, les nom, prénoms et adresse;
Les données relatives au lieu de travail sont:
- l'adresse du lieu de déménagement ou ses coordonnées GPS;
- l'adresse d'emménagement ou d'entreposage, à défaut ses coordonnées GPS.
Les données relatives aux sous-traitants sont:
- lorsqu'il s'agit d'une entité enregistrée auprès de la Banque-Carrefour des Entreprises, son numéro BCE;
- lorsqu'il s'agit d'une entreprise étrangère établie dans un pays-membre de l'Union européenne le numéro d'identification du pays d'origine ou, à défaut, le nom de l'entreprise, sa forme juridique et son adresse;
- lorsqu'il s'agit d'un particulier, personne physique, un des numéros d'identification visés à l'article 8, § 1er, de la loi du 15 janvier 1990 relative à l'institution et à l'organisation d'une Banque-carrefour de la sécurité sociale ou, à défaut, les nom, prénoms et adresse de celui-ci.
L'enregistrement des données visées au présent paragraphe, a pour finalité d'améliorer la sécurité des personnes physiques, de lutter contre le recours au travail non déclaré et la fraude sociale et de permettre l'application correcte de la responsabilité solidaire et des retenues sur factures visées aux paragraphes 2 à 6 du présent article ainsi que de l'enregistrement des présences.
```

### social-security-act-1969-fr p-ed06699d7ae481a01cdfcdba (cited by lk-97ef1089-7ae4-4f10-90ef-001d107603b8, lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
Au regard des finalités visées à l'alinéa 8, les données à caractère personnel, visées au présent paragraphe, ne sont pas conservées plus longtemps que nécessaire, avec une durée maximale de conservation ne pouvant excéder un an après la prescription de toutes les actions qui relèvent de la compétence du responsable du traitement et, le cas échéant, le paiement intégral de tous les montants y liés.
Sans préjudice de l'application de l'article 14 de la loi du 15 janvier 1990 relative à l'institution et à l'organisation d'une Banque-Carrefour de la Sécurité sociale, les inspecteurs sociaux et les institutions de sécurité sociale peuvent, moyennant une délibération préalable de la chambre sécurité sociale et santé du comité de sécurité de l'information, visée à l'article 41 de la loi précitée, consulter les données reprises dans le système d'enregistrement, les échanger entre eux et les utiliser dans le cadre de l'exercice de leurs missions attribuées en vertu de la loi.
Les inspecteurs sociaux peuvent, de leur propre initiative ou sur demande, communiquer les données visées à l'alinéa précédent à des services d'inspection étrangers.
Le Roi détermine, après avis de l'Autorité de protection des données et par arrêté délibéré en Conseil des ministres, les conditions et les modalités selon lesquelles les données propres de chaque personne physique peuvent être consultées et rectifiées dans la base de données par lui-même/celui-ci.
Le Roi peut, après l'avis de l'Autorité de protection des données, déterminer de quelle manière et à quelles conditions l'Office national de la sécurité sociale doit respecter ses obligations d'information conformément au Chapitre 2 de la loi du 30 juillet 2018 relative à la protection des personnes physiques à l'égard des traitements de données à caractère personnel afin que toutes les personnes soient informées lorsque des données les concernant, sont enregistrées ou qu'il est envisagé de les transmettre à des tiers. Les informations fournies précisent l'identité de l'autorité responsable du traitement des données, le type de données traitées et les motifs d'une telle action.
Ces déclarations sont mises à la disposition des services d'inspection visés à l'article 16, 1°, du Code pénal social, qui le demandent.
§ 9. L'entrepreneur qui ne se conforme pas aux obligations du § 8, alinéa 1er, est redevable à l'Office national précité d'une somme équivalente à 5 pourcent du montant total des activités, non compris la taxe sur la valeur ajoutée, qui n'ont pas été déclarées à l'Office national. La somme qui est réclamée à l'entrepreneur est diminuée à concurrence du montant qui a été payé effectivement à l'Office national par le sous-traitant en application de la disposition de l'alinéa 2.
Le sous-traitant qui ne se conforme pas aux dispositions du § 8, alinéa 2, est redevable à l'Office national d'une somme égale à 5 pourcent du montant total des activités, non compris la taxe sur la valeur ajoutée, qu'il a confiés à son ou à ses sous-traitant(s).
§ 10. Le présent article n'est pas applicable au donneur d'ordre-personne physique qui fait exécuter des travaux visés au § 1er, à des fins strictement privées.
§ 11. Le présent article reste applicable en cas de faillite ou de tout autre concours de créanciers de même qu'en cas de cession, saisie-arrêt, nantissement, dation en paiement ou d'action directe visée à l'article 1.798 du Code Civil.]1
----------
(1)<L 2024-05-15/19, art. 201, 092; En vigueur : 01-01-2027>
Section 3. - Surveillance.
```

### social-security-act-1969-fr p-bfb1029941142701b8ffea48 (context by lk-97ef1089-7ae4-4f10-90ef-001d107603b8, lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
Art. 31.[1 Les infractions aux dispositions de la présente loi et de ses arrêtés d'exécution sont recherchées, constatées et sanctionnées conformément au Code pénal social.
Les inspecteurs sociaux disposent des pouvoirs visés aux articles 23 à 39 du Code pénal social lorsqu'ils agissent d'initiative ou sur demande dans le cadre de leur mission d'information, de conseil et de surveillance relative au respect des dispositions de la présente loi et de ses arrêtés d'exécution.]1
----------
(1)<L 2010-06-06/06, art. 52, 041; En vigueur : 01-07-2011>
```

### rsz-withholding-overview p-df7f2d54dac646ea892253a8 (context by lk-97ef1089-7ae4-4f10-90ef-001d107603b8, lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-withholding-overview p-d1e19cd9b3e9dc0a6018bc3e (cited by lk-97ef1089-7ae4-4f10-90ef-001d107603b8, lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
Verplichting tot inhouding op factuur voor sociale en fiscale schulden
Info
23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten
De uitvoering van bepaalde wettelijke verplichtingen die van toepassing zijn op verhuisactiviteiten, zoals zijn vastgelegd in de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, worden tijdelijk opgeschort.
Deze opschorting heeft betrekking op de verplichtingen inzake:
De ketenaangifte;
De aanwezigheidsregistratie;
De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden.
Bijwerking van de databank 30bis/ter
De bijwerking en de publicatie van het statuut van de verplichting tot inhouding op facturen voor sociale en fiscale schulden voor de maand december 2026 zullen plaatsvinden op 1 januari 2027.
Wij raden u aan om goed op de vervaldata van de aan de Rijksdienst voor Sociale Zekerheid verschuldigde bedragen te letten, gezien de sluitingsperiodes van overheidsinstanties en bankinstellingen.
```

### rsz-withholding-overview p-82748d2754e0597e53edb95b (context by lk-97ef1089-7ae4-4f10-90ef-001d107603b8, lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
Het principe van de verplichting tot inhouding op factuur
Opdrachtgevers, aannemers en onderaannemers die de hieronder beschreven activiteiten (laten) uitvoeren, moeten nagaan of hun (onder)aannemers fiscale schulden (bij de FOD Financiën) of sociale schulden (bij de RSZ, het PDOK/FBZB, en/of het RSVZ) hebben.
Als dat het geval is, moeten zij een bepaald percentage van hun facturen inhouden en storten op de daarvoor bedoelde rekening van de FOD Financiën in het geval van fiscale schulden, of op de daarvoor bedoelde rekening ‘Retenue Sociale Inhoudingen’ in het geval van sociale schulden.
De verplichting tot inhouding op factuur is niet van toepassing op natuurlijke personen die uitsluitend voor privédoeleinden werken laten uitvoeren.
Wij beschouwen als opdrachtgever eenieder die opdracht geeft om tegen een prijs werkzaamheden uit te voeren of te laten uitvoeren.
Wij beschouwen als aannemer eenieder die zich ertoe verbindt om tegen een prijs werken uit te voeren of te laten uitvoeren voor een opdrachtgever, en elke onderaannemer ten opzichte van de daaropvolgende onderaannemer.
```

### social-security-act-1969 p-cec8c37407e9febb72c504eb (context by lk-bce06d57-3c25-4e3b-969a-e6a5c016af1b)

```text
Art. 27bis. [1 De Koning kan, na advies van het Beheerscomité van de voormelde Rijksdienst, bij een besluit vastgesteld na overleg in de Ministerraad, een kwaliteitsbarometer uitwerken voor de erkende sociale secretariaten. Deze is een middel om de kwaliteit te verbeteren van de behandeling van de gegevens en de gegevensuitwisseling met de instellingen van sociale zekerheid, nodig voor een goed beheer van de sociale zekerheid en moet de erkende sociale secretariaten in de mogelijkheid stellen om op een objectieve manier hun eigen prestaties te evalueren in de verschillende domeinen die het voorwerp uitmaken van de deelcontroles van de kwaliteitsbarometer en moet hen toestaan deze te verbeteren voor zover nodig.
Met als doel de correcte werking van de sociale secretariaten te objectiveren, is de barometer opgebouwd uit de volgende soorten deelcontroles :
- stilzwijgerscontroles
- technische controles
- financiële controles
- systeemcontroles op prioritaire anomalieën in de DmfA
- systeemcontroles op niet-prioritaire anomalieën in de DmfA
- crosscontroles.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de concrete inhoud van de deelcontroles bepalen. De technische uitwerking van de controles wordt gedefinieerd door de instellingen die bevoegd zijn voor de inning van de bijdragen.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, een procedure volgens dewelke de resultaten worden medegedeeld aan het sociaal secretariaat en het Beheerscomité van de voornoemde Rijksdienst en bepaalt de gevolgen die hieraan moeten worden gegeven.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de barometer ook geheel of ten dele toepassen op de sociale dienstverrichters, zoals bedoeld in artikel 31ter, § 2, 1°, van de voornoemde wet van 29 juni 1981, met uitzondering van de deelcontrole 3° financiële controles.]1
----------
(1)<Ingevoegd bij W 2009-12-30/01, art. 52, 040; Inwerkingtreding : 20-02-2017 (KB 2017-02-02/12, art. 10)>
Afdeling 2. - Burgerlijke sancties.
```

### social-security-act-1969 p-ce48f8bf9c2ce0e0b4b8a437 (cited by lk-bce06d57-3c25-4e3b-969a-e6a5c016af1b)

```text
Art. 28.<W 2005-12-27/30, art. 82, 026; Inwerkingtreding : 09-01-2006> § 1. De werkgever die de bijdragen niet binnen de door de Koning vastgestelde termijnen stort, is aan de inningorganisme van de socialezekerheidsbijdragen een bijdrageopslag en (een verwijlinterest van 7 pct. verschuldigd, waarvan de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld). <W 2008-06-08/30, art. 43, 1°, 035; Inwerkingtreding : 01-01-2009>
De bijdrageopslag mag evenwel niet meer bedragen dan 10 pct. van de verschuldigde bijdragen (...). <W 2008-06-08/30, art. 43, 2°, 035; Inwerkingtreding : 01-01-2009>
§ 2 De werkgever die de voorschotten van bijdragen niet binnen de door de Koning vastgestelde termijn stort, is aan de inningorganisme van de socialezekerheidsbijdragen een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
§ 3. De Koning bepaalt ook de voorwaarden waaronder de inningorganisme van de socialezekerheidsbijdragen de werkgever vrijstelling of vermindering mag verlenen van de vaste vergoeding, de bijdrageopslag en de verwijlinteresten, voor zover de werkgever zich niet in een van de in artikel 38, § 3octies, eerste lid, van de voornoemde wet van 29 juni 1981 beschreven situaties bevindt.
[1 Het beroep tegen deze beslissing van het inningsorganisme van de socialezekerheidsbijdragen inzake vrijstelling of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 3, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
```

### social-security-act-1969 p-35f772e8f248f90b23f82edb (context by lk-bce06d57-3c25-4e3b-969a-e6a5c016af1b)

```text
Art. 29.<W 2005-12-27/30, art. 82, 026; Inwerkingtreding : 09-01-2006> De werkgever (of de curator) die de aangifte, beoogd bij artikel 21, niet binnen de reglementaire termijnen doet geworden, of die een onvolledige of onjuiste verklaring laat geworden is aan de inningorganisme van de socialezekerheidsbijdragen een vergoeding verschuldigd waarvan het bedrag en de voorwaarden inzake toepassing bij koninklijk besluit worden vastgesteld. <W 2008-12-22/32, art. 93, 1°, 038; Inwerkingtreding : 01-01-2009>
De Koning bepaalt ook de voorwaarden waaronder de inningorganisme van de socialezekerheidsbijdragen aan de werkgever (of de curator) de kwijtschelding of de vermindering van de vergoeding beoogd in het eerste lid kan toekennen, voor zover de werkgever (of de curator) zich niet in een van de in artikel 38, § 3octies, eerste lid, van de voornoemde wet van 29 juni 1981 beschreven situaties bevindt. <W 2008-12-22/32, art. 93, 2° 038; Inwerkingtreding : 01-01-2009>
[1 Het beroep tegen deze beslissing inzake kwijtschelding of vermindering van het inningsorganisme van de socialezekerheidsbijdragen dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 4, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
```

### subcontracting-act-2024-05-15 p-6cf1d3c210e7256c773b1650 (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 79. In artikelen 165 en 166 van hetzelfde Wetboek, worden de woorden ", van niveau 2" vervangen door de woorden "van niveau 3".
```

### subcontracting-act-2024-05-15 p-d57dc85892447f3059d853f3 (cited by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 80. In boek 2, hoofdstuk 3, afdeling 2, van hetzelfde Wetboek, wordt een artikel 166/1 ingevoegd, luidende:
"Art. 166/1. Ecocheques
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die heeft nagelaten de werknemer de ecocheques toe te kennen die hij verschuldigd is, of die heeft nagelaten de ecocheques toe te kennen op de datum waarop dit moet gebeuren.
Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers.".
```

### subcontracting-act-2024-05-15 p-973ace6a12a1f75abfb7d92e (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 81. In boek 2, hoofdstuk 3, afdeling 2, van hetzelfde Wetboek wordt een artikel 166/2 ingevoegd, luidende:
"Art. 166/2. De werkkledij
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, aan de werknemer geen vergoeding voor de levering, het onderhoud of de reiniging van de werkkledij heeft betaald.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.".
```

### subcontracting-act-2024-05-15 p-c879b15785bfd6e695a37a1d (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 44. In artikel 100 van hetzelfde Wetboek worden de woorden "artikel 15" vervangen door de woorden "artikel 15/1" en de woorden "in de procedures met betrekking tot illegale arbeid en sociale fraude" worden vervangen door de woorden "in de procedures met betrekking tot sociale fraude, illegale arbeid, en sociale dumping".
```

### subcontracting-act-2024-05-15 p-d65a1f4731be8238e6669c1e (cited by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De inbreuken bedoeld in Boek 2 worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 10 tot 100 euro.
De sanctie van niveau 2 bestaat uit hetzij een strafrechtelijke geldboete van 50 tot 500 euro, hetzij een administratieve geldboete van 25 tot 250 euro.
De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro.
De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit één van die straffen alleen, hetzij uit een administratieve geldboete van 300 tot 3.500 euro.".
```

### subcontracting-act-2024-05-15 p-ea19893cef3279d9efdff27b (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:
"Art. 101/1. De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: geldboete van minimum vijfhonderd euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; met als maximum tweeduizend euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-395fbfc139c38c2a6c2e9791 (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 20. In artikel 100/13, § 2, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 maart 2012 en vervangen door de wet van 13 mei 2023, worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-ac77a407bfbb15bc1b8b2e39 (cited by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 21. Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het Strafwetboek;
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-7cee2da824e3d15a3b196ba7 (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45 van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.".
```

### social-penal-code-aggravation-act-2025-12-19 p-9d842bef04e5e17bfe606056 (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Verhoging van opdecimes
```

### social-penal-code-aggravation-act-2025-12-19 p-bb94911432f8080c435524d0 (cited by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 2. In artikel 1, eerste en tweede lid, van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd bij de wet van 25 december 2016, wordt het woord "zeventig" telkens vervangen door het woord "negentig".
HOOFDSTUK 3. - Geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
```

### social-penal-code-aggravation-act-2025-12-19 p-44dbff1e5c209965abbb82c7 (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 3. Artikel 110/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:
"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te verhogen van een lager sanctieniveau naar de sanctie van niveau 4.".
```

### social-penal-code-aggravation-act-2025-12-19 p-9cbd76465c29c156a7cc8ea1 (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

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
Dossiernummer : 2025121918
Naar boven
Naar boven
```

### social-penal-code-aggravation-act-2025-12-19 p-896b7e4c44bf199b92deda4b (cited by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Titel
2025009854
19 DECEMBER 2025. - Wet betreffende de verhoging van opdecimes en de verzwaring van de geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
Bron: Sociale Zekerheid
Publicatie: 30 december 2025
Nummer: 2025009854
bladzijde: 98735
Dossiernummer: 2025-12-19/18
Inwerkingtreding : 1 februari 2026
Deze tekst heeft de volgende teksten gewijzigd:
1952030505 2010A09589
```

### social-penal-code-aggravation-act-2025-12-19 p-8b974c2a2c46cc29a7b78252 (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Inhoudstafel
HOOFDSTUK 1. - Voorafgaande bepaling
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-8b17d2484ae1045d3b5bdad1 (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-76e0edef65b72959877512c9 (cited by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 2. In artikel 1 van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd door de wet van 19 december 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
2° in het tweede lid, worden de woorden "wet of van de bijzondere" vervangen door de woorden "wetten en" en worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
3° tussen het tweede en het derde lid wordt er een lid ingevoegd, luidende:
"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-218d4803b037c7e835eeeef3 (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 3. In artikel 32quinquiesdecies, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 10 januari 2007 en vervangen bij de wet van 28 februari 2014 worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
HOOFDSTUK 4. - Wijziging van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-0bb23cd1cacfc6600a04d000 (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-da6e4b6519e4f893e2a7c741 (cited by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 16 maart 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
De Minister van Sociale Zaken,
F. VANDENBROUCKE
De Minister van Justitie,
A. VERLINDEN
De Minister van Socialefraudebestrijding,
R. BEENDERS
De minister van Zelfstandigen,
E. SIMONET
Met 's Lands zegel gezegeld :
De Minister van Justitie,
A. VERLINDEN
_______
Nota
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-058b79be5daa37c466aee68e (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
(1) Kamer van volksvertegenwoordigers
(www.dekamer.be)
Stukken : 56-1373
Integraal Verslag : 10 maart 2026
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Artikel 1.Het bedrag der strafrechtelijke geldboeten uitgesproken door de hoven en rechtbanken krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd, zonder dat die verhoging het juridisch karakter van die boeten wijzigt. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
De hoven en rechtbanken stellen in hun arresten of vonnissen vast, dat de geldboeten ten laste van de beklaagde uitgesproken bij toepassing van het Strafwetboek, [3 wetten en]3 van de bijzondere reglementen, met [3 2,5 opdecimes]3 is verhoogd bij toepassing van deze wet; tevens wordt het uit die verhoging voortvloeiende cijfer vermeld. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
[3 Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.]3
De opdecimes worden terzelfdertijd en door dezelfde middelen als de hoofdsom geïnd, overeenkomstig de wet en het vonnis van veroordeling.
(NOTA : de opdecimes werden in het veleden verhoogd als volgt :
- 190 opdecimes bij W 1952-03-05/30, Inwerkingtreding : 13-04-1952 (oorspronkelijk aantal)
- 290 opdecimes bij W 22-12-1969, art. 1, Inwerkingtreding : 10-01-1970
- 390 opdecimes bij W 25-06-1975, art. 1, Inwerkingtreding : 03-08-1975
- 590 opdecimes bij W 02-07-1981, art. 36, Inwerkingtreding : 08-07-1981
- 790 opdecimes bij W 1989-12-22/31, art. 326, Inwerkingtreding : 09-01-1990
- 890 opdecimes bij W 1991-07-20/30, art. 48, Inwerkingtreding : 11-07-1991
- 990 opdecimes bij W 1996-06-26/30, art. 162, Inwerkingtreding : 10-07-1992
- 1490 opdecimes bij W 1993-12-24/33, art. 1, 1°, Inwerkingtreding : 01-01-1994)
----------
(1)<W 2016-12-25/01, art. 59, 010; Inwerkingtreding : 01-01-2017>
(2)<W 2025-12-19/18, art. 2, 011; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>
```

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### social-penal-code-2010 p-18e6e5f2c74ca7c2aeed4e4a (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 101/3. [1 De gelijkstelling van sancties van het Sociaal Strafwetboek met de straffen van het Strafwetboek
Voor de toepassing van de bepalingen van Boek I van het Strafwetboek worden de straffen van de niveaus 2
en 3 bepaald in artikel 101 gelijkgesteld met een straf van niveau 1 van het Strafwetboek en de straf van niveau 4
wordt gelijkgesteld met een straf van niveau 3 van het Strafwetboek.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 24, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-739c3b86722262f5c7dc1e2f (cited by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 102. Opdeciemen
De opdeciemen bedoeld in artikel 1, eerste lid, van de wet van 5 maart 1952 betreffende de opdeciemen op
strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit
Wetboek.
De bevoegde administratie maakt in haar beslissing melding van de vermenigvuldiging ingevolge de voormelde
wet van 5 maart 1952 en vermeldt het getal dat het gevolg is van deze verhoging.
```

### social-penal-code-2010 p-1fa7b17269a71bb96f79837b (cited by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 103.Vermenigvuldiging van de geldboete
Wanneer de geldboete wordt vermenigvuldigd met het aantal betrokken werknemers, kandidaat-werknemers,
kinderen, [2 stagiairs, zelfstandigen, minderjarigen of sekswerkers]2 geldt de regel zowel voor de strafrechtelijke
als voor de administratieve geldboete.
De vermenigvuldigde geldboete mag niet meer dan het honderdvoud van de maximumgeldboete bedragen.
----------
(1)<W 2013-11-11/03, art. 9, 011; Inwerkingtreding : 01-07-2013>
(2)<W 2024-05-03/26, art. 20, 069; Inwerkingtreding : 01-12-2024>
```

### subcontracting-act-2024-05-15 p-70b20d3fbbe2e189be1bd630 (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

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
Dossiernummer : 2024051519
Naar boven
Naar boven
```

### subcontracting-act-2024-05-15 p-1c1034a374b5e7dd7bf7ee48 (cited by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Titel
2024202958
15 MEI 2024. - Wet houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 21 juni 2024
Nummer: 2024202958
bladzijde: 77739
Dossiernummer: 2024-05-15/19
Inwerkingtreding : 1 juli 2024
Erratum :Publicatie van 19 juli 2024, nummer 2024007195, bladzijde 86567, Erratum. beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2002012847 1981001359 2007002098 2007002099 1967070305 2010009590 1965041207 1981001048 1987012597 1944122850 1978070303 1969062710 2015205102 2010A09589
2 uitvoeringbesluiten
```

### subcontracting-act-2024-05-15 p-c4b939e401c34ba675154bfe (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-code-book-2-introduction-act-2024-02-29 p-14a936265b358b337e8dfd43 (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 118.
<Opgeheven bij W 2026-03-16/08, art. 126, 006; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 5. - Inwerkingtredingsbepaling
```

### criminal-code-book-2-introduction-act-2024-02-29 p-ce2ef0664a868b7435acb04e (cited by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1.
----------
(1)<W 2026-03-30/01, art. 253, 004; Inwerkingtreding : 03-04-2026>
```

### criminal-code-book-2-introduction-act-2024-02-29 p-9bc665e10ac9ddfedf6f95ac (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3518 (2023-2024) Integraal verslag: 22 februari 2024
```

### social-penal-code-2010 p-33834809459aa3876bca6877 (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 104. Burgerrechtelijke aansprakelijkheid voor de betaling van de strafrechtelijk geldboete
De werkgever is burgerrechtelijk aansprakelijk voor de betaling van de strafrechtelijke geldboeten waartoe zijn
aangestelden of lasthebbers zijn veroordeeld.
```

### social-security-act-1969 p-e6cfced2d1f894c91208feea (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Tekst
HOOFDSTUK I. - [1 Definities en toepassingsgebied]1
----------
(1)<W 2016-07-10/03, art. 2, 062; Inwerkingtreding : 01-01-2017>
```

### social-security-act-1969 p-fe024510a0909936d99ca467 (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Artikel 1.§ 1. Deze wet vindt toepassing op de werknemers en de werkgevers die door een arbeidsovereenkomst zijn verbonden.
Voor de toepassing van deze wet worden gelijkgesteld:
1° met werknemers:
a) de [1 leerlingen]1;
b) de personen tot wie de Koning deze toepassing in uitvoering van artikel 2, § 1, 1°, uitbreidt;
2° met werkgevers:
a) de personen die [1 leerlingen]1 tewerkstellen;
b) de personen die door de Koning zijn aangewezen bij toepassing van artikel 2, § 1, 1°.
[1 De Koning bepaalt wat onder leerlingen moet worden verstaan.]1
[2 Voor de toepassing van deze wet wordt onder "provinciale en plaatselijke besturen" verstaan :
- de provincies;
- de openbare instellingen die van de provincies afhangen;
- de gemeenten;
- de openbare instellingen die afhangen van de gemeenten;
- de verenigingen van gemeenten;
- de OCMW's;
- de verenigingen van OCMW's;
- de openbare instellingen die afhangen van de OCMW's;
- de agglomeraties en federaties van gemeenten;
- de openbare instellingen die afhangen van de agglomeraties en van de federaties van gemeenten;
```

### social-security-act-1969 p-a7e18fd24956c6c51363b5c3 (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
- de lokale politiezones, opgericht op basis van de wet van 7 december 1998 tot organisatie van een geïntegreerde politiedienst, gestructureerd op twee niveaus;
- de hulpverleningszones opgericht op basis van de wet van 15 mei 2007 betreffende de civiele veiligheid;
- de Franse Gemeenschapscommissie en de Vlaamse Gemeenschapscommissie [5 , met uitzondering van hun vergaderingen bedoeld in artikel 60 van de bijzondere wet van 12 januari 1989 met betrekking tot de Brusselse Instellingen]5;
- de gewestelijke economische instellingen bedoeld in de hoofdstukken II en III van de kaderwet van 15 juli 1970 houdende organisatie van de planning en economische decentralisatie, gewijzigd bij het decreet van 25 mei 1983 van de Waalse Gewestraad, de ordonnantie van 20 mei 1999 van het Brussels Hoofdstedelijk Gewest en het decreet van de Vlaamse Raad van 27 juni 1985;
- "Net Brussel, Gewestelijk Agentschap voor Netheid";
- de "Brusselse Hoofdstedelijke Dienst voor Brandbestrijding en Dringende Medische Hulp";
- de verenigingen van meerdere hierboven vermelde instellingen;
- de vzw "Vlaamse Operastichting" voor de personeelsleden die vast benoemd waren bij de Intercommunale "Opera voor Vlaanderen" en met behoud van hun statuut zijn overgenomen.
Voor de toepassing van deze wet wordt verstaan onder :
- het "Beheerscomité" : het Beheerscomité bedoeld in artikel 4ter, § 1, van de wet van 25 april 1963 betreffende het beheer van de instellingen van openbaar nut voor sociale zekerheid en sociale voorzorg, zoals gewijzigd bij artikel 38;
- het "Beheerscomité van de Sociale Zekerheid" : het Beheerscomité bedoeld in artikel 4ter, § 2 van voormelde wet van 25 april 1963.]2
§ 2. Deze wet vindt geen toepassing op personen die vallen onder de regelingen betreffende de sociale zekerheid van:
1° (opgeheven) <W 2002-12-24/31, art. 149, 020; Inwerkingtreding : 01-01-2003>
2° zeelieden ter koopvaardij.
§ 3. (Deze wet vindt evenmin toepassing op de door privé personen ingerichte of tot de openbare sector behorende verplegingsinstellingen, diensten voor school- en beroepsoriëntering, psycho-medisch-sociale centra en diensten voor medisch schooltoezicht, alsmede de geneesheren die zij tewerkstellen, indien deze geneesheren eveneens onder de toepassing van het sociaal statuut der zelfstandigen vallen (en indien volledige bijdragen aan dit stelsel verschuldigd zijn krachtens artikel 12, § 1, van het koninklijke besluit nr 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen) wegens de uitoefening van de geneeskunde buiten die instellingen, diensten of centra, tenzij zij in die instellingen, diensten of centra, uitsluitend met een vast loon worden betaald.) <W 05-01-1976, art. 106> <W 1989-12-22/31, art. 4, 005; Inwerkingtreding : 09-01-1990>
[4 § 4. Deze wet is evenmin van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet.]4
----------
(1)<W 2014-05-15/02, art. 24, 056; Inwerkingtreding : 01-07-2015>
(2)<W 2016-07-10/03, art. 3, 062; Inwerkingtreding : 01-01-2017>
(3)<W 2018-07-18/03, art. 29, 070; Inwerkingtreding : 20-02-2018>
```

### social-security-act-1969 p-feac0d03323e0caa0d8c9ae8 (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
(4)<W 2020-12-24/08, art. 45, 078; Inwerkingtreding : 01-01-2021>
(5)<W 2021-12-09/08, art. 1, 079; Inwerkingtreding : 27-12-2021>
```

### social-security-act-1969 p-a1cb29c9029b47b6918367b5 (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 1quater. [1 § 1. De houders van een vergunning van "eliterenner met contract", door de Koninklijke Belgische Wielrijdersbond afgeleverd, worden geacht verbonden te zijn door een arbeidsovereenkomst voor bedienden voor de toepassing van deze wet.
§ 2. De Koninklijke Belgische Wielrijdersbond wordt, voor de toepassing van deze wet, geacht de werkgever te zijn van de in dit artikel vermelde personen.
De Koninklijke Belgische Wielrijdersbond maakt het afleveren van een vergunning afhankelijk van het afleveren van een waarborg door derden ten belope van de bijdrage die door de Koninklijke Belgische Wielrijdersbond als werkgever betaald moet worden, verhoogd met de beheerskosten.
De last die uit de toepassing van deze wet volgt voor de werkgever, mag rechtstreeks noch onrechtstreeks afgewenteld worden op de werknemers, inzonderheid door het verhogen van de prijs der vergunning.
§ 3. Voor de berekening van de bijdragen aan de Rijksdienst voor Sociale Zekerheid, worden alle dagen die begrepen zijn in de periode van geldigheid van de vergunning als arbeidsdagen beschouwd, behoudens de dagen die begrepen zijn in de periodes gedekt door vergoedingen uitgekeerd bij toepassing van de verplichte ziekte- en invaliditeitsverzekering of door vergoedingen wegens tijdelijke arbeidsongeschiktheid toegekend ingevolge de wetgeving op de arbeidsongevallen.]1
----------
(1)<Ingevoegd bij W 2021-12-27/01, art. 131, 080; Inwerkingtreding : 01-01-2022>
```

### social-security-act-1969 p-e83c0dd31932819cba7558be (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 2.§ 1. De Koning kan, bij in Ministerraad overlegd besluit, en na het advies van de Nationale Arbeidsraad te hebben ingewonnen:
1° onder de voorwaarden die Hij bepaalt, de toepassing van deze wet uitbreiden tot de personen die, zonder door een arbeidsovereenkomst te zijn verbonden, tegen loon arbeidsprestaties onder het gezag van een ander persoon verrichten of die een arbeid verrichten in gelijkaardige voorwaarden, als die van een arbeidsovereenkomst; alsdan wijst de Koning de persoon aan die als werkgever wordt beschouwd;
2° voor zekere categorieën werknemers die Hij bepaalt, de toepassing van deze wet tot een of meer van de bij artikel 5 opgesomde regelingen beperken;
3° voor zekere categorieën werknemers die Hij bepaalt, de bijzondere toepassingsmodaliteiten vastleggen, waarbij van zekere bepalingen van deze wet wordt afgeweken [1 , in dit geval kan Hij voor de werkgevers en de gebruikers van voormelde werknemers ook in bijzondere toepassingsmodaliteiten voorzien, waarbij van zekere bepalingen van deze wet wordt afgeweken]1 ;
4° onder de voorwaarden die Hij bepaalt, aan de toepassing van deze wet onttrekken de categorieën van werknemers, tewerkgesteld aan een arbeid die voor hen een bijkomstige betrekking is of die wezenlijk van korte duur is, evenals de werkgevers uit hoofde van de tewerkstelling van die werknemers.
§ 2. Wanneer de Koning gebruik maakt van de bevoegdheden welke Hem bij § 1, 1° en 2° worden opgedragen, breidt Hij bij hetzelfde besluit het toepassingsgebied uit van die regelingen bij artikel 5 opgesomd, waarvan Hij het genot tot de nieuwe verzekeringsplichtigen wil uitbreiden.
----------
(1)<W 2013-11-11/01, art. 2, 048; Inwerkingtreding : 01-10-2013>
```

### social-security-act-1969 p-0aebb1c26b50c28193ee1e49 (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 2/1.
<Opgeheven bij W 2023-11-08/01, art. 2, 089; Inwerkingtreding : 01-07-2023>
```

### rsz-royal-decree-1969 p-a11574d2149afa86f0c4430f (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
(2)<KB 2010-09-03/08, art. 2, 149; Inwerkingtreding : 08-10-2010>
(3)<KB 2017-03-06/05, art. 1, 188; Inwerkingtreding : 31-03-2017>
(4)<KB 2021-05-20/08, art. 1, 219; Inwerkingtreding : 01-01-2021>
(5)<KB 2021-12-23/09, art. 1, 224; Inwerkingtreding : 01-01-2022>
(6)<KB 2022-02-14/05, art. 1, 228; Inwerkingtreding : 01-01-2022>
(7)<KB 2022-08-31/03, art. 1, 233; Inwerkingtreding : 01-10-2022>
(8)<KB 2023-03-13/03, art. 29, 243; Inwerkingtreding : 01-01-2024>
```

### rsz-royal-decree-1969 p-e7ec5903e267bdeccab0c18c (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 17bis.[1 § 1. [4 Aan de toepassing van de wet worden onttrokken, de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor tewerkstelling van studenten, bedoeld bij titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gedurende [7 650]7 aangegeven uren studentenarbeid per kalenderjaar gedurende de periodes van niet verplichte aanwezigheid in de onderwijsinstellingen en op voorwaarde dat hun werkgevers hen hebben aangegeven overeenkomstig artikel 7 van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.]4
§ 2. [5 Worden eveneens aan de toepassing van de wet onttrokken, de studenten die de voorwaarden vervullen bedoeld in § 1 en aan de toepassing van de wet onttrokken werden met toepassing van artikel 17 op voorwaarde dat ze, tijdens hetzelfde kalenderjaar, maximum 190 uren werken in een tewerkstelling bedoeld in artikel 17 en maximum [7 650]7 uren in een tewerkstelling bedoeld in § 1. De driemaandelijkse maxima van artikel 17, § 1, derde lid, zijn van toepassing.]5
§ 3. [4 Bij een overschrijding van het maximum aantal arbeidsuren, zoals gespecifieerd in § 1, zijn de student en de werkgever bij wie hij tewerkgesteld is op het moment van de overschrijding, onderworpen aan de wet vanaf het [7 651e]7 uur van tewerkstelling voor zover de werkgever de student correct heeft aangegeven overeenkomstig artikel 7 van het voornoemde besluit van 5 november 2002.]4]1
[6 § 4. [7 ...]7]6
----------
(1)<KB 2011-09-12/19, art. 1, 151; Inwerkingtreding : 01-01-2012>
(4)<KB 2016-12-13/02, art. 1, 185; Inwerkingtreding : 01-01-2017>
(5)<KB 2021-12-23/09, art. 2, 224; Inwerkingtreding : 01-01-2022>
(6)<KB 2022-12-19/07, art. 1, 237; Inwerkingtreding : 01-01-2023>
(7)<W 2025-04-10/12, art. 2, 254; Inwerkingtreding : 01-01-2025>
```

### rsz-royal-decree-1969 p-698cba040adab6341618b842 (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 17ter. <KB 1994-04-11/44, art. 1, 055; Inwerkingtreding : 01-01-1994> (§ 1. Aan de toepassing van de wet worden onttrokken de werknemers die tewerkgesteld zijn bij :
1° het aanleggen van hopplanten en het plukken van hop,
2° het plukken van tabak,
3° het kuisen en sorteren van teenwilgen,
en die manuele en occasionele arbeid verrichten voor zover deze tewerkstelling in de loop van een kalenderjaar vijfentwintig arbeidsdagen niet overschrijdt en deze werknemers niet aan de wet onderworpen zijn of geweest zijn om reden van een activiteit in dezelfde sectoren in de loop van datzelfde kalenderjaar, evenals de werkgevers uit hoofde van de tewerkstelling van die werknemers.
De periodes waarin de tewerkstelling zonder onderwerping aan de wet zoals bedoeld in vorig lid kan gebeuren, worden voor ieder van de betrokken sectoren als volgt vastgesteld :
- aanleggen en plukken van hop : respectievelijk vanaf 1 april tot 1 juni en vanaf 25 augustus tot 10 oktober, voor zover deze tewerkstelling in de loop van de eerstgenoemde periode acht arbeidsdagen niet overschrijdt;
- plukken van tabak : vanaf 10 juli tot 10 september;
- kuisen en sorteren van teenwilgen : vanaf 1 januari tot 28 februari en vanaf 5 november tot 31 december.) <KB 1999-02-15/37, art. 1, 080; Inwerkingtreding : 01-04-1999>
§ 2. Van 1 januari 1994 tot 30 juni 1994 worden eveneens onttrokken aan de toepassing van de wet, de werknemers die tewerkgesteld worden bij een werkgever die ressorteert onder het Paritair Comité voor het tuinbouwbedrijf en dit in het kader van een seizoen- of gelegenheidsgebonden piekperiode die vijfentwintig dagen per jaar niet mag overschrijden, evenals hun werkgever.
Deze onttrekking aan onderwerping geldt uitsluitend voor het seizoen- of gelegenheidspersoneel dat niet als regelmatig werknemer in de land- of tuinbouwsector tewerkgesteld is en voor zover de tewerkstelling bij één of meerdere werkgevers die ressorteren onder het Paritair Comité voor het tuinbedrijf per kalenderjaar niet meer bedraagt dan vijfentwintig arbeidsdagen.
De werkgever die zich op deze onttrekking beroept, moet de bij hem in dit verband tewerkgestelde werknemers vermelden in het enig sociaal document in het tuinbouwbedrijf, bedoeld in het koninklijk besluit van 30 december 1991 tot instelling van een enig sociaal document in het tuinbouwbedrijf.
Op eenvoudige aanvraag van de Rijksdienst voor sociale zekerheid aan de werkgever moeten, desgevallend schriftelijk, de gegevens vermeld in het enig sociaal document hem medegedeeld worden.
De werkgever die het enig sociaal document niet of niet volledig bijhoudt voor de bij hem in het raam van dit artikel tewerkgestelde werknemers, verliest het voordeel van de onttrekking.
```

### rsz-royal-decree-1969 p-1bb61bc59121d1554434762b (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 3bis.<KB 2003-03-26/61, art. 1, 116; Inwerkingtreding : 01-07-2003> De toepassing van de wet wordt verruimd tot de gerechtigden op een doctoraatsbeurs, die in toepassing van de fiscale wetgeving vrijgesteld is van belasting, en tot de gerechtigden op een postdoctoraatsbeurs, voor zover de doctoraats- of postdoctoraatsbeurs toegekend wordt door een door private personen ingerichte universitaire instelling, bedoeld bij artikel 1 van het decreet van de Franse Gemeenschap van 5 september 1994 tot regeling van de universitaire studies en de academische graden of bij artikel 3 van het decreet van de Vlaamse Gemeenschap van 12 juni 1991 betreffende de universiteiten in de Vlaamse Gemeenschap; deze instelling wordt beschouwd als hun werkgever.
[2 Wat betreft de doctoraatsbeurs of de postdoctoraatsbeurs, die aan bovenvermelde voorwaarden voldoet, maar die toegekend wordt aan personen die niet in aanmerking komen voor de toepassing van de Europese verordeningen betreffende de sociale zekerheid, noch voor de toepassing van de internationale overeenkomsten inzake sociale zekerheid waar België door gebonden is, wordt de toepassing van de wet beperkt tot de regeling inzake verplichte verzekering tegen ziekte en invaliditeit, sector van de geneeskundige verzorging en uitkeringen, en tot de regeling betreffende de jaarlijkse vakantie van de werknemers.]2
----------
(1)<KB 2014-04-28/13, art. 1, 173; Inwerkingtreding : 01-01-2015>
(2)<KB 2022-10-07/12, art. 5, 234; Inwerkingtreding : 01-01-2021>
```

### rsz-royal-decree-1969 p-5a267ed9c0bc49212df1983b (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 4.[1 De toepassing van de wet wordt beperkt tot de regeling betreffende de jaarlijkse vakantie van de werknemers, wat de leerlingen betreft, en dit tot 31 december van het jaar waarin ze de leeftijd van achttien jaar bereiken.]1
----------
(1)<KB 2014-06-29/21, art. 2, 176; Inwerkingtreding : 01-07-2015. Zie ook art. 3>
```

### rsz-royal-decree-1969 p-ec942b7da81af09616be6777 (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 5.
<Opgeheven bij KB 2014-07-13/04, art. 2, 172; Inwerkingtreding : 01-10-2014>
```

### rsz-royal-decree-1969 p-f6f8a621b9d2a6b068702a36 (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 15bis.<KB 2007-06-03/32, art. 2, 136; Inwerkingtreding : onbepaald en uiterlijke op : 01-07-2009>> De toepassing van de wet wordt verruimd wat betreft de regeling voor verplichte verzekering tegen ziekte en invaliditeit, sector van de geneeskundige verzorging en sector uitkeringen [2 ...]2 tot de volgende personen :
1° de geneesheren in opleiding tot geneesheer-specialist, in het raam van de regelen bepaald ter uitvoering van artikel 153, § 4, van de wet van 9 augustus 1963 tot instelling en organisatie van een regeling voor verplichte ziekte- en invaliditeitsverzekering, alsmede tot de verplegingsinstellingen waar de opleiding wordt gevolgd;
2° de geneesheren in opleiding tot huisarts, [1 alsmede tot de coördinatiecentra voor de opleiding in de huisartsgeneeskunde via dewelke deze geneesheren in opleiding tot huisarts hun opleiding volgen]1.
[2 ...]2.
----------
(1)<KB 2009-07-17/06, art. 1, 144; Inwerkingtreding : 01-07-2009>
(2)<KB 2014-04-28/13, art. 10, 173; Inwerkingtreding : 01-01-2015>
Afdeling 3. _ Uitsluitingen.
```

### rsz-royal-decree-1969 p-dee9fd1eab471f384e1abc6b (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 16.<KB 1987-08-24/30, art. 1, 018; Inwerkingtreding : 01-10-1987> Aan de toepassing van de wet worden onttrokken, de werknemers die occasionele arbeid verrichten, evenals de werkgevers uit hoofde van de tewerkstelling van die werknemers.
[1 Wordt beschouwd als occasionele arbeid, de activiteit of activiteiten verricht ten behoeve van het huishouden van de werkgever of zijn gezin, met uitzondering van manuele huishoudelijke activiteiten, voor zover de werknemer deze occasionele activiteiten binnen deze huishouding niet beroepsmatig en geregeld ontplooit en voor zover de activiteiten niet meer dan acht uur per week bij één of meerdere werkgevers bedragen.]1
----------
(1)<KB 2014-07-13/04, art. 1, 172; Inwerkingtreding : 01-10-2014>
```

### rsz-royal-decree-1969 p-2a6f55279e40b70f33866d67 (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 16bis. <Ingevoegd bij KB 1999-06-13/53, art. 1; Inwerkingtreding : 01-01-2000> Aan de toepassing van de wet worden onttrokken de werknemers die arbeidsprestaties verrichten in het kader van een PWA-arbeidsovereenkomst, bedoeld in de wet van 7 april 1999 betreffende de PWA-arbeidsovereenkomst, evenals de werkgevers uit hoofde van hun tewerkstelling van die werknemers.
```

### rsz-royal-decree-1969 p-eead89272e228e6c6b0d3644 (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867; excerpt; retrieve the complete passage with source.passages)

```text
Art. 17.<KB 1985-08-02/42, art. 1, 006> (§ 1. Aan de toepassing van de wet worden onttrokken voor zover de bedoelde betrekking in de loop van een kalenderjaar 25 arbeidsdagen niet overschrijdt bij één of meer werkgevers :) <KB 1987-11-19/31, art. 1, 020; Inwerkingtreding : 01-10-1987>
1° (het Rijk, de Gemeenschappen, de Gewesten, de bij de Rijksdienst voor sociale zekerheid [3 ...]3 aangesloten provinciale en plaatselijke overheidsdiensten, en de personen die zij tewerkstellen in een betrekking die arbeidsprestaties meebrengt, verricht) : <KB 1997-08-08/12, art. 1, 1°, 073; Inwerkingtreding : 01-07-1997>
a) als verantwoordelijk leider, beheerder, huismeester, monitor of adjunct-monitor in de cyclussen voor vakantiesport tijdens de schoolvakanties, de vrije dagen of de gedeelten in het onderwijs, of als animator van socio-culturele en sportactiviteiten tijdens de vrije dagen of daggedeelten in het onderwijs.
b) bij wijze van inleiding, aanschouwelijke voordracht of lezing, die plaats hebben na 16 u 30 of tijdens de vrije dagen of daggedeelten in het onderwijs.
2° de [1 Vlaamse Radio- en Televisieomroep (VRT)]1, de "Radio-Télévision culturelle francaise" (R.T.B.F.) en de "Belgische Rundfunk- und Fernsehnzentrum (B.R.F.)" alsmede de personen die, in hun organiek personeelskader opgenomen, daarenboven in hoedanigheid van artiest tewerkgesteld worden;
3° (het Rijk, de Gemeenschappen, de Gewesten, de provinciale en plaatselijke besturen, evenals de werkgevers georganiseerd als vereniging zonder winstoogmerk of vennootschap met een sociaal oogmerk waarvan de statuten bepalen dat de vennoten geen vermogensvoordeel nastreven, die vakantiekolonies, speelpleinen en sportkampen inrichten en de personen die zij als beheerder, huismeester, monitor of bewaker, alléén tijdens de schoolvakanties tewerkstellen); <KB 1997-08-08/12, art. 1, 2°, 073; Inwerkingtreding : 01-07-1997>
4° [5 de door de bevoegde overheden erkende organisaties of organisaties die aangesloten zijn bij een erkende koepelorganisatie en die tot taak hebben socio-culturele vorming en/of sportinitiatie en/of sportactiviteiten te verstrekken, en de personen die buiten hun werk- of schooluren of tijdens de schoolvakanties door deze organisaties worden tewerkgesteld als animator, leider, monitor, coördinator, sporttrainer, sportlesgever, sportcoach, jeugdsportcoördinator, terreinverzorgers-materiaalmeester, lesgever, coach, procesbegeleider en de organisaties van de door de bevoegde overheden erkende amateurkunsten-sector of organisaties die aangesloten zijn bij een erkende koepelorganisatie, die personen tewerkstellen als artistiek
[... 547 characters]
. <KB 1991-02-15/31, art. 8, 035; Inwerkingtreding : 17-03-1991>
(6° De inrichters van sportmanifestaties en de personen die zij uitsluitend op de dag van deze manifestaties tewerkstellen. Deze bepaling vindt geen toepassing op de [6 personen die de verplichting aangaan zich voor te bereiden op of deel te nemen aan een sportcompetitie of -exhibitie onder het gezag van een ander persoon tegen loon in toepassing van de wet van 24 februari 1978 betreffende de betaalde sportbeoefenaars of van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten of op de houders van een vergunning van "eliterenner met contract" afgeleverd door de Koninklijke Belgische Wielrijdersbond]6;)
[5 7° de organisatoren van socioculturele manifestaties en de personen die ze tewerkstellen voor maximaal 32 uren, te spreiden volgens de behoeften op de dag van het evenement en 3 dagen voor of na het evenement, met uitsluiting van artistieke prestaties die al worden gedekt of in aanmerking komen voor de forfaitaire onkostenvergoeding in de zin van artikel 1bis, § 3, tweede lid, van de wet of bedoeld in artikel 17sexies van dit besluit.]5 <KB 1987-11-19/31, art. 1, 020; Inwerkingtreding : 01-10-1987>
[4 In afwijking van het eerste lid worden voor het jaar 2021 de werkgevers en de werknemers bedoeld in 1°, 3°, 4° en 5° van het eerste lid onttrokken aan de toepassing van de wet, voor zover de betrekking in de loop van het kalenderjaar niet meer dan 50 werkdagen overschrijdt, bij één of meer werkgevers.]4
[5 In afwijking van het eerste lid, worden de werkgevers en de werknemers bedoeld in 1° en 3° tot en met 7° van het eerste lid onttrokken aan de toepassing van de wet, voor zover de bedoelde betrekking in de loop van een kalenderjaar niet meer dan:
1° 300 uren overschrijdt, met een kwartaalplafond overeenstemmend met 190 uren tijdens het derde kwartaal en 100 uren voor de andere kwartalen van hetzelfde kalenderjaar, bij één of meer werkgevers voor activiteiten die onder het toepassingsgebied van dit artikel vallen;
2° In afwijking van de bepaling onder 1°, 450 uren overschrijdt, met een kwartaalplafond overeenstemmend met 285 uren tijdens het derde kwartaal en 150 uren voor de andere kwartalen van hetzelfde kalenderjaar, bij één of meer werkgevers voor de activiteiten die verband houden met de sportinitiatie of sportactiviteiten die onder het toepassingsgebied van dit artikel vallen.
De in het derde lid vastgestelde maxima kunnen gecumuleerd worden zonder evenwel de maxima bedoeld in het derde lid, 2° te overschrijden.
Indien één van de in het derde en vierde lid vastgestelde maxima wordt overschreden, vallen alle gewerkte arbeidsuren bij de werkgever bij wie de overschrijding zich voordoet, onder de toepassing van de wet, voor alle vergoedingen die dezelfde werkgever gedurende het kalenderjaar aan de werknemer heeft betaald. Deze bepaling is eveneens van toepassing op de in artikel 17bis van dit besluit bedoelde werknemers, indien het in artikel 17bis, § 2, bedoelde jaarlijkse maximum van 190 uren en/of de in het derde lid van dit artikel bedoelde driemaandelijkse maxima worden overschreden.]5
[5 § 1/1. Het leveren van prestaties in de context van dit artikel, is niet toegestaan indien de werkgever en de betrokken werknemer door een arbeidsovereenkomst, een statutaire aanstelling of een aannemingsovereenkomst waren verbonden gedurende de periode van een jaar voorafgaand aan het begin van de prestaties.
Het leveren van prestaties in de context van dit artikel is evenmin toegestaan indien de werknemer werd tewerkgesteld door de werkgever in het kader van een overeenkomst gesloten in toepassing van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
Het verbod bepaald in het eerste en het tweede lid is nie
[... 676 characters after]
```

### rsz-royal-decree-1969 p-27ffd6e583844bf4c8371f00 (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Het verbod bedoeld in het eerste en tweede lid is niet van toepassing op personen bedoeld in § 1, eerste lid, 2°, van dit artikel.]5
[7 Het verbod bedoeld in het eerste en tweede lid is niet van toepassing op personen die een arbeidsovereenkomst of een overeenkomst voor het verrichten van diensten hebben gesloten via een Sociaal Bureau voor Kunstenaars tussen 31 december 2020 en 1 oktober 2022. Deze bepaling is van toepassing op de in het kader van deze overeenkomst geleverde prestaties tot en met 30 september 2023.]7
[8 § 1/2. Het uitoefenen van activiteiten in toepassing van § 1, eerste lid, 4° en 7°, is niet toegestaan wanneer:
1° de uitvoerder gedurende hetzelfde kalenderjaar voor dezelfde werkgever (of opdrachtgever) activiteiten uitoefent die op grond van artikel 17sexies zijn vrijgesteld van de toepassing van de wet, tenzij de uitvoerder en de opdrachtgever het bewijs leveren van het verschil in de aard van de activiteiten tussen de verschillende activiteiten
2° de uitvoerder op dezelfde dag voor dezelfde werkgever (of opdrachtgever) activiteiten uitoefent die op grond van artikel 17sexies zijn vrijgesteld van de toepassing van de wet, tenzij de uitvoerder en de opdrachtgever het bewijs leveren van het verschil in de aard van de prestaties tussen de verschillende activiteiten.]8
§ 2. [1 Dit artikel is alleen toepasselijk zo de werkgever vóór elke tewerkstelling ervan aangifte doet bij de [3 Rijksdienst voor Sociale Zekerheid]3.]1
[1 Tweede lid opgeheven.]1
[2 § 3. [3 De aangifte van tewerkstelling bedoeld in paragraaf 2, moet door de werkgever voorafgaand aan elke dag van tewerkstelling afzonderlijk gebeuren langs elektronische weg, onder de vorm en volgens de bepalingen van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels]3.
[5 In afwijking van het eerste lid, betreffende de werkgevers en de werknemers bedoeld in § 1, eerste lid, 1° en 3° tot en met 7°, moet de aangifte zoals bedoeld in § 2 van het aantal uren dat de werknemer tewerkgesteld zal worden voorafgaandelijk per tewerkstelling door de werkgever gebeuren langs elektronische weg, onder de vorm en volgens de bepalingen van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.]5
§ 4. [3 ...]3;
§ 5. [3 ...]3.
§ 6. [3 ...]3.
§ 7. De werkgever dient de werknemer op de hoogte te stellen van de aangifte en de inhoud ervan. Dit kan gebeuren op welke wijze ook. De bewijslast berust bij de werkgever.
§ 8. [3 ...]3.
§ 9. [3 ...]3.]2
[5 § 10. Voor de werknemer die, in het kader van een in dit artikel bedoelde betrekking, meer dan 190 arbeidsuren gepresteerd heeft en vervolgens is aangeworven in het kader van een studentenarbeidsovereenkomst als bedoeld in titel VII van de voornoemde wet van 3 juli 1978, wordt het aantal uren studentenarbeid, verminderd met de uren die de voornoemde 190 uren overschrijden.
§ 11. Voor de toepassing van dit artikel wordt onder "arbeidsdagen" verstaan een dag van 8 uren.
Op de aangifte zoals bedoeld in § 2 wordt ieder begonnen uur aangegeven als een volledig uur.]5
----------
(1)<KB 2010-09-03/08, art. 1, 149; Inwerkingtreding : 08-10-2010>
```

### social-security-act-1969 p-46dd4b219708563ffe8f0b0e (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 1bis.[1 § 1. Deze wet vindt eveneens toepassing op de personen die over een kunstwerkattest beschikken of reeds beschikt hebben, en die omdat ze niet door een arbeidsovereenkomst kunnen zijn verbonden omdat het element "gezag" ontbreekt voor het bestaan van de overeenkomst in de zin van de artikelen 2, 3 en 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, tegen betaling van een loon en in opdracht van een natuurlijke persoon of rechtspersoon activiteiten verrichten zoals bedoeld in artikel 7, § 4, van de wet van xxx tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers.
In dat geval wordt de opdrachtgever als de werkgever beschouwd en moet hij de verplichtingen bedoeld in de artikelen 21 en volgende naleven, alsook de verplichting om een vergoeding te voorzien die gelijk is of hoger dan het loon waarop een werknemer voor eenzelfde functie bij dezelfde opdrachtgever recht zou hebben gehad, en in elk geval minstens gelijk aan het gewaarborgd gemiddeld minimum maandinkomen zoals bepaald in de collectieve arbeidsovereenkomst nr. 43.
§ 2. De kunstwerker maakt enkel gebruik van deze bepaling indien hij vrijwillig kiest voor de toepassing ervan in zijn professionele relaties met een opdrachtgever.
§ 3. Deze bepaling vindt geen toepassing wanneer de persoon de activiteit verricht ter gelegenheid van gebeurtenissen in zijn familiekring.
§ 4. De eerste paragraaf is niet van toepassing op de personen die de activiteiten verrichten in het kader van de rechtspersoon waarvan ze mandataris zijn, zoals bedoeld in artikel 3, § 1, vierde en vijfde lid, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen.
§ 5. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad en na het advies van de Nationale Arbeidsraad te hebben ingewonnen, de voorwaarden onder welke § 1 niet van toepassing is op personen die activiteiten verrichten, zoals bedoeld in artikel 7, § 4, van de wet van xxx tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers, met uitsluiting van artistiek-technische en artistiek-ondersteunende activiteiten, waarvoor zij enkel onkostenvergoedingen bepaald in hetzelfde besluit ontvangen.]1
----------
(1)<W 2022-12-16/09, art. 18, 091; Inwerkingtreding : 01-01-2024>
```

### association-work-act-2020-12-24 p-3945f685b62929a9bd8a72cf (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867, lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Art. 71. De regelgeving in deze wet valt onder de toepassing van de de-minimissteun zoals vervat in Verordening (EU) 1407/2013 van de Europese Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de-minimissteun en de eventuele latere wijzigingen van deze verordening.
De toekenning van de regeling als bedoeld in deze wet is verbonden aan de voorwaarde dat de organisatie de verbintenis aangaat dat ze het plafond vermeld in de Verordening (EU) 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de de-minimissteun, niet zal overschrijden.
```

### association-work-act-2020-12-24 p-e54550060ba14eee90adb94c (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867, lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Art. 72.Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021.
[1 In afwijking van het eerste lid, treden de artikelen 60 tot 66 in werking op 1 januari 2021 en zijn ze]1 van toepassing op de vanaf 1 januari 2021 behaalde of verkregen inkomsten.
[1 In afwijking van het eerste lid, treden de artikelen 67 en 68 in werking op 1 januari 2021.]1
In afwijking van het eerste en tweede lid :
- heeft artikel 64, 1°, uitwerking op de vanaf 1 juli 2016 betaalde of toegekende inkomsten;
- heeft artikel 64, 2°, uitwerking op de inkomsten die zijn verkregen of behaald vanaf 1 januari 2018.
----------
(1)<W 2022-01-21/03, art. 128, 003; Inwerkingtreding : 28-01-2022>
```

### association-work-act-2020-12-24 p-dfb0d78a200c88573eedf6fe (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867, lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-1433. Integraal Verslag : 17 december 2020.
```

### wage-protection-act-1965 p-d56a96736010119e27eedce0 (context by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 14. De uitbetaling van hand tot hand moet, behoudens akkoord van partijen, gedaan worden op de plaats waar de arbeid wordt verricht of in de onmiddellijke nabijheid ervan.
Behalve voor de daarin te werk gestelde werknemers, mag de uitbetaling in geen geval geschieden:
1° in een kantine, in een lokaal waar dranken, eetwaren of enigerlei goederen worden verkocht;
2° in vermaakgelegenheden;
3° in lokalen palend aan de onder 1° en 2° genoemde plaatsen of in de aanhorigheden daarvan.
```

### wage-protection-act-1965 p-2a9b99c42e724bb6b549b3f7 (cited by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 15.Bij elke definitieve betaling wordt aan de werknemer een afrekening overhandigd (, hetzij in papieren vorm, hetzij in elektronische vorm). <W 2007-06-03/81, art. 22, 019; Inwerkingtreding : 02-08-2007>
[1 De Koning kan bepalen dat de afrekening bepaalde gegevens moet bevatten, en op welke wijze deze gegevens in rubrieken moeten worden onderverdeeld.]1
Binnen zes maanden na de inwerkingtreding van deze wet bepalen de paritaire comités welke gegevens dat stuk moet bevatten.
Deze beslissingen van de paritaire comités kunnen door de Koning algemeen verbindend worden verklaard (...) <KB 1-3-1971, art. 16, 3°.>
Wanneer de paritaire comités in gebreke blijven, of wanneer er geen paritair comité bestaat, neemt de Koning de in het [1 derde lid]1 bedoelde maatregelen op advies van de Nationale Arbeidsraad.
----------
(1)<W 2009-03-27/37, art. 52, 020; Inwerkingtreding : 17-04-2009>
```

### wage-protection-act-1965 p-babc0833fd791adb135df614 (cited by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 15bis.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° werkgevers : de werkgevers, in de zin van artikel 1, van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, namelijk activiteiten andere dan uitsluitend intern beheer of administratieve activiteiten, in de zin van artikel 2, 3°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, en die op het Belgische grondgebied één of meerdere werknemers in de zin van de bepaling onder 2° van deze paragraaf tewerkstellen;
2° werknemers : de werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die, hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België;
§ 2. De werkgevers zijn gedurende een door de Koning bepaalde periode vrijgesteld van het opstellen van de afrekening bedoeld in artikel 15 voor zover zij, gedurende de periode van tewerkstelling bedoeld in paragraaf 1, 1°, van dit artikel, aan de door de Koning aangewezen ambtenaren, op hun verzoek, bezorgen :
1° een kopie van de documenten betreffende het loon bepaald door de wetgeving van het land waar de werkgever gevestigd is en welke vergelijkbaar zijn met de in artikel 15 bedoelde afrekening en/of;
2° in afwijking van artikel 36 van het Sociaal Strafwetboek, een vertaling, hetzij in één van de landstalen, hetzij in het Engels, van de documenten bedoeld in de bepaling onder 1°.
Zij kunnen door de Koning, volgens de voorwaarden die Hij bepaalt, rekening houdende met de beperkte duur van hun activiteiten in België of de bijzondere aard van deze activiteiten, worden vrijgesteld van de verplichting om de documenten bedoeld in het eerste lid, 1° en 2°, te bezorgen.
§ 3. Na afloop van de tewerkstellingsperiode bedoeld in paragraaf 1, 1°, zijn de werkgevers ertoe gehouden, gedurende een periode van één jaar, de documenten bedoeld in paragraaf 2 te bezorgen aan de door de Koning aangewezen ambtenaren.
§ 4. Wanneer de werkgevers die ertoe gehouden zijn, de in paragraaf 2 bedoelde documenten niet bezorgen overeenkomstig dezelfde paragraaf en paragraaf 3, wanneer het verzoek werd gedaan, zijn zij ertoe gehouden de in artikel 15 bedoelde afrekening op te stellen en bij te houden.]1
§ 5. Na afloop van de door de Koning krachtens § 2 vastgestelde periode zijn de werkgevers verplicht de in artikel 15 bedoelde afrekening op te stellen overeenkomstig ditzelfde artikel.
[1 § 6. De documenten bedoeld in paragraaf 2, 1° en 2°, en in paragraaf 3 kunnen op papieren drager of in elektronische vorm worden bezorgd.]1
[2 § 7. Het huidige artikel is niet van toepassing op werkgevers die één of meerdere bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer, zoals bedoeld in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan.]2
----------
(1)<W 2016-12-11/03, art. 11, 027; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 18, 034; Inwerkingtreding : 11-07-2022>
```

### final-pay-statement-royal-decree-1966-09-27 p-e1776eb58d04b71edb22aa98 (context by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Tekst
```

### final-pay-statement-royal-decree-1966-09-27 p-f1efd229c12c643d038c57ac (cited by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers van de particuliere sector, bedoeld in artikel 1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, voor wie geen paritair comité bestaat of wier onderneming ressorteert onder een paritair comité dat op de datum waarop dit besluit in werking treedt geen beslissing heeft genomen bij toepassing van artikel 15, tweede lid, van die wet, of wiens beslissing op die datum niet algemeen verbindend is verklaard.
```

### final-pay-statement-royal-decree-1966-09-27 p-bb015348b19fff40ff78cf77 (cited by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 2. De afrekening die aan de werknemer bij elke definitieve betaling wordt overhandigd moet, voor zover ze niet overbodig zijn, de volgende gegevens bevatten:
1. naam en adres van de werkgever;
2. naam en beginletter van de voornaam van de werknemer;
3. inschrijvingsnummer van de werknemer bij de werkgever;
4. periode waarop de afrekening betrekking heeft;
5. omvang van de prestaties (uren, dagen, maanden, aantal stuks, enz.);
6. basisloon, welke ook de eenheid zij die gebruikt wordt om het vast te stellen (uur-, maand-, stuk-, prestatieloon, enz.);
7. a) in speciën verschuldigde sommen:
voor gepresteerde arbeid (5 X 6);
als toeslag voor overuren; voor feestdagen en inhaalrustdagen; ingevolge wettelijke en conventionele verplichtingen tot behoud van het loon tijdens de schorsing van de uitvoering van de overeenkomst;
als premiën, enz.;
b) voordelen in natura.
Alleen de sommen verschuldigd als premiën, enz., alsmede de voordelen in natura mogen onder één en dezelfde benaming gegroepeerd worden voor zover dit de duidelijkheid niet schaadt;
c) totaal brutoloon (7a + 7b);
8. inhoudingen voor de sociale zekerheid;
9. bedragen vrijgesteld van inhoudingen voor de sociale zekerheid;
10. belastbaar bedrag ((7 + 9) - 8);
11. bedrag van de bedrijfsvoorheffing (belastingwetgeving);
12. bedragen vrijgesteld van belastingen;
13. netto toegekende som ((10 + 12) - 11);
```

### final-pay-statement-royal-decree-1966-09-27 p-5f3f2c3409dae2115b7b58be (cited by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
14. af te trekken bedragen (voorschotten, voordelen in natura, boeten, overdracht van en beslag op loon, enz.), zo nodig in bijlage gedetailleerd te vermelden;
15. in speciën te betalen netto-bedrag.
```

### final-pay-statement-royal-decree-1966-09-27 p-35a2f3118c27d60ca4b06e7a (cited by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 3. Dit besluit treedt in werking op 1 januari 1967.
```

### final-pay-statement-royal-decree-1966-09-27 p-09514c77d1de627eb9e6fb5f (context by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 4. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
```

### pay-statement-data-royal-decree-2009-09-20 p-8cfc2e9b524834d166735e47 (context by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Tekst
```

### pay-statement-data-royal-decree-2009-09-20 p-a8107d617e106002a349e1f7 (cited by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Artikel 1. De afrekening welke krachtens artikel 15 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, bij elke definitieve betaling van het loon aan de werknemer overhandigd wordt, moet in voorkomend geval volgende gegevens bevatten :
1° het aantal overuren dat voor de betrokken betaalperiode geen recht geeft op een fiscale lastenverlaging;
2° het aantal overuren dat voor de betrokken betaalperiode recht geeft op een fiscale lastenverlaging.
Deze gegevens moeten in aparte rubrieken worden onderverdeeld.
Voor de toepassing van dit artikel wordt verstaan onder overuren, het overwerk bedoeld in artikel 29 van de arbeidswet van 16 maart 1971 evenals de uren waarvoor krachtens artikel 7, § 1, tweede lid, van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren, een loontoeslag wordt toegekend.
```

### pay-statement-data-royal-decree-2009-09-20 p-7c453b01514b3258112d047c (cited by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 1bis. [1 De afrekening zoals bedoeld in artikel 1 moet in voorkomend geval eveneens de volgende gegevens bevatten:
1° het bedrag van de sociale werkbonus, zijnde het bedrag dat overeenstemt met de werkbonus, als bedoeld in artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid;
2° het bedrag van de fiscale werkbonus, zijnde het bedrag van de bijkomende vermindering voor de werkbonus dat overeenkomstig de toepassingsregels en berekeningswijze vastgelegd in de bijlage III bij het koninklijk besluit tot uitvoering van het Wetboek van de inkomstenbelastingen 1992 (KB/WIB92) is afgetrokken voor de vaststelling van het bedrag van de bij de bron verschuldigde bedrijfsvoorheffing.
Deze gegevens moeten in aparte rubrieken worden onderverdeeld.]1
----------
(1)<Ingevoegd bij KB 2024-03-05/05, art. 2, 002; Inwerkingtreding : 01-04-2024>
```

### pay-statement-data-royal-decree-2009-09-20 p-6d46d237964290576e275a53 (cited by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 2. Dit besluit heeft uitwerking met ingang van 1 juli 2009.
```

### pay-statement-data-royal-decree-2009-09-20 p-ab1d610b1c04b42cc93ad192 (context by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 3. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Châteauneuf-de-Grasse, 20 september 2009.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en Asielbeleid,
Mevr. J. MILQUET
```

### social-security-act-1969 p-8899f3390ee9a107ba7d658a (context by lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94)

```text
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° [4 ...]4
§ 2. [4 ...]4
§ 3. De opdrachtgever die voor de in § 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 § 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
```

### social-security-act-1969 p-607c26f11d8a3271ab153e8c (cited by lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94; excerpt; retrieve the complete passage with source.passages)

```text
[... 3008 characters before]
e bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de §§ 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en modaliteiten inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen v
[... 508 characters after]
```

### social-security-act-1969 p-932230bae82cddc3a1f7442d (context by lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94)

```text
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [15 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]15 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [15 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde]15;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
[16 § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.]16
```

### social-security-act-1969 p-424476065e5497d5fae724d0 (cited by lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94)

```text
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer.
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in § 1, 1°, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privé-doeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
```

### social-security-act-1969 p-1cb965b4c927929995ec5798 (context by lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94)

```text
Art. 30bis TOEKOMSTIG RECHT.
<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
```

### social-security-act-1969 p-c50b6145b1048f05bb01948d (context by lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94)

```text
Art. 30 TOEKOMSTIG RECHT.
<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel [2 artikel 28, § 2]2, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, § 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(2)<W 2026-05-30/01, art. 118, 094; Inwerkingtreding : 01-01-2027>
Afdeling 2bis. - <W 04-08-1978, art. 61> Betaling door een hoofdelijk aansprakelijke.
```

### social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c (cited by lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94)

```text
Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
17) teelt van andere meerjarige gewassen;
```

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (context by lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94)

```text
18) boomkwekerijen, met uitzondering van bosboomkwekerijen;
19) overige plantenvermeerdering;
20) ondersteunende activiteiten in verband met de teelt van gewassen;
21) voorbereiden van landbouwvelden;
22) opzetten van een teelt;
23) besproeien van gewassen ook vanuit de lucht;
24) snoeien van fruitbomen en van wijnstokken;
25) overplanten van rijst en uitdunnen van bieten;
26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27) ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28) exploitatie van irrigatiesystemen voor de landbouw;
29) bosbouw en andere bosbouwactiviteiten;
30) exploitatie van bossen;
31) verzamelen van in het wild groeiende producten met uitzondering van hout;
32) ondersteunende diensten in verband met de bosbouw;
33) landschapsverzorging;]11
b) bovendien, voor de toepassing van de §§ 7 tot 9, de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]7
2° opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer :
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
```

### subcontracting-act-2024-05-15 p-585b03addb79fc83d8697dbf (context by lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
Art. 200. In dezelfde afdeling 5, wordt een artikel 137/7 ingevoegd, luidende:
"Art. 137/7. Aanwezigheidsregistratieplicht van de werknemers op de arbeidsplaatsen waar verhuisactiviteiten worden uitgevoerd
Met een sanctie van niveau 1 wordt bestraft de werknemer bedoeld in artikel 181 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen die zich, in strijd met artikel 196 van diezelfde wet, aanbiedt op een arbeidsplaats en het begin en het einde van zijn activiteiten op de arbeidsplaats niet registreert op het ogenblik ze beginnen en eindigen.".
Afdeling 2. - Hoofdelijke aansprakelijkheid voor de sociale bijdragen
```

### subcontracting-act-2024-05-15 p-995d9c210ad6d865ec04df83 (cited by lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
Art. 201. In de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders wordt een artikel 30quinquies ingevoegd, luidende:
"Art. 30quinquies. § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° activiteiten: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard.
2° opdrachtgever: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever verhuisactiviteiten uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder, met inbegrip van de particulier, die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
§ 2. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 5.160 tot en met 5.165 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de activiteiten toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van § § 2 en 3, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in artikel 184 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van § 2, eerste en tweede lid, en § 3, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in artikel 12 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, de sommen die verschuldigd kunnen zijn aan de Rijksdienst voor sociale zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor sociale zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor sociale zekerheid. De Koning stelt hiervan een lijst op. Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor sociale zekerheid.
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
§ 3. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 2, eerste en tweede lid, niet of niet volledig werd verricht, zullen de opdrachtgever, de aannemer bedoeld in § 8, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 2, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
```

### work-rules-act-1965 p-b7666f49430ee2ba2d624a82 (context by lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d)

```text
Art. 17. De straffen moeten, op straffe van nietigheid, uiterlijk de eerste werkdag na die waarop de tekortkoming is vastgesteld, door de werkgever of door zijn aangestelde ter kennis worden gebracht van degenen die ze hebben opgelopen.
Vóór de datum van de eerstvolgende uitbetaling van het loon moet de werkgever de opgelegde straf inschrijven in een register waarin tegenover de namen van de betrokken werknemers de datum, de reden, alsmede de aard van de straf en indien het een boete betreft, het bedrag ervan worden vermeld.
Het register moet worden voorgelegd telkens wanneer de bevoegde ambtenaren en beambten daarom verzoeken.
```

### work-rules-act-1965 p-2b5a10c4824fcdd6bcf8c73b (cited by lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d)

```text
Art. 18. Indien de straf bestaat in een geldboete mag het totaal van de per dag opgelegde boeten een vijfde van het dagloon niet overschrijden.
```

### work-rules-act-1965 p-6ae8df0f967e47c7af5eac72 (cited by lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d)

```text
Art. 19. De opbrengst van de geldboeten moet worden aangewend ten voordele van de werknemers. Waar een ondernemingsraad bestaat, moet de bestemming van de opbrengst der geldboeten na overleg met deze worden vastgelegd.
```

### work-rules-act-1965 p-d4815a8e7abd01dc64bde7ef (cited by lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d)

```text
Art. 19bis. <Ingevoegd bij W 2002-12-18/55, art. 8; Inwerkingtreding : 01-07-2003> De artikelen 16 tot 19 van deze wet zijn niet van toepassing op de openbare diensten die, voor de inwerkingtreding van deze bepaling, niet onder het toepassingsgebied van deze wet vielen.
HOOFDSTUK V. _ Toezicht.
```

### work-rules-act-1965 p-31e57246bfbaa2fb6c9b5461 (context by lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d)

```text
Art. 20. De werkgevers, met uitzondering van de in artikel 1, tweede lid, 2°, bedoelde personen, moeten zich gedragen naar de bepalingen van de besluiten genomen ter uitvoering van de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd.
De Koning kan het geheel of een deel van de bepalingen van de voormelde wet van 26 januari 1951 en van de uitvoeringsbesluiten ervan toepasselijk verklaren op de bij artikel 1, tweede lid, 2°, bedoelde personen.
```

### wage-protection-act-1965 p-10b75928abddb5d21c000b01 (context by lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d)

```text
Art. 24. (.....) <W 10-10-1967, art. 2, art. 35, 31°>.
```

### work-rules-act-1965 p-ab9259e574e50e6d29c546af (context by lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d)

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
Dossiernummer : 1965040801
Naar boven
Naar boven
```

### work-rules-act-1965 p-3544c67f2f558086927ae262 (cited by lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d)

```text
Titel
1965040816
8 APRIL 1965. - Wet tot instelling van de arbeidsreglementen. (NOTA : Raadpleging van vroegere versies vanaf 01-09-1981 en tekstbijwerking tot 01-06-2026)
Publicatie: 5 mei 1965
Nummer: 1965040816
bladzijde: 5064
Dossiernummer: 1965-04-08/01
Inwerkingtreding : 1 juni 1965
31 gearchiveerde versies
33 uitvoeringbesluiten
```

### work-rules-act-1965 p-b870cd2065df1fdddc351c1c (context by lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d)

```text
Inhoudstafel
HOOFDSTUK I. _ Toepassingsgebied.
```

### wellbeing-at-work-code-2017 p-0e12552061c601bb9ce167ed (context by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-24.Elke klacht over beroepsfouten die de [1 preventieadviseur-arbeidsarts]1 worden verweten, wordt meegedeeld aan de betrokken [1 arts]1 sociaal inspecteur van de algemene directie TWW die, wanneer na onderzoek waaruit blijkt dat de klacht gegrond is, de [1 Orde der artsen]1 ervan in kennis stelt.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK IV. - De verschillende vormen van gezondheidsbeoordeling
Afdeling 1. - Voorafgaande gezondheidsbeoordeling
```

### wellbeing-at-work-code-2017 p-3d60d2d9bd035017904681f4 (cited by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-25.[1 � 1.]1 De werkgever onderwerpt de volgende werknemers aan een voorafgaande gezondheidsbeoordeling :
1� de werknemers die in dienst worden genomen om te worden tewerkgesteld in een veiligheidsfunctie, een functie met verhoogde waakzaamheid of een activiteit met welbepaald risico;
2� de werknemers die in dienst zijn en aan wie een andere functie wordt toegewezen in de onderneming of inrichting, waardoor zij worden tewerkgesteld in een veiligheidsfunctie, een functie met verhoogde waakzaamheid of een activiteit met welbepaald risico, waarin zij voorheen niet waren tewerkgesteld of waardoor zij voor het eerst in dergelijke functie of aan dergelijke activiteit worden tewerkgesteld.
De bepaling van het eerste lid, 2� is niet van toepassing indien de wijziging van functie het gevolg is van de toepassing van de bepalingen van hoofdstuk VI van deze titel.
[1 � 2. De werknemers die onderworpen zijn aan een voorafgaande gezondheidsbeoordeling overeenkomstig � 1, worden in elk geval na 12 maanden aan een periodieke gezondheidsbeoordeling onderworpen, om de gevoeligheid van de werknemer voor het specifieke risico waaraan hij is blootgesteld na te gaan. Vervolgens geldt de vastgelegde frequentie in functie van het risico zoals bedoeld in bijlage I.4-5.]1
----------
(1)<KB 2019-05-14/07, art. 8, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-326a95144945babc1fb4d3fa (cited by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-26.Bij de voorafgaande gezondheidsbeoordeling neemt de [1 preventieadviseur-arbeidsarts]1 zijn beslissing betreffende de geschiktheid van de werknemer, en deelt hij ze mee aan de werknemer en de werkgever, op ��n van de volgende ogenblikken :
1� in het geval bedoeld in artikel I.4-25, 1�, vooraleer de werknemer effectief tewerkgesteld wordt in de desbetreffende functie of aan de desbetreffende activiteit;
2� in het geval bedoeld in artikel I.4-25, 2�, vooraleer de wijziging van de functie of activiteit wordt doorgevoerd en voor zover deze wijziging effectief gebeurt, onder voorbehoud van de beslissing van de [1 preventieadviseur-arbeidsarts]1.
In afwijking van het eerste lid, 1� mogen de voorafgaande gezondheidsbeoordeling en de betekening van de beslissing ook gebeuren vooraleer de arbeidsovereenkomst gesloten wordt, voor zover deze gezondheidsbeoordeling de laatste stap is in de procedure van werving en selectie en de arbeidsovereenkomst, onder voorbehoud van de beslissing van de [1 preventieadviseur-arbeidsarts]1, effectief tot stand komt.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-0c107c1f71e1ccd68ad25317 (context by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-27.� 1. De voorafgaande gezondheidsbeoordeling bevat minstens volgende handelingen :
1� het uitvoeren en het optekenen van de beroepsanamnese en de medische voorgeschiedenis van de werknemer;
2� een klinisch onderzoek van de algemene gezondheidstoestand en biometrische onderzoeken indien de [1 preventieadviseur-arbeidsarts]1 dit noodzakelijk acht;
3� de opsporing van afwijkingen en contra-indicaties om de werkpost in te nemen of de activiteit daadwerkelijk uit te oefenen.
� 2. Deze beoordeling wordt aangevuld met de volgende bijkomende handelingen indien specifieke reglementaire bepalingen van de codex zulks vaststellen :
1� een gericht onderzoek of gerichte functionele tests toegespitst op de betrokken fysiologische systemen die moeten onderzocht worden omwille van de aard van de blootstelling of de vereisten van de uit te voeren activiteiten. De gekozen onderzoekstechnieken beantwoorden aan de beroepsnormen inzake veiligheid;
2� een specifiek biologisch toezicht waarbij betrouwbare en gevalideerde indicatoren gebruikt worden die specifiek zijn voor het chemisch agens en zijn metabolieten of voor het biologisch agens;
3� een test naar vroegtijdige en omkeerbare effecten ten gevolge van de blootstelling, bedoeld om het risico op te sporen;
4� een radiografisch onderzoek van de borstorganen indien dit vooraf gerechtvaardigd werd volgens de principes, bepaald in artikel 51 van het algemeen reglement ioniserende stralingen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-d695d723f611a7a35a610896 (cited by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-28.De [1 preventieadviseur-arbeidsarts]1 mag de in artikel I.4-25 bedoelde kandidaten en werknemers vrijstellen van alle of een deel van de handelingen die deel uitmaken van de voorafgaande gezondheidsbeoordeling indien zij deze onlangs hebben ondergaan, mits :
1� hij in kennis wordt gesteld van het resultaat van deze handelingen;
2� de tijdspanne die verstreken is sinds de uitvoering van die handelingen niet groter is dan het tijdsverloop tussen de periodieke gezondheidsbeoordelingen die worden voorzien voor de werknemers die een gelijkaardige werkpost bezetten of een gelijkaardige activiteit met welbepaald risico uitoefenen en onderworpen zijn aan het gezondheidstoezicht.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 2. [1 - Periodiek gezondheidstoezicht]1
----------
(1)<KB 2019-05-14/07, art. 9, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-f3a0737f90dc168cbe7e7a5f (context by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-29.[1 De werknemers bedoeld in artikel I.4-3, � 1 worden aan een periodiek gezondheidstoezicht onderworpen zoals bepaald in bijlage I.4-5.]1
----------
(1)<KB 2019-05-14/07, art. 9, 008; Inwerkingtreding : 21-06-2019>
```

### social-documents-royal-decree-5-1978 p-c847b606b0b0e2a774767360 (context by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Tekst
Hoofdstuk I_ Toepassingsgebied.
```

### social-documents-royal-decree-5-1978 p-4895e13181969609dff5a391 (cited by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Artikel 1.Dit besluit is van toepassing op de werkgevers en op de werknemers, alsmede op de personen bepaald door de Koning in uitvoering van artikel 4, § 2.
Voor de toepassing van dit besluit worden gelijkgesteld met:
1° werknemers: a) de personen die, anders dan krachtens een arbeidsovereenkomst arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [3 , behoudens de personen die worden tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969]3;
b) de personen die geen arbeid verrichten onder het gezag van een ander persoon maar die geheel of gedeeltelijk onderworpen zijn aan de sociale zekerheidswetgeving van de werknemers;
c) de leerlingen.
2° werkgevers: de personen die de onder 1° genoemde personen tewerkstellen of die met werkgevers worden gelijkgesteld in de gevallen en onder de voorwaarden bepaald bij de sociale zekerheidswetgeving.
----------
(1)<W 2018-07-18/03, art. 35, 018; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 51, 021; Inwerkingtreding : 01-01-2021>
(3)<W 2022-03-17/11, art. 10, 022; Inwerkingtreding : 01-01-2022>
```

### social-documents-royal-decree-5-1978 p-99dc3c419a78aaf744b81134 (cited by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Art. 2. De personen die de hoedanigheid van werkgever in de zin van artikel 1 hebben gehad, blijven onderworpen aan de hen betreffende bepalingen van dit besluit.
```

### social-documents-royal-decree-5-1978 p-1701321579b8bfee4dbd8c17 (cited by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Art. 3. Dit besluit is niet van toepassing op de aan een statuut onderworpen werknemers die zijn tewerkgesteld door het Rijk, de provincies, de agglomeraties, de federaties van gemeenten en de gemeenten.
De Koning kan, na advies van de Nationale Arbeidsraad, hetzij eenvoudigweg, hetzij met inachtneming van bepaalde regels, sommige categorieën van personen waarvoor dit besluit geldt aan de toepassing van het geheel of een gedeelte ervan onttrekken.
Hoofdstuk II- Sociale documenten.
```

### social-documents-royal-decree-5-1978 p-b766be45c2b4e56bcf23d7ee (context by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Art. 4. § 1. De sociale documenten waarvan het bijhouden door dit besluit is opgelegd, zijn de volgende:
1. (het algemeen personeelsregister en het speciaal personeelsregister;) <W 2003-01-24/33, art. 2, 011; Inwerkingtreding : 01-01-2003>soneelsregister;
2. de individuele rekening (, hetzij in papieren vorm, hetzij in elektronische vorm " ingevoegd na " rekening). <W 2007-06-03/81, art. 23, 014; Inwerkingtreding : 02-08-2007>
(§ 1bis. De Koning kan de werkgevers, die de gegevens zoals door Hem bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, moeten mededelen aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, vrijstellen van de verplichting om een algemeen personeelsregister bij te houden voor de werknemers wier gegevens medegedeeld worden.) <W 2003-01-24/33, art. 2, 011; Inwerkingtreding : 01-01-2003>
(§ 2. Wordt bovendien beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het aanwezigheidsregister dat moet worden bijgehouden in de bedrijfstakken of de categorieën van ondernemingen bepaald door de Koning bij een in Ministerraad overlegd besluit.
De Koning bepaalt eveneens bij een in Ministerraad overlegd besluit welke personen ertoe gehouden zijn een aanwezigheidsregister bij te houden, alsmede de werknemers die erin vermeld zullen moeten worden.) <W 1999-03-26/30, art. 79, 008; Inwerkingtreding : 01-01-1999>
§ 3. (Wordt eveneens beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het register voor werktijdregeling dat moet worden bijgehouden in de bedrijfstakken of de categorieën van ondernemingen bepaald door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
De Koning bepaalt eveneens bij een besluit vastgesteld na overleg in de Ministerraad welke personen ertoe gehouden zijn een register voor werktijdregeling bij te houden, alsmede de werknemers die erin vermeld zullen moeten worden.) <Hersteld bij W 2007-03-01/37, art. 77, 013; Inwerkingtreding : 24-03-2007>
(§ 4. De Koning bepaalt de sociale documenten die moeten worden bijgehouden in het kader van de tewerkstelling van werknemers die verbonden zijn door een PWA-arbeidsovereenkomst alsook de persoon die deze documenten zal moeten bijhouden.) <W 1999-04-07/32, art. 26, 009; Inwerkingtreding : 01-01-2000>
```

### social-documents-royal-decree-5-1978 p-ec874f21bc42eb6baa4901f7 (context by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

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
Dossiernummer : 1978102301
Naar boven
Naar boven
```

### social-documents-royal-decree-5-1978 p-e13a2ba62fd61918ac4d298c (cited by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Titel
1978102310
23 OKTOBER 1978. - Koninklijk besluit nr. 5 betreffende het bijhouden van sociale documenten. (NOTA : Raadpleging van vroegere versies vanaf 08-07-1989 en tekstbijwerking tot 11-07-2022)
Publicatie: 2 december 1978
Nummer: 1978102310
bladzijde: 14952
Dossiernummer: 1978-10-23/01
Inwerkingtreding : 1 januari 1981
22 gearchiveerde versies
60 uitvoeringbesluiten
```

### social-documents-royal-decree-5-1978 p-069be02c28ce966915df1223 (context by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Inhoudstafel
Hoofdstuk I_ Toepassingsgebied.
```

### association-work-act-2020-12-24 p-0bd272afcd481055e8b3e118 (context by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Art. 60. In artikel 37bis, van het Wetboek van de inkomstenbelastingen 1992, wordt in de plaats van paragraaf 2, ingevoegd bij de wet van 1 juli 2016, vervangen bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de als volgt luidende paragraaf 2 ingevoegd :
" § 2. Alle in artikel 90, eerste lid, 1°ter, vermelde inkomsten die voor een bepaalde kalendermaand zijn geregistreerd, worden als beroepsinkomsten aangemerkt wanneer het bruto bedrag van deze inkomsten, dat voor diezelfde kalendermaand is geregistreerd, meer bedraagt dan één twaalfde van het in het tweede lid vermelde bedrag, in voorkomend geval verhoogd voor specifieke categorieën van het verenigingswerk bij toepassing van artikel 27, § 3, tweede en derde lid, van de wet van 24 december 2020 betreffende het verenigingswerk.
De in artikel 90, eerste lid, 1°bis en 1°ter, vermelde inkomsten worden, behoudens tegenbewijs, als beroepsinkomsten aangemerkt wanneer het totale bruto bedrag van die inkomsten, met inbegrip van het bruto bedrag van de inkomsten die bij toepassing van het eerste lid als beroepsinkomsten worden aangemerkt, in het kalenderjaar of in het vorige kalenderjaar meer bedraagt dan 3 830 euro.
Wat de in artikel 90, eerste lid, 1°ter, vermelde inkomsten betreft, worden de in artikel 20 van de wet van 24 december 2020 betreffende het verenigingswerk bedoelde verbrekingsvergoedingen niet in rekening gebracht om te bepalen of de in het eerste en tweede lid bedoelde grenzen worden overschreden.".
```

### association-work-act-2020-12-24 p-082d03eff04406c129fa0396 (cited by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Art. 61. In artikel 90 van het Wetboek van de inkomstenbelastingen 1992, worden de volgende wijzigingen aangebracht :
1° in het eerste lid, 1°, laatstelijk gewijzigd bij de wet 18 juli 2018 en gedeeltelijk vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, worden de woorden "1°ter," ingevoegd tussen de woorden "onverminderd het bepaalde in 1°bis, "en de woorden "8° en 10°, winst of baten,";
2° in het eerste lid, 1°bis, worden in de bepaling onder b), ingevoegd bij de wet van 1 juli 2016, gewijzigd bij de wet van 18 juli 2018 en gedeeltelijk vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de woorden "of een elektronisch platform dat door een overheid wordt georganiseerd" opgeheven;
3° in het eerste lid wordt in de plaats van de bepaling onder 1°ter, ingevoegd bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de volgende bepaling onder 1°ter ingevoegd :
"1°ter de vergoedingen voor verenigingswerk als bedoeld in hoofdstuk 8 van de wet van 24 december 2020 betreffende het verenigingswerk, wanneer aan alle onderstaande voorwaarden is voldaan :
a) het betreft vergoedingen die de belastingplichtige, die gewoonlijk en hoofdzakelijk een beroepsactiviteit uitoefent overeenkomstig één van de in artikel 4, § § 1 en 2, van de voormelde wet vermelde voorwaarden of bij toepassing van artikel 4, § § 3 en 4, van diezelfde wet van die tewerkstellingsvoorwaarde is vrijgesteld, verkrijgt van een organisatie als bedoeld in artikel 2, 3°, van diezelfde wet voor prestaties als bedoeld in artikel 3 van diezelfde wet en die vergoedingen beantwoorden aan de in artikel 27, § 1, derde lid, van dezelfde wet vastgelegde voorwaarde inzake de minimumvergoeding;
b) voor de prestaties is een schriftelijke overeenkomst gesloten overeenkomstig artikel 6 van de voormelde wet;
c) alle prestaties evenals de voor de prestaties overeengekomen vergoeding worden elektronisch geregistreerd overeenkomstig artikel 35 van de voormelde wet;".
```

### association-work-act-2020-12-24 p-b104184fe21b7ce18a03fd18 (context by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Art. 62. In hetzelfde Wetboek, wordt een artikel 97/2 ingevoegd, luidende :
"Art. 97/2. De in artikel 90, eerste lid, 1°ter, vermelde inkomsten worden naar het netto bedrag ervan in aanmerking genomen, dit is het bruto bedrag verminderd met 50 pct. forfaitaire kosten.
Het brutobedrag van de in artikel 90, eerste lid, 1°ter, vermelde inkomsten omvat elk bedrag dat ten voordele van de belastingplichtige is geregistreerd overeenkomstig artikel 35 van de wet van 24 december 2020 betreffende het verenigingswerk, [evenals] [met inbegrip van] het bedrag van de in artikel 19 van de voormelde wet vermelde verbrekingsvergoedingen.".
```

### association-work-act-2020-12-24 p-04461c2a0417b40358d67f38 (context by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Art. 50. In artikel 1, tweede lid, van de wet van 4 januari 1974 betreffende de feestdagen wordt de bepaling onder 1° aangevuld met de woorden :
", behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet.".
```

### association-work-act-2020-12-24 p-a31665523c48217474816975 (cited by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Art. 51. In artikel 1, tweede lid, van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten wordt de bepaling onder 1°, a), aangevuld met de woorden :
", behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet.".
```

### association-work-act-2020-12-24 p-bc0b67bdb5da275e4128b71d (context by lk-e97c56f9-e876-40c1-8b41-72296f86874f)

```text
Art. 52. In artikel 2, § 1, tweede lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk wordt de bepaling onder 1°, a), aangevuld met de woorden :
", behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet.".
```

### work-rules-act-1965 p-a063ae74e768efe03f789929 (context by lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 12.Wanneer er geen ondernemingsraad bestaat, wordt elk ontwerp van reglement of van wijziging in een bestaand reglement opgesteld door de werkgever, die het door aanplakking ter kennis van de werknemers moet brengen.
Elke werknemer kan bovendien een afschrift van de tekst van dat ontwerp ontvangen.
(Gedurende een termijn van vijftien dagen te rekenen van de dag van de aanplakking, houdt de werkgever een register ter beschikking van de werknemers waarin zij, individueel of door toedoen van een personeelsafvaardiging of door toedoen van de vakbondsafvaardiging, hun opmerkingen kunnen optekenen.
Gedurende dezelfde termijn van vijftien dagen kunnen de werknemers of hun afgevaardigden bedoeld in het vorige lid, hun opmerkingen ook bij een behoorlijk ondertekend schrijven toezenden aan de ambtenaar door de Koning aangewezen krachtens artikel 21. Hun naam mag niet medegedeeld of ruchtbaar gemaakt worden.) <W 1994-12-21/31, art. 82, 1°, 008; Inwerkingtreding : 02-01-1995>
Zodra die termijn is verstreken, zendt de werkgever het register ter inzage aan de voornoemde ambtenaar.
Indien hem geen enkele opmerking is medegedeeld en indien in het register geen enkele opmerking voorkomt, treedt het nieuwe reglement of de wijziging in het bestaande reglement de vijftiende dag na die van de aanplakking in werking.
Indien hem opmerkingen zijn medegedeeld of indien in het register opmerkingen van de werknemers voorkomen doet hij deze binnen vier dagen kennen aan de werkgever, die ze door aanplakking ter kennis van de werknemers brengt. Deze ambtenaar tracht binnen een termijn van dertig dagen de uiteenlopende standpunten te verzoenen.
Indien hij daarin slaagt, treedt het nieuwe reglement of de wijziging in het bestaande reglement de achtste dag na die van de verzoening in werking.
(Indien hij daarin niet slaagt, zendt de door de Koning aangewezen ambtenaar onmiddellijk een afschrift van het proces-verbaal van niet-verzoening over aan de Voorzitter van het bevoegd paritair comité. Voor de ondernemingen die gewoonlijk gemiddeld minder dan 50 werknemers tewerkstellen en die geen vakbondsafvaardiging hebben opgericht, moet deze ambtenaar in het proces-verbaal van niet-verzoening, indien het geschil betrekking heeft op de toepassing van de afwijking bedoeld in artikel 20bis of op de verlenging van de referentieperiode van een trimester, bedoeld in artikel 26bis van de arbeidswet van 16 maart 1971, melding maken enerzijds van de door de werkgever aangevoerde motieven die de invoering van deze afwijking of van deze verlenging rechtvaardigen en van de door de werkgever vermelde positieve gevolgen voor de werkgelegenheid of voor de vermindering van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regeling van gedeeltelijke arbeid geregeld door of krachtens artikel 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomst, en anderzijds van de opmerkingen van de werknemers die hetzij opgetekend zijn in dat register van de opmerkingen, hetzij hem rechtstreeks toegezonden zijn, hetzij gemaakt zijn tijdens de verzoeningspogingen betreffende deze afwijkingen of deze verlenging.) <W 1994-12-21/31, art. 82, 2°, 008; Inwerkingtreding : 02-01-1995>
Tijdens een eerstvolgende vergadering doet het paritair comité een laatste verzoeningspoging.
Indien het daarin niet slaagt, wordt het geschil door het paritair comité beslecht. Zijn beslissing is enkel geldig wanneer zij tenminste 75 pct. der stemmen door ieder der partijen uitgebracht, heeft bekomen. [1 Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, of op de invoering van een uurrooster dat zich buiten dit kader situeert, is zijn beslissing evenwel geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen. Als in het bestaand arbeidsreglement geen kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, is vastgesteld en het ontwerp van wijziging van dit arbeidsreglement betrekking heeft op de invoering van een uurrooster, is zijn beslissing eveneens geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen.]1
(Indien voor een bedrijfstak geen paritair comité bestaat, maakt de door de Koning aangewezen ambtenaar de zaak aanhangig bij de Nationale Arbeidsraad.) <W 1994-12-21/31, art. 82, 3°, 008; Inwerkingtreding : 02-01-1995>
Deze wijst, ten einde uitspraak te doen over het geschil, het paritair comité aan waaronder de ondernemingen ressorteren die een soortgelijke activiteit hebben.
Binnen acht dagen na de uitspraak wordt de beslissing van het paritair comité door de secretaris ter kennis gebracht van de werkgever.
Het arbeidsreglement dat eventueel is gewijzigd ingevolge een beslissing van het paritair comité, treedt vijftien dagen na de datum van de beslissing in werking, tenzij een andere datum voor de inwerkingtreding is vastgesteld.
----------
(1)<W 2026-05-18/10, art. 4, 032; Inwerkingtreding : 01-06-2026>
```

### work-rules-act-1965 p-10d5d216c57db84506d3ed7b (cited by lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 12bis. <ingevoegd bij W 1990-12-29/30, art. 136, 005; Inwerkingtreding : 1991-01-19> In afwijking van de artikelen 11 en 12, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990 gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties, alsook voor andere vormen van arbeid met nachtprestaties, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Dienst van de collectieve arbeidsbetrekkingen van het Ministerie van Tewerkstelling en Arbeid.
```

### work-rules-act-1965 p-b02893c9d9d5bcbbfb842842 (cited by lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 12ter.<ingevoegd bij W 2007-05-17/48, art. 21; Inwerkingtreding : 19-06-2007> § 1. [1 In afwijking van de artikelen 11 en 12 worden de bepalingen van een collectieve arbeidsovereenkomst waarbij een regeling van flexibele uurroosters wordt ingevoerd in de zin van artikel 20bis van de arbeidswet van 16 maart 1971, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg, voor zover deze collectieve arbeidsovereenkomst alle bij artikel 6, 1°, vierde lid opgelegde vermeldingen bevat.]1
§ 2. [1 ...]1
§ 3. [1 Indien de collectieve arbeidsovereenkomst gesloten is in een paritair orgaan en niet voldoet aan de bij § 1 bepaalde voorwaarden, maar duidelijk de arbeidsduur, de berekening ervan en het verschil tussen de alternatieve uurroosters en de gewone uurroosters bepaalt, mag, in afwijking van de artikelen 11 en 12, de werkgever het arbeidsreglement aanpassen om het in overeenstemming te brengen met het bepaalde in artikel 6, 1°, vierde lid, en dit ten vroegste vanaf het ogenblik van neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.]1
§ 4. Wanneer aan de [1 voorwaarden vastgelegd in § 1]1 niet is voldaan, mag de collectieve arbeidsovereenkomst, gesloten in een paritair orgaan en waarbij een regeling van flexibele uurroosters wordt ingevoerd zoals bepaald in artikel 20bis van de arbeidswet van 16 maart 1971, een procedure tot wijziging van het arbeidsreglement voorzien die afwijkt van de artikelen 11 en 12 van deze wet om het in overeenstemming te brengen met het bepaalde in artikel 6, 1°, vierde lid van deze wet.
----------
(1)<W 2017-03-05/03, art. 8, 025; Inwerkingtreding : 01-02-2017>
Art. 12ter/1.[1 In afwijking van de artikelen 11 en 12, worden de bepalingen van een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, die de referteperiodes verlengen bedoeld bij de artikelen 26bis van de arbeidswet van 16 maart 1971 en 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de algemene directie Collectieve Arbeidsbetrekkingen van de federale overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, voor zover deze invoeging nodig is ter naleving van het bepaalde in artikel 6.]1
----------
(1)<Ingevoegd bij W 2013-08-17/26, art. 2, 023; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8> >
```

### work-rules-act-1965 p-68d67576153180eaabb523d6 (context by lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 12quater. (oud art. 12ter) <Ingevoegd bij W 1994-12-21/31, art. 83; Inwerkingtreding : 02-01-1995> De werkgever mag geen handeling stellen die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die in het kader van de bepalingen van artikel 20bis, § 1, laatste lid, en artikel 26bis, § 1, derde lid, opmerkingen heeft gemaakt in het register bepaald bij artikel 12, derde lid, van deze wet, gedurende een periode van zes maanden die aanvangt op het ogenblik waarop de opmerkingen ingeschreven werden in het register, behalve om redenen die vreemd zijn aan het inschrijven van deze opmerkingen. <W 2007-05-17/48, art. 21, 019; Inwerkingtreding : 19-06-2007>
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan he bepaalde in het eerste lid of bij ontstentenis van reden, moet de werkgever een forfaitaire vergoeding betalen gelijk aan het loon voor zes maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
```

### work-rules-act-1965 p-48a6757a7bf9ea857c74271e (context by lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
[7 20° de procedure voor het onderhouden van contact met arbeidsongeschikte werknemers bedoeld in artikel I.4-71/2 van de codex over het welzijn op het werk.]7
(§ 2. Met betrekking tot de werknemers tewerkgesteld in een overheidsdienst kan, voor de toepassing van § 1, in voorkomend geval verwezen worden naar de teksten die van toepassing zijn.) <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
----------
(1)<W 2017-03-05/03, art. 56, 025; Inwerkingtreding : 01-10-2017>
(2)<W 2022-10-07/09, art. 13, 028; Inwerkingtreding : 10-11-2022>
(3)<W 2022-10-07/09, art. 14, 028; Inwerkingtreding : 10-11-2022>
(4)<W 2022-10-07/09, art. 15, 028; Inwerkingtreding : 10-11-2022>
(5)<W 2022-10-03/06, art. 2, 029; Inwerkingtreding : 20-11-2022>
(6)<W 2023-07-17/08, art. 3, 030; Inwerkingtreding : 01-01-2024>
(7)<W 2025-12-19/20, art. 31, 031; Inwerkingtreding : 01-01-2026>
(8)<W 2026-05-18/10, art. 2, 032; Inwerkingtreding : 01-06-2026>
```

### work-rules-act-1965 p-53e118b1a4f71c40a5cc9329 (cited by lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 6/1. [1 § 1. In geval van toepassing van een glijdend rooster overeenkomstig artikel 20ter van de arbeidswet van 16 maart 1971, moet het arbeidsreglement daarenboven het volgende vermelden :
a) het begin en het einde van de stamtijd en de glijtijd en de duur van de rustpauzes;
b) de maximale dagelijkse en wekelijkse arbeidsduur;
c) de gemiddelde dagelijkse arbeidsduur;
d) het begin en het einde van de periode waarbinnen de wekelijkse arbeidsduur gemiddeld moet worden nageleefd;
e) de nadere regels en voorwaarden van recuperatie tijdens de referteperiode van de uren die meer of minder werden gepresteerd dan de gemiddelde wekelijkse arbeidsduur;
f) de specifieke sancties in geval van niet-naleving door de werknemer van de regels die van toepassing zijn op het glijdend uurrooster.
§ 2. De vermeldingen in het arbeidsreglement moeten worden aangevuld door een bijlage bij het arbeidsreglement die het geheel van regels herneemt die van toepassing zijn op het glijdend uurrooster. Deze bijlage maakt integraal deel uit van het arbeidsreglement.
§ 3. In afwijking van de artikelen 11 en 12 worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten op het niveau van de onderneming krachtens artikel 20ter van de arbeidswet van 16 maart 1971, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, op voorwaarde dat alle vermeldingen bepaald bij § 1 hierin opgenomen zijn.]1
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 74, 025; Inwerkingtreding : 01-02-2017>
```

### work-rules-act-1965 p-6570aad551552c3a6f6946f0 (context by lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 6/2. [1 Voor de werknemers tewerkgesteld in het kader van een wisselend weekregime overeenkomstig artikel 20quater van de arbeidswet van 16 maart 1971, moet het arbeidsreglement, in afwijking van artikel 6, § 1, 1°, eerste lid, het kader voor de toepassing van het wisselend weekregime vaststellen dat de volgende elementen bevat:
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus;
2° de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
3° het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
4° de minimale en maximale dagelijkse arbeidsduur;
5° de minimale en maximale wekelijkse arbeidsduur.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 8, 029; Inwerkingtreding : 20-11-2022>
```

### labour-act-2026-05-18 p-14ab15153e444c56e1c751bc (context by lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Individuele arbeidsbetrekkingen
Afdeling 1. - Versoepelingen op het vlak van de arbeidsreglementen
Onderafdeling 1. - Versoepeling van de verplichte vermelding van de uurroosters in het arbeidsreglement
```

### labour-act-2026-05-18 p-d7136951964ac595320683ee (cited by lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 2. In artikel 6, § 1, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, laatstelijk gewijzigd bij de wet van 3 oktober 2022, wordt het eerste lid vervangen als volgt:
"hetzij de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid, hetzij het kader van de gewone arbeidstijd bestaande uit de volgende elementen:
a) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
b) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur;
d) de normale en de maximale wekelijkse arbeidsduur."
Onderafdeling 2. - Invoering van de uurroosters in het arbeidsreglement
```

### labour-act-2026-05-18 p-1b288f306174d95be2235327 (context by lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 3. In dezelfde wet wordt artikel 11, negende lid, aangevuld met de volgende zinnen:
"Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, of op de invoering van een uurrooster dat zich buiten dit kader situeert, is zijn beslissing evenwel geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen. Als in het bestaand arbeidsreglement geen kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, is vastgesteld en het ontwerp van wijziging van dit arbeidsreglement betrekking heeft op de invoering van een uurrooster, is zijn beslissing eveneens geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen.".
```

### work-rules-act-1965 p-b849f16b65bd55ee87954a50 (context by lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 5. Afzonderlijke arbeidsreglementen mogen worden opgemaakt voor de verschillende categorieën van werknemers en voor de verschillende afdelingen van de inrichting.
Afdeling 2. _ Inhoud.
```

### work-rules-act-1965 p-7d86ce5d023ec0adfa04ea80 (cited by lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 6.(§ 1.) Het arbeidsreglement moet vermelden: <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
1° [8 hetzij de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid, hetzij het kader van de gewone arbeidstijd bestaande uit de volgende elementen:
a) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
b) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur;
d) de normale en de maximale wekelijkse arbeidsduur.]8
Wanneer in opeenvolgende ploegen wordt gewerkt, worden die vermeldingen voor elke ploeg afzonderlijk opgenomen. Het ogenblik en de wijze waarop de ploegen elkaar afwisselen worden bovendien aangegeven.
[1 Voor de deeltijdse werknemers tewerkgesteld in het kader van een variabel werkrooster, in de zin van artikel 11bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, worden vermeld :
a) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
b) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur; wanneer ook de deeltijdse arbeidsregeling variabel is, wordt bovendien de minimale en maximale wekelijkse arbeidsduur vermeld;
d) de wijze waarop en de termijn waarbinnen de deeltijdse werknemers door middel van een bericht in kennis worden gesteld van hun werkroosters. Dit bericht bepaalt de individuele werkroosters en moet schriftelijk worden vastgesteld en gedateerd door de werkgever, zijn lasthebbers of aangestelden; het moet ten minste [5 zeven werkdagen]5 vooraf op een betrouwbare, geschikte en toegankelijke wijze ter kennis worden gebracht van de deeltijdse werknemers. De termijn van [5 zeven werkdagen]5 kan worden gewijzigd door een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst, zonder evenwel korter te mogen zijn dan [5 drie werkdagen]5.]1
(In geval van toepassing van de bij artikel 20bis van de arbeidswet van 16 maart 1971 bedoelde afwijking, moet het daarenboven melding maken van :
a) de gemiddelde wekelijkse arbeidsduur en het aantal arbeidsuren dat over (een referteperiode) moet worden gepresteerd; <W 1994-12-21/31, art. 80, 008; Inwerkingtreding : 02-01-1995>
b) het begin en het einde van de periode waarbinnen de wekelijkse arbeidstijd gemiddeld moet worden nageleefd;
c) de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden van de uurregelingen die als alternatief gelden voor die bepaald in het eerste lid.) <W 1985-01-22/30, art. 86, 003>
Wat de ondergrondse werken in de mijnen, graverijen en groeven betreft, wordt de vermelding van de aanvang en van de gewone arbeidsdag vervangen door de vermelding van de uren waarop het afdalen en het opstijgen van elke ploeg een aanvang respectievelijk een einde neemt.
Met betrekking tot de werknemers die in de lokalen van de onderneming slechts aanwezig zijn om er grondstoffen en alle andere voorwerpen of documenten betreffende hun arbeid te nemen of om er de opbrengst van hun arbeid of enig ander document dienaangaande te brengen wordt de vermelding van de aanvang en van het einde van de gewone arbeidsdag vervangen door de vermelding van dag en uur waarop de lokalen toegankelijk zijn;
(Met betrekking tot de werknemers tewerkgesteld in een overheidsdienst die niet onder de toepassing valt van Hoofdstuk III, afdelingen 1 en 2, van de arbeidswet van 16 maart 1971 : de in voorkomend geval geldende variabele uurroosters met vermelding van de vastgestelde grenzen in dit verband en met verwijzing naar de betrokken teksten.) <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
2° de wijzen van meting van en controle op de arbeid met het oog op het bepalen van het loon;
```

### work-rules-act-1965 p-b02ac756b6b83d0db22bbfa4 (context by lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
3° de wijze, het tijdstip en de plaats van betaling van het loon;
4° a) [2 de procedure, met inbegrip van de formele vereisten en de opzegtermijnen, die de werkgever en de werknemer in acht moeten nemen indien de arbeidsrelatie wordt beëindigd alsook de termijn waarbinnen tegen ontslag in beroep kan worden gegaan of de verwijzing naar de wettelijke of reglementaire bepalingen die deze punten regelen;]2
b) de dringende redenen die de verbreking van de overeenkomst door de ene of de andere partij zonder opzegging rechtvaardigen, onder voorbehoud van de beoordelingsbevoegdheid van de rechtbanken;) <W 2000-08-12/62, art. 197, 013; Inwerkingtreding : 10-09-2000>
5° de rechten en plichten van het toezichthoudend personeel;
6° de straffen, het bedrag en de bestemming van de geldboeten en de tekortkomingen die zij bestraffen;
7° het beroep dat openstaat voor de werknemers die een klacht in te dienen of een opmerking te maken hebben in verband met de hun betekende straffen of die deze laatste betwisten;
8° de plaats waar de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
9° de plaats waar de bij hetzelfde reglement vereiste verbandkist zich bevindt;
10° (a) de duur van de jaarlijkse vakantie evenals de nadere regelen voor toekenning van deze vakantie of de verwijzing naar de wettelijke bepalingen terzake;
b) de data van de jaarlijkse collectieve vakantie;) <W 2000-08-12/62, art. 198, 013; Inwerkingtreding : 10-09-2000>
[6 c) de door de werknemer na te leven formaliteiten wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, die worden bepaald in artikel 31/2 van de 3 juli 1978 betreffende de arbeidsovereenkomsten;"]6
11° de namen van de leden van de ondernemingsraad;
12° de namen van de leden van het comité voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
13° de namen van de leden van de syndicale afvaardiging;
14° de namen van de geneesheren, aangewezen buiten degenen die behoren tot een medische, farmaceutische of verplegingsdienst, tot wie de door een arbeidsongeval getroffene zich kan wenden, wanneer deze zijn verblijfplaats heeft buiten de streek waar de medische, farmaceutische en verplegingsdienst of de als vast erkende dokter gevestigd is;
15° het adres van de inspectiediensten waar kunnen worden bereikt de ambtenaren en beambten, belast met het toezicht op de toepassing van de wettelijke en reglementaire bepalingen in verband met de bescherming van de werknemers.
(16° [3 de vermelding van de collectieve arbeidsovereenkomsten en/of collectieve akkoorden gesloten in de onderneming en die van toepassing zijn op de werkomstandigheden en, wat betreft de collectieve arbeidsovereenkomsten die buiten de onderneming zijn gesloten, de vermelding van het bevoegde paritair orgaan waarin deze zijn gesloten;]3
(17° de identiteit van de verlener van een elektronische archiveringsdienst verantwoordelijk, bij toepassing van Titel III van de wet van 3 juni 2007 houdende diverse arbeidsbepalingen, voor de opslag van door middel van een elektronische handtekening aangegane arbeidsovereenkomsten en de elektronisch verstuurde en opgeslagen documenten in het kader van de individuele arbeidsrelatie tussen werkgever en werknemer evenals de wijze waarop de toegang van de werknemer tot deze elektronisch bij de dienstverlener opgeslagen documenten wordt gewaarborgd, ook na de beëindiging van de arbeidsrelatie;) <W 2007-06-03/81, art. 24, 020; Inwerkingtreding : 02-08-2007>
[4 18° het door de werkgever geboden recht op opleiding of de verwijzing naar de wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten die dit regelen;
19° de sociale zekerheidsinstelling die de sociale bijdragen in het kader van de arbeidsrelatie ontvangt;]4
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

