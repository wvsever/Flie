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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at 41b036391bc3f7a8a49758dd195d96ed4252553e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at 41b036391bc3f7a8a49758dd195d96ed4252553e"
 }
]
```

## lk-1a0e6b24-778e-44cf-8bc0-aad162799b18

- inputSha256: `d04ada4e5987b7a8af51b96568c84ba9db678a1cabcdc8ea803d5c254d378093`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-b5eb8640b8bd10de19b9e754 (context), civil-code-book-7-act-2026/p-bdf044f7ab7e59dc5b980492 (cited), civil-code-book-7-act-2026/p-d1d700e7bfe239958ba97678 (cited), civil-code-book-7-act-2026/p-ffd9754f6cb5fe4e36984176 (context), civil-code-book-7-act-2026/p-31ba883466d6b1851b49558e (cited), civil-code-book-7-act-2026/p-71c4f66c3894d05641af6f0e (context), civil-code-book-7-act-2026/p-579a0f8bb3a4b251143b7d6c (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a0e6b24-778e-44cf-8bc0-aad162799b18","kind":"deadline","title":"Book 7: a hotel guest who does not report damage to brought property immediately loses the claim against the hotelkeeper (Civil Code art. 7.4.52, from 1 September 2027)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-bdf044f7ab7e59dc5b980492","quote":"De hotelgast geeft kennis van de opgelopen schade onmiddellijk nadat hij daarvan kennis heeft."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-31ba883466d6b1851b49558e","quote":"De hotelhouder is aansprakelijk voor de beschadiging, vernieling of ontvreemding van de zaken die een hotelgast die in het hotel intrek neemt en er logeert, naar het hotel meebrengt."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-bdf044f7ab7e59dc5b980492","quote":"Als de hotelgast niet onmiddellijk kennis geeft, verliest hij het recht om de hotelhouder voor de schade aansprakelijk te stellen, behoudens wanneer de schade is veroorzaakt door een toerekenbare niet-nakoming van de hotelhouder of zijn hulppersonen."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-31ba883466d6b1851b49558e","quote":"Als meegebrachte zaken worden beschouwd:\n1° de zaken die zich in het hotel bevinden gedurende de tijd dat de hotelgast er slaapgelegenheid heeft;\n2° de zaken die de hotelhouder of zijn hulppersoon buiten het hotel onder hun toezicht nemen gedurende de tijd dat de hotelgast er een slaapgelegenheid ter beschikking heeft; en\n3° de zaken die de hotelhouder of zijn hulppersoon binnen of buiten het hotel onder hun toezicht nemen gedurende een redelijke tijd voor of na de tijd dat de hotelgast er een slaapgelegenheid ter beschikking heeft."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-d1d700e7bfe239958ba97678","quote":"De artikelen 7.4.47 tot 7.4.52 zijn niet van toepassing op:\n1° voertuigen en de zaken die tot hun lading behoren en ter plaatse zijn achtergelaten; en\n2° levende dieren."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.\nTenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:\n1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;\n2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"A hotel guest who lodges in the hotel and whose property brought to the hotel is damaged, destroyed or stolen.","evidenceIds":["e1","e2"]},"action":{"text":"Reports the damage immediately after learning of it. A guest who does not do so loses the right to hold the hotelkeeper liable for the damage.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Property counts as brought if it is in the hotel while the guest has sleeping accommodation there, or if the hotelkeeper or an auxiliary takes it into their care, in or outside the hotel, during that time or for a reasonable time before or after it.","evidenceIds":["e4"]}],"exceptions":[{"text":"The claim is not lost if the damage was caused by an attributable non-performance of the hotelkeeper or the auxiliaries of the hotelkeeper.","evidenceIds":["e3"]},{"text":"Arts. 7.4.47 to 7.4.52 do not apply to vehicles and the property belonging to their load that were left on site, or to live animals.","evidenceIds":["e5"]}],"timing":[{"text":"Immediately after the guest learns of the damage.","evidenceIds":["e1"]},{"text":"In force from 1 September 2027: the first day of the twelfth month after the month of publication, 23 September 2026 (art. 50). Book 7 applies to legal acts and facts after that date. Unless the parties agree otherwise, the earlier rules continue to apply to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation from an earlier act or fact (art. 49).","evidenceIds":["e6","e7","e8"]}],"limitations":["Act of 22 July 2026 with Book 7 of the Civil Code (numac 2026005775), read in the archived Justel copy. According to that copy the Acts of 27 August and 19 October 2026 changed only art. 2 of the Act, which contains the text of Book 7. The text here is the consolidated text of that copy; the two amending Acts themselves were not read.","The rules that apply before 1 September 2027 were not examined for this record and stay UNKNOWN here.","Other articles of the same section, such as those on the amount and the exclusion of liability, are not covered here.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-3aa87066-8218-4835-9c06-256bb0aee778

- inputSha256: `8fcd16246de608f3f38cfa8a22c825fd88063c93487ceafaab437338405d4eae`
- dependencyDigests: `{"lk-8129d1f2-f633-49a1-8a3f-ee4ca00a541e": "650dd30a622630e9dcd7b57d386b761db0fd610b177c5832ae0e7c3cb7f45b13"}`
- passages: civil-code-book-7-act-2026/p-0d8a5a7fd073816c3f34ca80 (context), civil-code-book-7-act-2026/p-40c9d47f5349a42df7fb80f4 (cited), civil-code-book-7-act-2026/p-599039b70c357e263520644f (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3aa87066-8218-4835-9c06-256bb0aee778","kind":"exception","title":"Book 7: a consumer may dissolve free of charge within thirty days when a change adversely affects a digital product (Civil Code art. 7.2.62, §§ 2 to 4, from 1 September 2027)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-40c9d47f5349a42df7fb80f4","quote":"§ 2. De consument heeft het recht het contract te ontbinden als de wijziging negatieve gevolgen heeft voor zijn toegang of het gebruik van het digitale product, tenzij die negatieve gevolgen onvoldoende ernstig zijn. In dat geval heeft hij het recht het contract kosteloos en binnen dertig dagen vanaf ontvangst van de informatie, of vanaf het tijdstip waarop de ondernemer het digitale product heeft gewijzigd, als dat later is, te ontbinden."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-40c9d47f5349a42df7fb80f4","quote":"§ 3. Als de consument het contract ontbindt overeenkomstig paragraaf 2, is artikel 7.2.59 van overeenkomstige toepassing."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-40c9d47f5349a42df7fb80f4","quote":"§ 4. De paragrafen 2 en 3 zijn niet van toepassing als de onderneming de consument de mogelijkheid heeft geboden om zonder extra kosten het digitale product zonder de wijziging te behouden, en het digitale product conform blijft."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-40c9d47f5349a42df7fb80f4","quote":"Dit artikel is niet van toepassing wanneer een gebundelde aanbieding elementen van een internettoegangsdienst of een nummergebaseerde interpersoonlijke communicatiedienst omvat."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.\nTenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:\n1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;\n2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"The consumer whose access to or use of a digital product is adversely affected by a change.","evidenceIds":["e1"]},"action":{"text":"May dissolve the contract free of charge; art. 7.2.59 on the consequences of dissolution applies by analogy.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"There is no right to dissolve if the adverse effects are not serious enough.","evidenceIds":["e1"]},{"text":"§§ 2 and 3 do not apply if the undertaking let the consumer keep the product without the change at no extra cost and the product remains in conformity.","evidenceIds":["e3"]},{"text":"The article does not apply where a bundled offer includes elements of an internet access service or a number-based interpersonal communications service.","evidenceIds":["e4"]}],"timing":[{"text":"Within thirty days from receipt of the information, or from the time at which the undertaking changed the product if that is later.","evidenceIds":["e1"]},{"text":"In force from 1 September 2027: the first day of the twelfth month after the month of publication, 23 September 2026 (art. 50). Book 7 applies to legal acts and facts after that date. Unless the parties agree otherwise, the earlier rules continue to apply to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation from an earlier act or fact (art. 49).","evidenceIds":["e5","e6","e7"]}],"limitations":["Act of 22 July 2026 with Book 7 of the Civil Code (numac 2026005775), read in the archived Justel copy. According to that copy the Acts of 27 August and 19 October 2026 changed only art. 2 of the Act, which contains the text of Book 7. The text here is the consolidated text of that copy; the two amending Acts themselves were not read.","The rules that apply before 1 September 2027 were not examined for this record and stay UNKNOWN here.","The contracts excluded by art. 7.2.40 fall outside these rules.","Split on 23 December 2026 from lk-7b7f06bf-5699-47cd-99d8-a8bcce7afde7; this record states only the right of the consumer to dissolve after a change (art. 7.2.62, §§ 2 to 4).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7b7f06bf-5699-47cd-99d8-a8bcce7afde7","evidenceIds":["e1"],"note":"Atomic successor: the right of the consumer to dissolve after a change (art. 7.2.62, §§ 2 to 4)."},{"type":"DEPENDS_ON","target":"lk-8129d1f2-f633-49a1-8a3f-ee4ca00a541e","evidenceIds":["e1"],"note":"The right arises from a change governed by § 1."}]}
```

## lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9

- inputSha256: `f446e4923cf9dc238384d16a727447c2ab4b434bbb7b3c304430378a1d682456`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-e267b33b237d4a2f27e05cb0 (context), civil-code-book-7-act-2026/p-6d4cf7182e8a0e67d6a90262 (cited), civil-code-book-7-act-2026/p-cced0ed69bf11b4cf7fdee4b (context), civil-code-book-7-act-2026/p-f83c490f687b0bcb32f8ecca (context), civil-code-book-7-act-2026/p-1d0d7be70e3c4138c56aacae (cited), civil-code-book-7-act-2026/p-0d8a5a7fd073816c3f34ca80 (context), civil-code-book-7-act-2026/p-40c9d47f5349a42df7fb80f4 (cited), civil-code-book-7-act-2026/p-599039b70c357e263520644f (context), civil-code-book-7-act-2026/p-a5640cb7f37f664b9a0f6970 (context), civil-code-book-7-act-2026/p-91183db713c34dbf3392c9a9 (cited), civil-code-book-7-act-2026/p-c828c2b1535ab4194a1e0fea (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9","kind":"financial","title":"Book 7: refund to the consumer after dissolution of a contract for a digital product (Civil Code art. 7.2.59, § 4, from 1 September 2027)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-6d4cf7182e8a0e67d6a90262","quote":"Bij ontbinding betaalt de onderneming de consument alle in het kader van het contract ontvangen bedragen terug."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-6d4cf7182e8a0e67d6a90262","quote":"De onderneming verricht onverwijld alle aan de consument verschuldigde terugbetalingen en in elk geval binnen 14 dagen vanaf de dag waarop de onderneming in kennis wordt gesteld van de beslissing van de consument om zich te beroepen op zijn recht op grond van artikel 7.2.57."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-6d4cf7182e8a0e67d6a90262","quote":"De onderneming rekent de consument voor die terugbetaling geen enkele kost aan."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-1d0d7be70e3c4138c56aacae","quote":"§ 1. Bij een conformiteitsgebrek heeft de consument in tweede instantie recht op prijsvermindering of ontbinding, enkel in de volgende gevallen:\n1° de onderneming heeft het goed niet overeenkomstig artikel 7.2.54 tot 7.2.56 hersteld of vervangen of heeft geweigerd dit te doen;\n2° een conformiteitsgebrek blijft bestaan ondanks de poging van de onderneming tot herstelling of vervanging;\n3° een conformiteitsgebrek is zo ernstig dat de prijsvermindering of de ontbinding onmiddellijk gerechtvaardigd zijn; of\n4° uit de omstandigheden of een verklaring van de onderneming duidelijk blijkt dat zij niet binnen een redelijke termijn of zonder ernstige overlast voor de consument het goed zal herstellen of vervangen."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-1d0d7be70e3c4138c56aacae","quote":"§ 3. De onderneming die meent dat het conformiteitsgebrek onvoldoende ernstig is om de ontbinding te rechtvaardigen, draagt daarvan de bewijslast."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-40c9d47f5349a42df7fb80f4","quote":"§ 3. Als de consument het contract ontbindt overeenkomstig paragraaf 2, is artikel 7.2.59 van overeenkomstige toepassing."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-6d4cf7182e8a0e67d6a90262","quote":"De onderneming gebruikt voor de terugbetaling hetzelfde betaalmiddel als dat waarmee de consument het digitale product heeft betaald, tenzij de consument uitdrukkelijk met een ander betaalmiddel instemt en op voorwaarde dat de consument als gevolg van deze terugbetaling niet gehouden is extra kosten te maken."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-91183db713c34dbf3392c9a9","quote":"De regels met betrekking tot het contract tot levering van een digitaal product zijn niet van toepassing op contracten met betrekking tot:\n1° het verstrekken van andere diensten dan digitale diensten, ongeacht of de ondernemer digitale formaten of middelen gebruikt om het resultaat van de dienst te behalen of aan de consument te leveren of door te geven;\n2° elektronische communicatiediensten, met uitzondering van nummeronafhankelijke interpersoonlijke communicatiediensten als bedoeld in artikel 2, 5/4°, van de wet van 13 juni 2005 betreffende de elektronische communicatie;\n3° gezondheidsdiensten die gezondheidswerkers aan patiënten verstrekken om de gezondheidstoestand van deze laatsten te beoordelen, te behouden of te herstellen, waaronder het voorschrijven, het verstrekken en het leveren van geneesmiddelen en medische hulpmiddelen;\n4° kansspelen in de zin van artikel 2, eerste lid, 1°, van de wet van 7 mei 1999 op de kansspelen, de weddenschappen, de kansspelinrichtingen en de bescherming van de spelers die elektronisch worden aangeboden of met andere communicatietechnologieën en op individueel verzoek van een afnemer van zulke diensten;\n5° financiële diensten als bedoeld in artikel I.8, 18°, van het Wetboek van economisch recht;\n6° software die de onderneming aanbiedt op basis van een vrije en open licentie waarvoor de consument geen prijs betaalt en wanneer de onderneming de persoonsgegevens die de consument verstrekt alleen verwerkt om de beveiliging, compatibiliteit of interoperabiliteit van die specifieke software te verbeteren;"},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-6d4cf7182e8a0e67d6a90262","quote":"In gevallen waarin het contract echter de levering omvat van het digitale product tegen betaling van een prijs en gedurende een periode, en het digitale product gedurende een periode vóór de ontbinding conform was, betaalt de onderneming aan de consument maar het evenredige deel van de betaalde prijs terug dat overeenkomt met de periode waarin het digitale product niet conform was, en elk deel van de prijs dat de consument vooraf heeft betaald voor de contractperiode die zou zijn overgebleven als het contract niet zou zijn ontbonden."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.\nTenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:\n1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;\n2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"The undertaking that supplied a digital product to a consumer.","evidenceIds":["e1"]},"action":{"text":"On dissolution refunds all amounts received under the contract, without delay and in any case within 14 days from the day on which it is informed of the decision of the consumer, and charges the consumer nothing for the refund.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Dissolution for lack of conformity is a secondary remedy. It is available only if the undertaking did not repair or replace, or refused to; if the lack of conformity remains despite an attempt; if it is so serious that dissolution is justified at once; or if it is clear that the undertaking will not remedy it within a reasonable time or without serious inconvenience (art. 7.2.57, § 1). The undertaking that considers the lack of conformity not serious enough bears the burden of proof (§ 3).","evidenceIds":["e4","e5"]},{"text":"The same rules apply by analogy when the consumer dissolves the contract because of a change to the digital product under art. 7.2.62, § 2 (art. 7.2.62, § 3).","evidenceIds":["e6"]},{"text":"The refund uses the same means of payment as the consumer used, unless the consumer expressly agrees to another means and provided that the refund causes the consumer no extra cost.","evidenceIds":["e7"]},{"text":"The rules do not cover the contracts excluded by art. 7.2.40, such as services other than digital services, most electronic communication services, health services, gambling, financial services and certain free open-source software.","evidenceIds":["e8"]}],"exceptions":[{"text":"If the product was supplied against a price over a period and conformed for a period before the dissolution, the undertaking refunds only the proportional part of the price for the period in which it did not conform, plus any part paid in advance for the period that would have remained.","evidenceIds":["e9"]}],"timing":[{"text":"Without delay and at the latest 14 days from the day on which the undertaking is informed of the decision of the consumer to rely on art. 7.2.57.","evidenceIds":["e2"]},{"text":"In force from 1 September 2027: the first day of the twelfth month after the month of publication, 23 September 2026 (art. 50). Book 7 applies to legal acts and facts after that date. Unless the parties agree otherwise, the earlier rules continue to apply to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation from an earlier act or fact (art. 49).","evidenceIds":["e10","e11","e12"]}],"limitations":["Act of 22 July 2026 with Book 7 of the Civil Code (numac 2026005775), read in the archived Justel copy. According to that copy the Acts of 27 August and 19 October 2026 changed only art. 2 of the Act, which contains the text of Book 7. The text here is the consolidated text of that copy; the two amending Acts themselves were not read.","The rules that apply before 1 September 2027 were not examined for this record and stay UNKNOWN here.","This is no rule on ordinary cancellation of a subscription.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-68ff246f-01a4-4405-b605-a1cd94a80433

- inputSha256: `ba2559da31a4913c54f6b60a7c2c11ba8e1da95236d28674f38b66b02dbb999b`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-cb4dc456c037f17bfabcf1aa (context), civil-code-book-7-act-2026/p-c2d7ab3181edcc60040db257 (cited), civil-code-book-7-act-2026/p-93046118375d93d7c633ab59 (context), civil-code-book-7-act-2026/p-60121aaf059fd7c3113c2539 (context), civil-code-book-7-act-2026/p-d27fa1d8533d104492d82cbb (cited), civil-code-book-7-act-2026/p-08a4d86b6805754460f6547b (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-68ff246f-01a4-4405-b605-a1cd94a80433","kind":"obligation","title":"Book 7: when the attachment is lifted, judicial sequestration ends and the sequestrator hands the property to the person subject to attachment (Civil Code art. 7.7.8, from 1 September 2027)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-c2d7ab3181edcc60040db257","quote":"Hoofdstuk 3. Gerechtelijk sekwester"},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-d27fa1d8533d104492d82cbb","quote":"Opheffing van het beslag dat de grondslag van het sekwester was, heeft van rechtswege de opheffing van het sekwester tot gevolg. De sekwester is verplicht het goed aan de beslagene te overhandigen."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-d27fa1d8533d104492d82cbb","quote":"Bij gedwongen verkoop van het goed in het kader van beslag overhandigt hij het goed overeenkomstig de instructies van de gerechtsdeurwaarder of de notaris die met de gedwongen verkoop is belast."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.\nTenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:\n1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;\n2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"The sequestrator in a judicial sequestration based on an attachment.","evidenceIds":["e1","e2"]},"action":{"text":"Hands the property to the person subject to attachment.","evidenceIds":["e2"]},"conditions":[{"text":"The attachment on which the sequestration was based is lifted. That ends the sequestration by operation of law.","evidenceIds":["e2"]}],"exceptions":[{"text":"In a forced sale the property goes where the bailiff or notary in charge directs.","evidenceIds":["e3"]}],"timing":[{"text":"In force from 1 September 2027: the first day of the twelfth month after the month of publication, 23 September 2026 (art. 50). Book 7 applies to legal acts and facts after that date. Unless the parties agree otherwise, the earlier rules continue to apply to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation from an earlier act or fact (art. 49).","evidenceIds":["e4","e5","e6"]}],"limitations":["Act of 22 July 2026 with Book 7 of the Civil Code (numac 2026005775), read in the archived Justel copy. According to that copy the Acts of 27 August and 19 October 2026 changed only art. 2 of the Act, which contains the text of Book 7. The text here is the consolidated text of that copy; the two amending Acts themselves were not read.","The rules that apply before 1 September 2027 were not examined for this record and stay UNKNOWN here.","A court may also end the sequestration at the request of any interested party and then decides who receives the property (art. 7.7.8, first paragraph); that case is not covered here.","The article stands in the chapter on judicial sequestration, not contractual sequestration. The rules of the Judicial Code on attachment were not read.","Split on 23 December 2026 from lk-cbb7d5d4-c9ad-4ca7-bc9f-2263e8b3c352; this record states only the handover after the attachment is lifted.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-cbb7d5d4-c9ad-4ca7-bc9f-2263e8b3c352","evidenceIds":["e2"],"note":"Atomic successor: the handover after the attachment is lifted."}]}
```

## lk-6dd73c4e-f49c-4bd8-a77c-d98cc8d191e3

- inputSha256: `7f5dd8a147ed01c9cdebed20519f10975b5e2b185d7840a618f76843535f4292`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-cb4dc456c037f17bfabcf1aa (context), civil-code-book-7-act-2026/p-c2d7ab3181edcc60040db257 (cited), civil-code-book-7-act-2026/p-93046118375d93d7c633ab59 (context), civil-code-book-7-act-2026/p-60121aaf059fd7c3113c2539 (context), civil-code-book-7-act-2026/p-d27fa1d8533d104492d82cbb (cited), civil-code-book-7-act-2026/p-08a4d86b6805754460f6547b (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6dd73c4e-f49c-4bd8-a77c-d98cc8d191e3","kind":"obligation","title":"Book 7: in a forced sale under an attachment the sequestrator hands over the property as the bailiff or notary directs (Civil Code art. 7.7.8, from 1 September 2027)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-c2d7ab3181edcc60040db257","quote":"Hoofdstuk 3. Gerechtelijk sekwester"},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-d27fa1d8533d104492d82cbb","quote":"Bij gedwongen verkoop van het goed in het kader van beslag overhandigt hij het goed overeenkomstig de instructies van de gerechtsdeurwaarder of de notaris die met de gedwongen verkoop is belast."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.\nTenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:\n1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;\n2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"The sequestrator in a judicial sequestration.","evidenceIds":["e1","e2"]},"action":{"text":"Hands over the property in accordance with the instructions of the bailiff or notary in charge of the forced sale.","evidenceIds":["e2"]},"conditions":[{"text":"The property is subject to a forced sale in the context of an attachment.","evidenceIds":["e2"]}],"timing":[{"text":"In force from 1 September 2027: the first day of the twelfth month after the month of publication, 23 September 2026 (art. 50). Book 7 applies to legal acts and facts after that date. Unless the parties agree otherwise, the earlier rules continue to apply to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation from an earlier act or fact (art. 49).","evidenceIds":["e3","e4","e5"]}],"limitations":["Act of 22 July 2026 with Book 7 of the Civil Code (numac 2026005775), read in the archived Justel copy. According to that copy the Acts of 27 August and 19 October 2026 changed only art. 2 of the Act, which contains the text of Book 7. The text here is the consolidated text of that copy; the two amending Acts themselves were not read.","The rules that apply before 1 September 2027 were not examined for this record and stay UNKNOWN here.","The article stands in the chapter on judicial sequestration, not contractual sequestration. The rules of the Judicial Code on attachment and forced sale were not read.","Split on 23 December 2026 from lk-cbb7d5d4-c9ad-4ca7-bc9f-2263e8b3c352; this record states only the handover in a forced sale.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-cbb7d5d4-c9ad-4ca7-bc9f-2263e8b3c352","evidenceIds":["e2"],"note":"Atomic successor: the handover in a forced sale."}]}
```

## lk-8129d1f2-f633-49a1-8a3f-ee4ca00a541e

- inputSha256: `650dd30a622630e9dcd7b57d386b761db0fd610b177c5832ae0e7c3cb7f45b13`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-0d8a5a7fd073816c3f34ca80 (context), civil-code-book-7-act-2026/p-40c9d47f5349a42df7fb80f4 (cited), civil-code-book-7-act-2026/p-599039b70c357e263520644f (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8129d1f2-f633-49a1-8a3f-ee4ca00a541e","kind":"prohibition","title":"Book 7: changes to a digital product beyond what conformity requires are allowed only under four conditions (Civil Code art. 7.2.62, § 1, from 1 September 2027)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-40c9d47f5349a42df7fb80f4","quote":"§ 1. Wanneer het contract bepaalt dat het digitale product geleverd of beschikbaar wordt gesteld aan de consument gedurende een bepaalde periode, kan de onderneming het digitale product maar onderwerpen aan wijzigingen die verder gaan dan wat nodig is om de conformiteit van het digitale product overeenkomstig de artikelen 7.2.42 tot 7.2.49 te handhaven, als aan de volgende voorwaarden is voldaan:"},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-40c9d47f5349a42df7fb80f4","quote":"het contract staat dergelijke wijzigingen toe en geeft er een gegronde reden voor;"},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-40c9d47f5349a42df7fb80f4","quote":"dergelijke wijzigingen worden aangebracht zonder extra kosten voor de consument;"},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-40c9d47f5349a42df7fb80f4","quote":"de consument is op duidelijke en begrijpelijke wijze van de wijziging in kennis gesteld;"},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-40c9d47f5349a42df7fb80f4","quote":"de consument wordt in de gevallen bedoeld in paragraaf 2 binnen een redelijke termijn van tevoren op een duurzame gegevensdrager in kennis gesteld van de kenmerken en het tijdstip van de wijziging, en van zijn ontbindingsrecht overeenkomstig paragraaf 2 of van de mogelijkheid tot behoud van het digitale product zonder wijziging overeenkomstig paragraaf 4."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-40c9d47f5349a42df7fb80f4","quote":"§ 2. De consument heeft het recht het contract te ontbinden als de wijziging negatieve gevolgen heeft voor zijn toegang of het gebruik van het digitale product, tenzij die negatieve gevolgen onvoldoende ernstig zijn. In dat geval heeft hij het recht het contract kosteloos en binnen dertig dagen vanaf ontvangst van de informatie, of vanaf het tijdstip waarop de ondernemer het digitale product heeft gewijzigd, als dat later is, te ontbinden."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-40c9d47f5349a42df7fb80f4","quote":"Dit artikel is niet van toepassing wanneer een gebundelde aanbieding elementen van een internettoegangsdienst of een nummergebaseerde interpersoonlijke communicatiedienst omvat."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.\nTenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:\n1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;\n2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"The undertaking that supplies a digital product, or makes it available, to a consumer for a period set in the contract.","evidenceIds":["e1"]},"action":{"text":"May change the digital product beyond what is needed to maintain its conformity only if all four conditions of art. 7.2.62, § 1, are met.","evidenceIds":["e1"]},"conditions":[{"text":"1° The contract allows such changes and gives a valid reason for them.","evidenceIds":["e2"]},{"text":"2° The changes are made without extra cost for the consumer.","evidenceIds":["e3"]},{"text":"3° The consumer is informed of the change in a clear and comprehensible way.","evidenceIds":["e4"]},{"text":"4° In the cases of § 2, the consumer is informed on a durable medium, a reasonable time in advance, of the features and time of the change and of the right to dissolve or the possibility to keep the product unchanged under § 4.","evidenceIds":["e5"]},{"text":"The cases of § 2 are changes that adversely affect the access to or use of the product, unless those effects are not serious enough.","evidenceIds":["e6"]}],"exceptions":[{"text":"The article does not apply where a bundled offer includes elements of an internet access service or a number-based interpersonal communications service.","evidenceIds":["e7"]}],"timing":[{"text":"In force from 1 September 2027: the first day of the twelfth month after the month of publication, 23 September 2026 (art. 50). Book 7 applies to legal acts and facts after that date. Unless the parties agree otherwise, the earlier rules continue to apply to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation from an earlier act or fact (art. 49).","evidenceIds":["e8","e9","e10"]}],"limitations":["Act of 22 July 2026 with Book 7 of the Civil Code (numac 2026005775), read in the archived Justel copy. According to that copy the Acts of 27 August and 19 October 2026 changed only art. 2 of the Act, which contains the text of Book 7. The text here is the consolidated text of that copy; the two amending Acts themselves were not read.","The rules that apply before 1 September 2027 were not examined for this record and stay UNKNOWN here.","The contracts excluded by art. 7.2.40 fall outside these rules.","Split on 23 December 2026 from lk-7b7f06bf-5699-47cd-99d8-a8bcce7afde7; this record states only the conditions for changes by the undertaking (art. 7.2.62, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7b7f06bf-5699-47cd-99d8-a8bcce7afde7","evidenceIds":["e1"],"note":"Atomic successor: the conditions for changes by the undertaking (art. 7.2.62, § 1)."}]}
```

## lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101

- inputSha256: `17bfc12555fa08a8b25640cd03bbed94082b73c41a9ecb803f15e93dad44c8e2`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-3a3533433baab0ee5b8417ee (context), civil-code-book-7-act-2026/p-390e0805b7582151bd7f8986 (cited), civil-code-book-7-act-2026/p-2cd9d0ddcc634f5eb610801b (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101","kind":"deadline","title":"Book 7: rebuttable presumption that a defect in a digital product existed at delivery (Civil Code art. 7.2.49, from 1 September 2027)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-390e0805b7582151bd7f8986","quote":"Het conformiteitsgebrek bij een contract tot levering van een digitaal product dat een enkele levering of een reeks afzonderlijke leveringen omvat, dat binnen een jaar vanaf de levering aan het licht komt, wordt vermoed, tot bewijs van het tegendeel, te hebben bestaan bij de levering."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-390e0805b7582151bd7f8986","quote":"Bij continue levering gedurende een bepaalde periode is het vermoeden van toepassing gedurende deze periode."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-390e0805b7582151bd7f8986","quote":"Om na te gaan of de oorzaak van een conformiteitsgebrek van het digitale product toe te schrijven is aan de digitale omgeving van de consument op de tijdstippen bepaald in paragraaf 1, werkt de consument samen met de onderneming, voor zover dit redelijkerwijze mogelijk en noodzakelijk is. De medewerkingsplicht wordt beperkt tot de technisch beschikbare middelen die voor de consument het minst ingrijpend zijn."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-390e0805b7582151bd7f8986","quote":"Het vermoeden bedoeld in paragraaf 1, is niet van toepassing wanneer de onderneming aantoont dat de digitale omgeving van de consument niet compatibel is met de technische vereisten van het digitale product en de onderneming de consument voor de contractsluiting op duidelijke en begrijpelijke wijze op de hoogte heeft gesteld van deze vereisten."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-390e0805b7582151bd7f8986","quote":"Als de consument verzuimt samen te werken en als de onderneming de consument voor de contractsluiting op duidelijke en begrijpelijke wijze van deze vereiste op de hoogte heeft gesteld, draagt de consument de bewijslast van het bestaan van het conformiteitsgebrek op de tijdstippen bepaald in paragraaf 1."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.\nTenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:\n1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;\n2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"The undertaking that supplied a digital product to a consumer.","evidenceIds":["e1"]},"action":{"text":"Must rebut the presumption that a lack of conformity that comes to light within one year from delivery existed at delivery, for a single delivery or a series of separate deliveries.","evidenceIds":["e1"]},"conditions":[{"text":"For continuous supply over a period the presumption applies during that period.","evidenceIds":["e2"]},{"text":"To find out whether the cause lies in the digital environment of the consumer, the consumer cooperates with the undertaking in so far as this is reasonably possible and necessary, limited to the technically available means that are least intrusive for the consumer.","evidenceIds":["e3"]}],"exceptions":[{"text":"The presumption does not apply if the undertaking shows that the digital environment of the consumer is not compatible with the technical requirements of the product and that it informed the consumer of those requirements in a clear and comprehensible way before the contract was concluded.","evidenceIds":["e4"]},{"text":"If the consumer fails to cooperate and the undertaking informed the consumer clearly and comprehensibly of that requirement before the contract was concluded, the consumer bears the burden of proof that the lack of conformity existed at the times of § 1.","evidenceIds":["e5"]}],"timing":[{"text":"In force from 1 September 2027: the first day of the twelfth month after the month of publication, 23 September 2026 (art. 50). Book 7 applies to legal acts and facts after that date. Unless the parties agree otherwise, the earlier rules continue to apply to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation from an earlier act or fact (art. 49).","evidenceIds":["e6","e7","e8"]}],"quantities":[{"text":"One year from delivery.","evidenceIds":["e1"]}],"limitations":["Act of 22 July 2026 with Book 7 of the Civil Code (numac 2026005775), read in the archived Justel copy. According to that copy the Acts of 27 August and 19 October 2026 changed only art. 2 of the Act, which contains the text of Book 7. The text here is the consolidated text of that copy; the two amending Acts themselves were not read.","The rules that apply before 1 September 2027 were not examined for this record and stay UNKNOWN here.","This is a rule on the burden of proof, not a guarantee period. Art. 7.2.50 sets the guarantee periods and is not covered here.","The contracts excluded by art. 7.2.40 fall outside these rules.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-f9547b27-8111-4f15-b752-f041d732adba

- inputSha256: `e614f40c310f281dfefd091979773c54281914e21721e576af54f2e8452e4206`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-d9fb4c78db4e9194bc4c2584 (context), civil-code-book-7-act-2026/p-9ce86beda78f17f9b5f64360 (cited), civil-code-book-7-act-2026/p-c4d2c8801e3706b46a720969 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (context), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9547b27-8111-4f15-b752-f041d732adba","kind":"amendment","title":"Companies and Associations Code art. 1:10, § 1 (new text, from 1 September 2027): the company bears the risk of property contributed in ownership, unless otherwise agreed","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-9ce86beda78f17f9b5f64360","quote":"In artikel 1:10 van het Wetboek van vennootschappen en verenigingen, gewijzigd bij de wet van 28 april 2022, wordt paragraaf 1 als volgt vervangen:\n\" § 1. Tenzij anders is overeengekomen, draagt de vennootschap overeenkomstig artikel 5.80 van het Burgerlijk Wetboek het risico van het goed dat het voorwerp is van een inbreng in eigendom.\"."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"}],"actor":{"text":"The company that receives a contribution in ownership.","evidenceIds":["e1"]},"action":{"text":"Bears the risk of the contributed property in accordance with art. 5.80 of the Civil Code.","evidenceIds":["e1"]},"exceptions":[{"text":"The parties may agree otherwise.","evidenceIds":["e1"]}],"timing":[{"text":"In force from 1 September 2027. Art. 21 of the Act of 22 July 2026 replaces art. 1:10, § 1, and is not among the articles that start earlier (art. 50).","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Act of 22 July 2026 (numac 2026005775), art. 21, read in the archived Justel copy. The article amends the Companies and Associations Code; it is not a rule of Book 7 of the Civil Code.","The transitional rule of art. 49 speaks of the provisions of Book 7. Whether it also covers art. 21 is UNKNOWN.","The wording of art. 1:10 that applies until 31 August 2027 was not read and stays UNKNOWN.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-fb78d612-27a7-4af7-adea-575cf340fdf1

- inputSha256: `b471f3864f3189c1a259e2e29ee9bc123738e13d2a2ffd9915df57d49bd971e8`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-e267b33b237d4a2f27e05cb0 (context), civil-code-book-7-act-2026/p-6d4cf7182e8a0e67d6a90262 (cited), civil-code-book-7-act-2026/p-cced0ed69bf11b4cf7fdee4b (context), civil-code-book-7-act-2026/p-f83c490f687b0bcb32f8ecca (context), civil-code-book-7-act-2026/p-1d0d7be70e3c4138c56aacae (cited), civil-code-book-7-act-2026/p-0d8a5a7fd073816c3f34ca80 (context), civil-code-book-7-act-2026/p-40c9d47f5349a42df7fb80f4 (cited), civil-code-book-7-act-2026/p-599039b70c357e263520644f (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fb78d612-27a7-4af7-adea-575cf340fdf1","kind":"obligation","title":"Book 7: after dissolution the undertaking makes content other than personal data available to the consumer on request (Civil Code art. 7.2.59, § 5, from 1 September 2027)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-6d4cf7182e8a0e67d6a90262","quote":"Behalve in de situaties bedoeld in het tweede lid, 1° tot 3°, maakt de onderneming op verzoek van de consument alle andere inhoud dan persoonsgegevens beschikbaar die de consument bij het gebruik van het door de onderneming geleverde digitale product had verstrekt of gecreëerd."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-6d4cf7182e8a0e67d6a90262","quote":"Bij ontbinding betaalt de onderneming de consument alle in het kader van het contract ontvangen bedragen terug."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-6d4cf7182e8a0e67d6a90262","quote":"De consument heeft het recht die digitale inhoud kosteloos op te vragen binnen een redelijke termijn, in een gangbaar en machinaal leesbaar gegevensformaat en zonder belemmeringen door de onderneming."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-1d0d7be70e3c4138c56aacae","quote":"§ 1. Bij een conformiteitsgebrek heeft de consument in tweede instantie recht op prijsvermindering of ontbinding, enkel in de volgende gevallen:\n1° de onderneming heeft het goed niet overeenkomstig artikel 7.2.54 tot 7.2.56 hersteld of vervangen of heeft geweigerd dit te doen;\n2° een conformiteitsgebrek blijft bestaan ondanks de poging van de onderneming tot herstelling of vervanging;\n3° een conformiteitsgebrek is zo ernstig dat de prijsvermindering of de ontbinding onmiddellijk gerechtvaardigd zijn; of\n4° uit de omstandigheden of een verklaring van de onderneming duidelijk blijkt dat zij niet binnen een redelijke termijn of zonder ernstige overlast voor de consument het goed zal herstellen of vervangen."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-40c9d47f5349a42df7fb80f4","quote":"§ 3. Als de consument het contract ontbindt overeenkomstig paragraaf 2, is artikel 7.2.59 van overeenkomstige toepassing."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-6d4cf7182e8a0e67d6a90262","quote":"De onderneming ziet af van het gebruik van andere inhoud dan persoonsgegevens die de consument had verstrekt of gecreëerd bij het gebruik van het geleverde digitale product, behalve als die inhoud:\n1° geen nut heeft buiten de context van het geleverde digitale product;\n2° alleen verband houdt met de activiteit van de consument bij het gebruik van het geleverde digitale product;\n3° door de onderneming met andere gegevens is samengevoegd en niet of alleen met bovenmatige inspanningen kan worden ontvlochten; of\n4° door de consument en anderen gezamenlijk is gegenereerd, en andere consumenten die inhoud kunnen blijven gebruiken."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.\nTenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:\n1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;\n2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"The undertaking that supplied a digital product under a contract that the consumer dissolved.","evidenceIds":["e1","e2"]},"action":{"text":"On request makes available to the consumer all content other than personal data that the consumer provided or created when using the digital product. The consumer may obtain it free of charge, within a reasonable time, in a commonly used and machine-readable format and without hindrance.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The contract for the digital product was dissolved; dissolution is a remedy for lack of conformity under art. 7.2.57 and applies by analogy after a change under art. 7.2.62, § 2.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"There is no such duty for content that 1° has no use outside the context of the digital product; 2° relates only to the activity of the consumer when using it; or 3° was combined with other data by the undertaking and cannot be separated, or only with disproportionate effort.","evidenceIds":["e1","e6"]},{"text":"Content generated jointly by the consumer and others (4°) must still be made available on request. Case 4° only allows the undertaking to go on using that content where other consumers can continue to use it.","evidenceIds":["e6","e1"]}],"timing":[{"text":"In force from 1 September 2027: the first day of the twelfth month after the month of publication, 23 September 2026 (art. 50). Book 7 applies to legal acts and facts after that date. Unless the parties agree otherwise, the earlier rules continue to apply to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation from an earlier act or fact (art. 49).","evidenceIds":["e7","e8","e9"]}],"limitations":["Act of 22 July 2026 with Book 7 of the Civil Code (numac 2026005775), read in the archived Justel copy. According to that copy the Acts of 27 August and 19 October 2026 changed only art. 2 of the Act, which contains the text of Book 7. The text here is the consolidated text of that copy; the two amending Acts themselves were not read.","The rules that apply before 1 September 2027 were not examined for this record and stay UNKNOWN here.","Personal data follow the General Data Protection Regulation, which has its own right to portability.","The contracts excluded by art. 7.2.40 fall outside these rules.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### civil-code-book-7-act-2026 p-b5eb8640b8bd10de19b9e754 (context by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18)

```text
Art. 7.4.51. Verpakking
De hotelhouder kan verlangen dat de hem door de hotelgast toevertrouwde zaken in een afgesloten of verzegelde verpakking zijn opgeborgen.
```

### civil-code-book-7-act-2026 p-bdf044f7ab7e59dc5b980492 (cited by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18)

```text
Art. 7.4.52. Kennisgevingstermijn
De hotelgast geeft kennis van de opgelopen schade onmiddellijk nadat hij daarvan kennis heeft.
Als de hotelgast niet onmiddellijk kennis geeft, verliest hij het recht om de hotelhouder voor de schade aansprakelijk te stellen, behoudens wanneer de schade is veroorzaakt door een toerekenbare niet-nakoming van de hotelhouder of zijn hulppersonen.
```

### civil-code-book-7-act-2026 p-d1d700e7bfe239958ba97678 (cited by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18)

```text
Art. 7.4.53. Uitsluitingen
De artikelen 7.4.47 tot 7.4.52 zijn niet van toepassing op:
1° voertuigen en de zaken die tot hun lading behoren en ter plaatse zijn achtergelaten; en
2° levende dieren.
```

### civil-code-book-7-act-2026 p-ffd9754f6cb5fe4e36984176 (context by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18)

```text
Art. 7.4.46. Bevoegdheidsoverschrijding door de lasthebber
Indien de lasthebber zijn vertegenwoordigingsbevoegdheid overschrijdt, is artikel 1.8, §§ 4 en 5, van toepassing.
Hoofdstuk 2. Hotelbewaargeving
```

### civil-code-book-7-act-2026 p-31ba883466d6b1851b49558e (cited by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18)

```text
Art. 7.4.47. Aansprakelijkheid van de hotelhouder
§ 1. De hotelhouder is aansprakelijk voor de beschadiging, vernieling of ontvreemding van de zaken die een hotelgast die in het hotel intrek neemt en er logeert, naar het hotel meebrengt.
Als meegebrachte zaken worden beschouwd:
1° de zaken die zich in het hotel bevinden gedurende de tijd dat de hotelgast er slaapgelegenheid heeft;
2° de zaken die de hotelhouder of zijn hulppersoon buiten het hotel onder hun toezicht nemen gedurende de tijd dat de hotelgast er een slaapgelegenheid ter beschikking heeft; en
3° de zaken die de hotelhouder of zijn hulppersoon binnen of buiten het hotel onder hun toezicht nemen gedurende een redelijke tijd voor of na de tijd dat de hotelgast er een slaapgelegenheid ter beschikking heeft.
§ 2. Artikel 8.9 is niet van toepassing op de aansprakelijkheid van de hotelhouder bedoeld in paragraaf 1.
```

### civil-code-book-7-act-2026 p-71c4f66c3894d05641af6f0e (context by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18)

```text
Art. 7.4.48. Omvang van de aansprakelijkheid
§ 1. De in artikel 7.4.47 bedoelde aansprakelijkheid van de hotelhouder is per schadegeval beperkt tot 100 maal de logiesprijs per dag van de slaapgelegenheid.
De Koning kan, in voorkomend geval, de gegevens voor het vaststellen van de logiesprijs bepalen.
§ 2. In afwijking van paragraaf 1, is de aansprakelijkheid van de hotelhouder onbeperkt:
1° wanneer de zaken in handen van de hotelhouder of zijn hulppersonen, ter bewaring zijn gegeven;
2° wanneer de hotelhouder heeft geweigerd zaken in bewaring te nemen, terwijl hij op grond van artikel 7.4.50 tot bewaarneming van de desbetreffende zaken verplicht is;
3° wanneer de beschadiging, de vernieling of de ontvreemding van de in artikel 7.4.47 bedoelde zaken het gevolg is van een toerekenbare niet-nakoming van de hotelhouder of van zijn hulppersonen.
```

### civil-code-book-7-act-2026 p-579a0f8bb3a4b251143b7d6c (context by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18)

```text
Art. 7.4.54. Statuut
Ieder beding waarbij de hotelhouder van zijn aansprakelijkheid vóór het schadelijk feit wordt bevrijd, wordt voor niet-geschreven gehouden.
Hoofdstuk 3. Bijzondere bepalingen voor bepaalde onroerende dienstencontracten
Afdeling 1. Dienstencontract betreffende een onroerend bouwwerk
```

### civil-code-book-7-act-2026 p-9b050d20d4c883a5b70e6267 (cited by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18, lk-3aa87066-8218-4835-9c06-256bb0aee778, lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9, lk-68ff246f-01a4-4405-b605-a1cd94a80433, lk-6dd73c4e-f49c-4bd8-a77c-d98cc8d191e3, lk-8129d1f2-f633-49a1-8a3f-ee4ca00a541e, lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101, lk-f9547b27-8111-4f15-b752-f041d732adba, lk-fb78d612-27a7-4af7-adea-575cf340fdf1)

```text
Art. 49. De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-7-act-2026 p-a1b1b703e0b194d9db44abbe (cited by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18, lk-3aa87066-8218-4835-9c06-256bb0aee778, lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9, lk-68ff246f-01a4-4405-b605-a1cd94a80433, lk-6dd73c4e-f49c-4bd8-a77c-d98cc8d191e3, lk-8129d1f2-f633-49a1-8a3f-ee4ca00a541e, lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101, lk-f9547b27-8111-4f15-b752-f041d732adba, lk-fb78d612-27a7-4af7-adea-575cf340fdf1)

```text
Art. 50. Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### civil-code-book-7-act-2026 p-5b6ea5b8f1133c3afcd8e3f1 (context by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18, lk-3aa87066-8218-4835-9c06-256bb0aee778, lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9, lk-68ff246f-01a4-4405-b605-a1cd94a80433, lk-6dd73c4e-f49c-4bd8-a77c-d98cc8d191e3, lk-8129d1f2-f633-49a1-8a3f-ee4ca00a541e, lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101, lk-f9547b27-8111-4f15-b752-f041d732adba, lk-fb78d612-27a7-4af7-adea-575cf340fdf1)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-0743 Integraal Verslag : 16 juli 2026
```

### civil-code-book-7-act-2026 p-01593d547a6ddaa2caf5a56e (context by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18, lk-3aa87066-8218-4835-9c06-256bb0aee778, lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9, lk-68ff246f-01a4-4405-b605-a1cd94a80433, lk-6dd73c4e-f49c-4bd8-a77c-d98cc8d191e3, lk-8129d1f2-f633-49a1-8a3f-ee4ca00a541e, lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101, lk-f9547b27-8111-4f15-b752-f041d732adba, lk-fb78d612-27a7-4af7-adea-575cf340fdf1)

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

### civil-code-book-7-act-2026 p-da7fd04b0ab41bd3c847781a (cited by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18, lk-3aa87066-8218-4835-9c06-256bb0aee778, lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9, lk-68ff246f-01a4-4405-b605-a1cd94a80433, lk-6dd73c4e-f49c-4bd8-a77c-d98cc8d191e3, lk-8129d1f2-f633-49a1-8a3f-ee4ca00a541e, lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101, lk-f9547b27-8111-4f15-b752-f041d732adba, lk-fb78d612-27a7-4af7-adea-575cf340fdf1)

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

### civil-code-book-7-act-2026 p-816dfffbce92f163f1326254 (context by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18, lk-3aa87066-8218-4835-9c06-256bb0aee778, lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9, lk-68ff246f-01a4-4405-b605-a1cd94a80433, lk-6dd73c4e-f49c-4bd8-a77c-d98cc8d191e3, lk-8129d1f2-f633-49a1-8a3f-ee4ca00a541e, lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101, lk-f9547b27-8111-4f15-b752-f041d732adba, lk-fb78d612-27a7-4af7-adea-575cf340fdf1)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### civil-code-book-7-act-2026 p-7185c63506fb839b07bfd8b0 (context by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18, lk-3aa87066-8218-4835-9c06-256bb0aee778, lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9, lk-68ff246f-01a4-4405-b605-a1cd94a80433, lk-6dd73c4e-f49c-4bd8-a77c-d98cc8d191e3, lk-8129d1f2-f633-49a1-8a3f-ee4ca00a541e, lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101, lk-fb78d612-27a7-4af7-adea-575cf340fdf1)

```text
Art. 48. De artikelen VI.43 en VI.44 van het Wetboek van economisch recht worden opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### civil-code-book-7-act-2026 p-0d8a5a7fd073816c3f34ca80 (context by lk-3aa87066-8218-4835-9c06-256bb0aee778, lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9, lk-8129d1f2-f633-49a1-8a3f-ee4ca00a541e, lk-fb78d612-27a7-4af7-adea-575cf340fdf1)

```text
Art. 7.2.61. Verhaal
Als de onderneming tegenover de consument aansprakelijk is wegens een conformiteitsgebrek dat toe te schrijven is aan een persoon in een eerdere schakel van de contractketen die tot de contractsluiting geleid heeft, kan de onderneming tegen deze persoon verhaal nemen op grond van diens contractuele aansprakelijkheid met betrekking tot het consumptiegoed, huisdier of digitale product, zonder dat een contractueel beding dat die aansprakelijkheid beperkt of opheft, haar kan worden tegengeworpen.
Onderafdeling 5. Wijziging van een digitaal product
```

### civil-code-book-7-act-2026 p-40c9d47f5349a42df7fb80f4 (cited by lk-3aa87066-8218-4835-9c06-256bb0aee778, lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9, lk-8129d1f2-f633-49a1-8a3f-ee4ca00a541e, lk-fb78d612-27a7-4af7-adea-575cf340fdf1)

```text
Art. 7.2.62. Wijziging van een digitaal product
§ 1. Wanneer het contract bepaalt dat het digitale product geleverd of beschikbaar wordt gesteld aan de consument gedurende een bepaalde periode, kan de onderneming het digitale product maar onderwerpen aan wijzigingen die verder gaan dan wat nodig is om de conformiteit van het digitale product overeenkomstig de artikelen 7.2.42 tot 7.2.49 te handhaven, als aan de volgende voorwaarden is voldaan:
1° het contract staat dergelijke wijzigingen toe en geeft er een gegronde reden voor;
2° dergelijke wijzigingen worden aangebracht zonder extra kosten voor de consument;
3° de consument is op duidelijke en begrijpelijke wijze van de wijziging in kennis gesteld; en
4° de consument wordt in de gevallen bedoeld in paragraaf 2 binnen een redelijke termijn van tevoren op een duurzame gegevensdrager in kennis gesteld van de kenmerken en het tijdstip van de wijziging, en van zijn ontbindingsrecht overeenkomstig paragraaf 2 of van de mogelijkheid tot behoud van het digitale product zonder wijziging overeenkomstig paragraaf 4.
§ 2. De consument heeft het recht het contract te ontbinden als de wijziging negatieve gevolgen heeft voor zijn toegang of het gebruik van het digitale product, tenzij die negatieve gevolgen onvoldoende ernstig zijn. In dat geval heeft hij het recht het contract kosteloos en binnen dertig dagen vanaf ontvangst van de informatie, of vanaf het tijdstip waarop de ondernemer het digitale product heeft gewijzigd, als dat later is, te ontbinden.
§ 3. Als de consument het contract ontbindt overeenkomstig paragraaf 2, is artikel 7.2.59 van overeenkomstige toepassing.
§ 4. De paragrafen 2 en 3 zijn niet van toepassing als de onderneming de consument de mogelijkheid heeft geboden om zonder extra kosten het digitale product zonder de wijziging te behouden, en het digitale product conform blijft.
§ 5. Dit artikel is niet van toepassing wanneer een gebundelde aanbieding elementen van een internettoegangsdienst of een nummergebaseerde interpersoonlijke communicatiedienst omvat.
Onderafdeling 6. Commerciële garantie
```

### civil-code-book-7-act-2026 p-599039b70c357e263520644f (context by lk-3aa87066-8218-4835-9c06-256bb0aee778, lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9, lk-8129d1f2-f633-49a1-8a3f-ee4ca00a541e, lk-fb78d612-27a7-4af7-adea-575cf340fdf1)

```text
Art. 7.2.63. Definitie
Een commerciële garantie is iedere verbintenis van de onderneming met inbegrip van een producent, hierna de garant genoemd, om boven wat hij wettelijk verplicht is vanuit de conformiteitsgarantie, aan de consument de prijs terug te betalen of het goed op enigerlei wijze te vervangen, te herstellen of te onderhouden als het niet voldoet aan de specificaties of aan andere vereisten die geen verband houden met de conformiteit, die vermeld zijn in de garantieverklaring of in de reclame ten tijde van of vóór de contractsluiting.
```

### civil-code-book-7-act-2026 p-e267b33b237d4a2f27e05cb0 (context by lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9, lk-fb78d612-27a7-4af7-adea-575cf340fdf1)

```text
Art. 7.2.58. Subsidiaire sancties bij een huisdier
§ 1. Onverminderd de toepassing van artikel 7.2.57, maakt de consument bij een conformiteitsgebrek van een huisdier aanspraak op prijsvermindering of ontbinding als:
1° uit de omstandigheden of een verklaring van de onderneming duidelijk blijkt dat het huisdier niet zal genezen of niet zonder ernstige overlast voor het huisdier of voor de consument zal worden vervangen;
2° het huisdier als gevolg van een conformiteitsgebrek is overleden; of
3° de kostprijs om het huisdier te genezen, hoger is dan de wettelijke beperking in artikel 7.2.56, § 1.
§ 2. De consument is niet gehouden het huisdier terug te bezorgen aan de onderneming als het door een conformiteitsgebrek overleden is. In dit geval betaalt de onderneming de kosten terug van een onafhankelijke autopsie die de consument heeft laten uitvoeren voor zover deze noodzakelijk is voor de vaststelling van een conformiteitsgebrek en deze daadwerkelijk heeft geleid tot de vaststelling van een conformiteitsgebrek waarvoor de onderneming aansprakelijk is. De consument die zich op deze paragraaf wil beroepen, stelt de onderneming vooraf in kennis van zijn voornemen een autopsie te laten uitvoeren en van de identiteit van de onafhankelijke deskundige die hij met de autopsie wil belasten.
```

### civil-code-book-7-act-2026 p-6d4cf7182e8a0e67d6a90262 (cited by lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9, lk-fb78d612-27a7-4af7-adea-575cf340fdf1)

```text
Art. 7.2.59. Subsidiaire sancties bij een digitaal product
§ 1. Na de ontbinding ziet de consument af van het gebruik van het digitale product en van de terbeschikkingstelling daarvan aan derden.
§ 2. Als de digitale inhoud op een materiële gegevensdrager werd geleverd, geeft de consument deze op verzoek en op kosten van de onderneming onverwijld terug. Als de onderneming besluit om teruggave van de materiële gegevensdrager te verzoeken, moet zij haar verzoek binnen 14 dagen indienen vanaf de dag waarop de onderneming in kennis wordt gesteld van de beslissing van de consument om te ontbinden.
§ 3. De consument is niet gehouden te betalen voor het gebruik of genot van het digitale product in de periode voorafgaand aan de ontbinding waarin het digitale product niet conform was.
§ 4. Bij ontbinding betaalt de onderneming de consument alle in het kader van het contract ontvangen bedragen terug.
In gevallen waarin het contract echter de levering omvat van het digitale product tegen betaling van een prijs en gedurende een periode, en het digitale product gedurende een periode vóór de ontbinding conform was, betaalt de onderneming aan de consument maar het evenredige deel van de betaalde prijs terug dat overeenkomt met de periode waarin het digitale product niet conform was, en elk deel van de prijs dat de consument vooraf heeft betaald voor de contractperiode die zou zijn overgebleven als het contract niet zou zijn ontbonden.
De onderneming verricht onverwijld alle aan de consument verschuldigde terugbetalingen en in elk geval binnen 14 dagen vanaf de dag waarop de onderneming in kennis wordt gesteld van de beslissing van de consument om zich te beroepen op zijn recht op grond van artikel 7.2.57.
De onderneming gebruikt voor de terugbetaling hetzelfde betaalmiddel als dat waarmee de consument het digitale product heeft betaald, tenzij de consument uitdrukkelijk met een ander betaalmiddel instemt en op voorwaarde dat de consument als gevolg van deze terugbetaling niet gehouden is extra kosten te maken.
De onderneming rekent de consument voor die terugbetaling geen enkele kost aan.
§ 5. De onderneming kan elk verder gebruik van het digitale product door de consument beletten, met name door het digitale product voor de consument ontoegankelijk te maken of door het gebruikersaccount van de consument onbruikbaar te maken, onverminderd de rechten van de consument met betrekking tot de persoonsgegevens.
De onderneming ziet af van het gebruik van andere inhoud dan persoonsgegevens die de consument had verstrekt of gecreëerd bij het gebruik van het geleverde digitale product, behalve als die inhoud:
1° geen nut heeft buiten de context van het geleverde digitale product;
2° alleen verband houdt met de activiteit van de consument bij het gebruik van het geleverde digitale product;
3° door de onderneming met andere gegevens is samengevoegd en niet of alleen met bovenmatige inspanningen kan worden ontvlochten; of
4° door de consument en anderen gezamenlijk is gegenereerd, en andere consumenten die inhoud kunnen blijven gebruiken.
Behalve in de situaties bedoeld in het tweede lid, 1° tot 3°, maakt de onderneming op verzoek van de consument alle andere inhoud dan persoonsgegevens beschikbaar die de consument bij het gebruik van het door de onderneming geleverde digitale product had verstrekt of gecreëerd.
De consument heeft het recht die digitale inhoud kosteloos op te vragen binnen een redelijke termijn, in een gangbaar en machinaal leesbaar gegevensformaat en zonder belemmeringen door de onderneming.
```

### civil-code-book-7-act-2026 p-cced0ed69bf11b4cf7fdee4b (context by lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9, lk-fb78d612-27a7-4af7-adea-575cf340fdf1)

```text
Art. 7.2.60. Buitengerechtelijke inwerkingstelling van sancties
De sancties bepaald in de artikelen 7.2.54 tot 7.2.59 kunnen buitengerechtelijk in werking worden gesteld door middel van een schriftelijke kennisgeving op risico van de consument.
```

### civil-code-book-7-act-2026 p-f83c490f687b0bcb32f8ecca (context by lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9, lk-fb78d612-27a7-4af7-adea-575cf340fdf1)

```text
Art. 7.2.56. Primaire sancties bij een huisdier
§ 1. De herstelling, inclusief de behandeling door een dierenarts, of de vervanging van een huisdier wordt verricht:
1° zonder dat de consument de noodzakelijke kosten moet dragen om het huisdier conform te maken, met dien verstande dat de kosten die de onderneming in voorkomend geval moet dragen om het huisdier te genezen, niet meer kunnen bedragen dan:
- driehonderd procent op de schijf van de aankoopprijs van het huisdier tussen 0,01 euro en 500 euro;
- tweehonderd procent op de schijf van de aankoopprijs van het huisdier tussen 500,01 euro en 1500 euro; en
- honderd procent op de schijf van de aankoopprijs van het huisdier die meer bedraagt dan 1500 euro.
De Koning kan, bij een besluit vastgelegd na overleg in de ministerraad, deze bedragen of percentages aanpassen.
De onderneming wijst de consument zowel in het contract als bij de uitoefening van het recht op herstelling van het huisdier op deze beperking.
Deze beperking is niet van toepassing als de onderneming te kwader trouw was of als deze de door of krachtens de wet vereiste erkennings-, vergunnings-, quarantaine- of kwekerijvoorwaarden niet heeft gerespecteerd;
2° binnen een redelijke termijn na het tijdstip waarop de onderneming door de consument in kennis is gesteld van het conformiteitsgebrek, met dien verstande dat de onderneming in voorkomend geval zo snel als mogelijk de nodige maatregelen moet nemen met het oog op de behandeling van het huisdier door een dierenarts; en
3° zonder ernstige overlast voor de consument of het huisdier. De onderneming kan de herstelling als sanctie weigeren als dit manifest in strijd is met het belang van het huisdier.
§ 2. Tenzij het huisdier is overleden als gevolg van een conformiteitsgebrek, stelt de consument het huisdier bij een herstelling of vervanging onverwijld ter beschikking van de onderneming. De onderneming neemt het te vervangen huisdier op haar kosten terug. In afwijking hiervan kan de consument, indien voor de gezondheid van het huisdier een onmiddellijke behandeling door een dierenarts redelijkerwijze noodzakelijk is, het huisdier voor genezing aanbieden aan een dierenarts naar zijn keuze. In voorkomend geval heeft de consument recht op een schadevergoeding ten belope van de kosten die de onderneming redelijkerwijze zelf had moeten dragen met het oog op de genezing van het huisdier indien het huisdier bij hem zou zijn aangeboden. Het komt aan de onderneming toe om, in voorkomend geval, de onredelijke aard van de ingeroepen kosten aan te tonen.
De beperking en de uitzondering van de kosten voor genezing uit paragraaf 1 zijn onverkort van toepassing. De consument die zich op het recht op behandeling door een eigen dierenarts wenst te beroepen, maakt aannemelijk dat voor de gezondheid van het huisdier een onmiddellijke behandeling door een dierenarts redelijkerwijze noodzakelijk was. Hij stelt de onderneming onverwijld op de hoogte van de behandeling door de dierenarts. Op vraag van de onderneming, bezorgt de consument de relevante bewijsstukken die de gemaakte kosten staven.
De consument is niet gehouden om te betalen voor het normaal gebruik of genot van het vervangen huisdier tijdens de periode die aan de vervanging voorafgaat.
§ 3. De vervanging van een huisdier verleent de consument een nieuwe conformiteitsgarantie op het nieuwe huisdier.
```

### civil-code-book-7-act-2026 p-1d0d7be70e3c4138c56aacae (cited by lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9, lk-fb78d612-27a7-4af7-adea-575cf340fdf1)

```text
Art. 7.2.57. Subsidiaire sancties
§ 1. Bij een conformiteitsgebrek heeft de consument in tweede instantie recht op prijsvermindering of ontbinding, enkel in de volgende gevallen:
1° de onderneming heeft het goed niet overeenkomstig artikel 7.2.54 tot 7.2.56 hersteld of vervangen of heeft geweigerd dit te doen;
2° een conformiteitsgebrek blijft bestaan ondanks de poging van de onderneming tot herstelling of vervanging;
3° een conformiteitsgebrek is zo ernstig dat de prijsvermindering of de ontbinding onmiddellijk gerechtvaardigd zijn; of
4° uit de omstandigheden of een verklaring van de onderneming duidelijk blijkt dat zij niet binnen een redelijke termijn of zonder ernstige overlast voor de consument het goed zal herstellen of vervangen.
§ 2. In afwijking van artikel 5.97 heeft de consument recht op prijsvermindering zelfs bij een voldoende ernstig conformiteitsgebrek.
§ 3. De onderneming die meent dat het conformiteitsgebrek onvoldoende ernstig is om de ontbinding te rechtvaardigen, draagt daarvan de bewijslast.
```

### civil-code-book-7-act-2026 p-a5640cb7f37f664b9a0f6970 (context by lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9)

```text
Art. 7.2.39. Toepassingsgebied
§ 1. Deze afdeling is van toepassing op:
1° de verkoop van een consumptiegoed door een onderneming aan een consument;
2° de verkoop van een huisdier door een onderneming aan een consument; en
3° het contract tot levering van een digitaal product door een onderneming aan een consument.
§ 2. De bepalingen van deze afdeling met betrekking tot de verkoop van een consumptiegoed zijn ook van toepassing op:
1° de levering van een te vervaardigen of voort te brengen consumptiegoed al dan niet volgens de specificaties van degene die ze bestelt; en
2° de levering van een digitaal product dat is geïntegreerd in of onderling verbonden is met een goed met digitale elementen, en dat wordt meegeleverd met dit goed met digitale elementen op grond van een koopcontract, ongeacht of het digitaal product wordt geleverd door de onderneming of een derde.
Bij twijfel of de levering van een verwerkt of het onderling verbonden digitaal product deel uitmaakt van het koopcontract, wordt het digitale product vermoed onder het koopcontract te vallen.
§ 3. De regels van deze afdeling met betrekking tot de levering van een digitaal product zijn ook van toepassing op de verkoop van een materiële gegevensdrager die uitsluitend dient als drager van digitale inhoud.
§ 4. Wanneer een contract zowel de levering van een digitaal product als elementen van andere diensten of goederen omvat, zijn de regels van deze afdeling met betrekking tot digitale producten alleen van toepassing op de elementen van het contract die betrekking hebben op het digitaal product.
§ 5. Deze afdeling is van toepassing gedurende de vrijwaringstermijnen bepaald in artikel 7.2.50.
Na het verstrijken van de vrijwaringstermijnen bepaald in artikel 7.2.50, behoudt de consument zijn rechten tegenover de onderneming op basis van de gemeenrechtelijke vrijwaring voor conformiteit bedoeld in de artikelen 7.2.30 tot 7.2.37, onverminderd een eventuele commerciële garantie als bedoeld in de artikelen 7.2.63 tot 7.2.69.
```

### civil-code-book-7-act-2026 p-91183db713c34dbf3392c9a9 (cited by lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9)

```text
Art. 7.2.40. Uitsluitingen eigen aan de levering van een digitaal product
De regels met betrekking tot het contract tot levering van een digitaal product zijn niet van toepassing op contracten met betrekking tot:
1° het verstrekken van andere diensten dan digitale diensten, ongeacht of de ondernemer digitale formaten of middelen gebruikt om het resultaat van de dienst te behalen of aan de consument te leveren of door te geven;
2° elektronische communicatiediensten, met uitzondering van nummeronafhankelijke interpersoonlijke communicatiediensten als bedoeld in artikel 2, 5/4°, van de wet van 13 juni 2005 betreffende de elektronische communicatie;
3° gezondheidsdiensten die gezondheidswerkers aan patiënten verstrekken om de gezondheidstoestand van deze laatsten te beoordelen, te behouden of te herstellen, waaronder het voorschrijven, het verstrekken en het leveren van geneesmiddelen en medische hulpmiddelen;
4° kansspelen in de zin van artikel 2, eerste lid, 1°, van de wet van 7 mei 1999 op de kansspelen, de weddenschappen, de kansspelinrichtingen en de bescherming van de spelers die elektronisch worden aangeboden of met andere communicatietechnologieën en op individueel verzoek van een afnemer van zulke diensten;
5° financiële diensten als bedoeld in artikel I.8, 18°, van het Wetboek van economisch recht;
6° software die de onderneming aanbiedt op basis van een vrije en open licentie waarvoor de consument geen prijs betaalt en wanneer de onderneming de persoonsgegevens die de consument verstrekt alleen verwerkt om de beveiliging, compatibiliteit of interoperabiliteit van die specifieke software te verbeteren;
7° de levering van digitale inhoud waarbij de digitale inhoud aan het grote publiek beschikbaar wordt gesteld op een andere wijze dan via het overbrengen van signalen als onderdeel van een optreden of evenement, zoals digitale filmvertoningen; en
8° de levering van digitale inhoud door overheidsorganen overeenkomstig de wet van 4 mei 2016 inzake open data en het hergebruik van overheidsinformatie.
```

### civil-code-book-7-act-2026 p-c828c2b1535ab4194a1e0fea (context by lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9)

```text
Art. 7.2.41. Statuut
Deze afdeling is van dwingend recht ten voordele van de consument.
Onderafdeling 2. Conformiteitsbegrip
```

### civil-code-book-7-act-2026 p-cb4dc456c037f17bfabcf1aa (context by lk-68ff246f-01a4-4405-b605-a1cd94a80433, lk-6dd73c4e-f49c-4bd8-a77c-d98cc8d191e3)

```text
Art. 7.7.2. Aard
Het sekwester is contractueel, wettelijk of gerechtelijk van aard.
Voor zover deze titel hiervan niet afwijkt, zijn de regels van titel 4 van dit boek van toepassing.
Hoofdstuk 2. Contractueel sekwester
```

### civil-code-book-7-act-2026 p-c2d7ab3181edcc60040db257 (cited by lk-68ff246f-01a4-4405-b605-a1cd94a80433, lk-6dd73c4e-f49c-4bd8-a77c-d98cc8d191e3)

```text
Art. 7.7.3. Tenietgaan
Het sekwester kan niet worden opgezegd voordat het geschil is beëindigd, behalve met toestemming van alle belanghebbende partijen, of om een wettig geoordeelde reden.
Hoofdstuk 3. Gerechtelijk sekwester
```

### civil-code-book-7-act-2026 p-93046118375d93d7c633ab59 (context by lk-68ff246f-01a4-4405-b605-a1cd94a80433, lk-6dd73c4e-f49c-4bd8-a77c-d98cc8d191e3)

```text
Art. 7.7.4. Gronden
De rechter kan het sekwester bevelen:
1° van een goed indien hierover ernstige betwisting bestaat;
2° van een goed dat onder een schuldenaar in beslag is genomen; en
3° van een bewijsstuk.
```

### civil-code-book-7-act-2026 p-60121aaf059fd7c3113c2539 (context by lk-68ff246f-01a4-4405-b605-a1cd94a80433, lk-6dd73c4e-f49c-4bd8-a77c-d98cc8d191e3)

```text
Art. 7.7.7. Kosten
De rechter bepaalt welke partij de kosten en het loon van de sekwester draagt en, desgevallend, zij die ze voorschiet.
```

### civil-code-book-7-act-2026 p-d27fa1d8533d104492d82cbb (cited by lk-68ff246f-01a4-4405-b605-a1cd94a80433, lk-6dd73c4e-f49c-4bd8-a77c-d98cc8d191e3)

```text
Art. 7.7.8. Tenietgaan
De rechter kan het sekwester op vordering van elke belanghebbende beëindigen. Hij bepaalt aan wie het goed moet worden overhandigd.
Opheffing van het beslag dat de grondslag van het sekwester was, heeft van rechtswege de opheffing van het sekwester tot gevolg. De sekwester is verplicht het goed aan de beslagene te overhandigen. Bij gedwongen verkoop van het goed in het kader van beslag overhandigt hij het goed overeenkomstig de instructies van de gerechtsdeurwaarder of de notaris die met de gedwongen verkoop is belast.
Ondertitel 2. Dading
```

### civil-code-book-7-act-2026 p-08a4d86b6805754460f6547b (context by lk-68ff246f-01a4-4405-b605-a1cd94a80433, lk-6dd73c4e-f49c-4bd8-a77c-d98cc8d191e3)

```text
Art. 7.7.9. Definitie
Dading is een contract waarbij de partijen, door wederzijdse toegevingen, een geschil beëindigen of vermijden.
```

### civil-code-book-7-act-2026 p-3a3533433baab0ee5b8417ee (context by lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101)

```text
Art. 7.2.48. Bewijslast bij een conformiteitsgebrek van een huisdier
Het conformiteitsgebrek bij een huisdier dat binnen een jaar vanaf de levering aan het licht komt, wordt vermoed, tot bewijs van het tegendeel, bij de levering te hebben bestaan.
```

### civil-code-book-7-act-2026 p-390e0805b7582151bd7f8986 (cited by lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101)

```text
Art. 7.2.49. Bewijslast bij een conformiteitsgebrek van een digitaal product
§ 1. Het conformiteitsgebrek bij een contract tot levering van een digitaal product dat een enkele levering of een reeks afzonderlijke leveringen omvat, dat binnen een jaar vanaf de levering aan het licht komt, wordt vermoed, tot bewijs van het tegendeel, te hebben bestaan bij de levering.
Bij continue levering gedurende een bepaalde periode is het vermoeden van toepassing gedurende deze periode.
§ 2. Het vermoeden bedoeld in paragraaf 1, is niet van toepassing wanneer de onderneming aantoont dat de digitale omgeving van de consument niet compatibel is met de technische vereisten van het digitale product en de onderneming de consument voor de contractsluiting op duidelijke en begrijpelijke wijze op de hoogte heeft gesteld van deze vereisten.
Om na te gaan of de oorzaak van een conformiteitsgebrek van het digitale product toe te schrijven is aan de digitale omgeving van de consument op de tijdstippen bepaald in paragraaf 1, werkt de consument samen met de onderneming, voor zover dit redelijkerwijze mogelijk en noodzakelijk is. De medewerkingsplicht wordt beperkt tot de technisch beschikbare middelen die voor de consument het minst ingrijpend zijn. Als de consument verzuimt samen te werken en als de onderneming de consument voor de contractsluiting op duidelijke en begrijpelijke wijze van deze vereiste op de hoogte heeft gesteld, draagt de consument de bewijslast van het bestaan van het conformiteitsgebrek op de tijdstippen bepaald in paragraaf 1.
Onderafdeling 3. Termijnen
```

### civil-code-book-7-act-2026 p-2cd9d0ddcc634f5eb610801b (context by lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101)

```text
Art. 7.2.50. Vrijwaringstermijnen
§ 1. Bij de verkoop van een consumptiegoed door een onderneming aan een consument is de vrijwaring voor conformiteit zoals bedoeld in deze afdeling beperkt tot conformiteitsgebreken die aan het licht komen binnen een periode van twee jaar te rekenen vanaf de dag van de levering.
Als de consument kiest voor herstelling van een consumptiegoed overeenkomstig artikel 7.2.54, wordt de vrijwaringstermijn in het eerste lid eenmaal met een jaar verlengd.
In het geval van een goed met digitale elementen, wanneer het contract voorziet in continue levering van een digitaal product gedurende een bepaalde periode, is de onderneming ook aansprakelijk voor elk conformiteitsgebrek van het digitaal product dat zich voordoet of aan het licht komt binnen twee jaar na het tijdstip waarop het goed met digitale elementen werd geleverd. Als het contract voorziet in continue levering gedurende meer dan twee jaar, is de onderneming aansprakelijk voor elk conformiteitsgebrek van het digitaal product dat zich voordoet of kenbaar wordt in de periode gedurende welke het digitaal product volgens het contract moet worden geleverd.
In afwijking van het eerste en het derde lid kunnen de onderneming en de consument bij de verkoop van een tweedehands consumptiegoed een kortere termijn overeenkomen zonder dat die korter mag zijn dan een jaar.
§ 2. Bij de verkoop van een huisdier door een onderneming aan een consument is de vrijwaring voor conformiteit zoals bedoeld in deze afdeling beperkt tot conformiteitsgebreken die aan het licht komen binnen een periode van een jaar te rekenen vanaf de dag van de levering.
In afwijking van het eerste lid is de termijn twee jaar als de onderneming de door of krachtens de wet vereiste erkennings-, vergunnings-, quarantaine-, of kwekerijvoorwaarden niet heeft nageleefd.
§ 3. Bij een contract tot levering van een digitaal product door een onderneming aan een consument is de vrijwaring voor conformiteit zoals bedoeld in deze afdeling beperkt tot conformiteitsgebreken die aan het licht komen binnen een periode van twee jaar vanaf de dag van de levering, wanneer het contract voorziet in een enkele levering of in een reeks afzonderlijke leveringen, of binnen de contractueel bepaalde leveringstermijn, wanneer het contract voorziet in continue levering gedurende een periode.
§ 4. De termijnen bedoeld in dit artikel worden geschorst tijdens de periode vereist voor de herstelling of de vervanging van het goed of in geval van voldoende ernstige onderhandelingen tussen de onderneming en de consument.
```

### civil-code-book-7-act-2026 p-d9fb4c78db4e9194bc4c2584 (context by lk-f9547b27-8111-4f15-b752-f041d732adba)

```text
Art. 20. In artikel 2277 van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 21 december 2018, worden de woorden "huren van huizen en pachten van landeigendommen" opgeheven.
Afdeling 3. - Wijzigingen van het Wetboek van vennootschappen en verenigingen
```

### civil-code-book-7-act-2026 p-9ce86beda78f17f9b5f64360 (cited by lk-f9547b27-8111-4f15-b752-f041d732adba)

```text
Art. 21. In artikel 1:10 van het Wetboek van vennootschappen en verenigingen, gewijzigd bij de wet van 28 april 2022, wordt paragraaf 1 als volgt vervangen:
" § 1. Tenzij anders is overeengekomen, draagt de vennootschap overeenkomstig artikel 5.80 van het Burgerlijk Wetboek het risico van het goed dat het voorwerp is van een inbreng in eigendom.".
```

### civil-code-book-7-act-2026 p-c4d2c8801e3706b46a720969 (context by lk-f9547b27-8111-4f15-b752-f041d732adba)

```text
Art. 22. In artikel 5:51, § 1, van hetzelfde Wetboek worden de woorden "de artikelen 1984 tot 2010" vervangen door de woorden "artikel 1.8".
```

