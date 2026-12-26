# 12 VAT per invoice line: second check, 24 December 2026

An AI review; no lawyer or accountant took part. Nothing in the repository was changed.

**Sources.** Saved texts in `legal-sources/`. Guidance read on FisconetPlus today: circulars 2026/C/19, 2025/C/47, 2025/C/48; VAT Commentary "Tarieven" ("CT", 1 July 2024) and "Onroerende goederen - Diensten" ("CI", 15 November 2026). Labels are given as NL / FR / EN; help lines in Dutch, to be translated.

## Findings (confidence is high unless stated)

**12-S1, HIGH. Foreign customer gets the reverse charge.** A Dutch company without Belgian VAT registration has its Antwerp warehouse roof repaired. It "files periodic VAT returns", in the Netherlands: reverse charge suggested, 21% correct.
- RD 1 art. 20 § 1: "gehouden tot indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte", the Belgian return.
- `customer.returns`: "Doet periodieke btw-aangiften in België" / "Dépose des déclarations périodiques à la TVA en Belgique" / "Files periodic VAT returns in Belgium".
- `limits`, add: "Ze gelden alleen voor werken in België."

**12-S2, HIGH. Kitchen appliances and lamps count as building work.** A fitter installs cupboards, an oven and pendant lamps in a 1970 home: "works" gives 6% on all. Oven and lamps are 21%. Lamps are outside the reverse charge too.
- XXXI § 3, 3° c) and RD 1 art. 20 § 2, 1° c): "met uitzondering van toestellen voor de verlichting en van lampen". CT on 3° e): "beperkend", so not "een koelkast, [...] een vaatwasmachine, een oven". CT also puts separate inspections at 21%.
- `work.not-works`: "Geen werk aan een gebouw: alleen levering, keukentoestellen, lampen, een keuring of een andere dienst" / "Pas de travaux immobiliers : simple livraison, appareils de cuisine, lampes, contrôle ou autre service" / "No work on a building: goods only, kitchen appliances, lamps, an inspection or another service".
- Help, add: "Zet keukentoestellen en lampen op een aparte lijn, ook als je ze plaatst. Een lamp die je in het plafond inwerkt, kan als werk aan het gebouw tellen."
- Confidence for appliances under the reverse charge: medium.

**12-S3, HIGH. Demolition alone gets 6%.** An owner only has an old house or annex pulled down: "existing home" plus "works" gives 6%; 21% is correct.
- CT, not covered: "werk in onroerende staat dat het afbreken van geheel of een gedeelte van een woning tot voorwerp heeft", unless it necessarily precedes renovation. Kept bearing walls must be "betekenisvol hoger" in length than new ones.
- Code: new work `demolition` ("Alleen afbraak, zonder verbouwing" / "Démolition seule, sans transformation" / "Demolition only, no renovation"); after the `rebuild` test, `if (work === 'demolition') return suggest('normal', 'demolition');`. Reason: "Het tarief van 6% voor renovatie geldt niet voor afbraak alleen."
- `existingHelp`, add: "Bij een zware verbouwing moeten de behouden dragende muren samen duidelijk langer zijn dan de nieuwe; anders is het een nieuwe woning."

**12-S4, HIGH. "Other work outside" catches the façade and misses the indoor sauna.** Painting a 1960 home's façade is "ander werk buiten": 21% suggested, 6% correct. An indoor sauna goes to "works": 6% suggested, 21% correct.
- CT, 6% possible: "de binnen- en buitenschilderwerken". XXXI § 4, 2° excludes "zwembaden, sauna's" anywhere.
- `work.outside`: "Tuin, afsluiting, parkeerplaats, of een zwembad of sauna (ook binnen)" / "Jardin, clôture, parking, ou piscine ou sauna (même à l'intérieur)" / "Garden, fence, parking space, or a pool or sauna (indoors too)".
- `workHelp.outside`, add: "Gevel, dak, ramen en buitenschilderwerk zijn werken aan het gebouw. Een garage bij de woning kan dat ook zijn. Een warmtepomp of zonnepanelen alleen voor een zwembad horen hier."

**12-S5, MEDIUM. "Cleaning" catches 6% maintenance:** façade cleaning, chimney sweeping, unblocking drains in an old home.
- CT: "het vegen van schoorstenen, het ontstoppen van riolen en leidingen", "het verwijderen van aanslag op gevels".
- `work.cleaning`: "Gewone schoonmaak, zoals ruiten wassen" / "Nettoyage courant, comme laver les vitres" / "Ordinary cleaning, such as washing windows". Name the three jobs in the help as works on the building.

**12-S6, MEDIUM. Fossil heating list too short.** Replacing a gas boiler's control unit, hot-water tank or gas pipe looks like "repair" or "pipes": 6% suggested, 21% correct.
- 2025/C/47, 3.1: "de boiler die verbonden is met deze installatie", "de toevoerleidingen van fossiele brandstof", "regel- en controletoestellen"; 3.2: "de vervanging van een of meerdere" parts, and removal.
- `workHelp.fossil`, replace the first two sentences: "Verwarming op gas, stookolie of steenkool: de ketel met zijn regeling, ingebouwde pomp en warmwaterboiler, de brander, de rookafvoer, de brandstofleiding, de tank of de kachel. Ook een van die delen vervangen of de oude ketel weghalen hoort hier. Herstelling, onderhoud, radiatoren en waterleidingen zijn werken aan het gebouw."

**12-S7, MEDIUM. Schools and social housing skip "ask your accountant".** A gas boiler in a school gives a firm 21%, because `fossil-heating`, `outside` and `business-rooms` come before `special` (function run). Rest homes and boarding schools are not named, so "another building" gives 21%.
- 2025/C/47: "geldt enkel voor de rubrieken XXXI en XXXVII". XXXI § 2 makes managers of recognised rest homes, boarding schools and shelters end users.
- Code: after the reverse charge test `cleaning`, then `special`, then the other three.
- `job.special`: "Een school, internaat, rusthuis, opvangtehuis, sociale woning of woning voor mensen met een handicap" / "Une école, un internat, une maison de repos, un centre d'accueil, un logement social ou pour personnes handicapées" / "A school, boarding school, rest home, shelter, social housing or housing for people with a disability".

**12-S8, MEDIUM. Who is an end user.** (a) A company without returns renovates its old home to sell: 21% suggested, 6% possible. (b) A small hotel "lets": 6% suggested, 21% correct. (c) A VAT unit member files no returns itself: 21% suggested, reverse charge correct.
- CT: end user "voor de verhuur of de verkoop"; not "exploitanten van hotelinrichtingen". CI: reverse charge "van zodra deze btw-eenheid gehouden is" to file.
- `customer.end-user`: "Gebruikt, verhuurt of verkoopt de woning en doet geen btw-aangiften" / "Occupe, loue ou vend le logement et ne dépose pas de déclarations" / "Uses, lets or sells the home and files no VAT returns".
- `customerHelp`, add: "Wie er hotel- of vakantielogies aanbiedt, hoort bij de derde keuze. Een lid van een btw-eenheid die aangiften doet, hoort bij de eerste."
- Confidence for holiday lets: medium.

**12-S9, MEDIUM. Apartment buildings.** Nine homes and one accountant's office renew the roof: "mainly to live in" gives 6% on all; the office's share is 21%.
- CT: "appartement per appartement"; no main-use rule for "gebouwen die uit meerdere autonome eenheden bestaan".
- "Handelsdeel" and "partie commerciale" suggest a shop; English "business unit" is right.
- `use.mixed`: "Voor de helft of meer voor een zaak, of met een aparte eenheid daarvoor, zoals een winkel of kantoor" / "Pour la moitié ou plus à titre professionnel, ou avec une unité séparée à cet usage, comme un magasin ou un bureau" / "Half or more for a business, or with a separate unit for one, such as a shop or office".

**12-S10, MEDIUM. Converted building.** An office of 1980 becomes flats: no year "first lived in" fits; typing this year gives 21%. CT accepts 6% and looks at "de eerste ingebruikneming van dat gebouw".
- `yearHelp`, add: "Wordt een ander gebouw een woning, neem dan het jaar waarin het gebouw voor het eerst in gebruik was. Voor gemeenschappelijke delen telt het eerste bewoonde appartement."
- Confidence: medium.

**12-S11, MEDIUM. Rebuild conditions missing.** A 260 m² villa with form 111/1 gets 6%. XXXVII § 1 and § 4, 1° b): "niet meer dan 200 m2"; § 1: "enige woning". The declaration doesn't protect a builder after "klaarblijkelijke niet-naleving".
- `rebuildHelp`, add: "De bewoonbare oppervlakte is hoogstens 200 m² (niet bij 111/2). Bij 111/1 is het de enige eigen woning van de klant."

**12-S12, MEDIUM, urgent this week. Confirmed in December, issued in January.** A 2017 home confirmed at 21% today can be 6% on 5 January 2027; a heat pump keeps the "less than ten years" text. `issue()` in `d1-invoice-store.ts` doesn't check.
- 2026/C/19, 5.3, example 2 (2017 home, invoice of 05.01.2027): "toepassing permanente regeling".
- Code: if `confirmedAt` falls in an earlier year than the issue date, ask for confirmation again.

**12-S13, LOW. Heat pump in a new home: use not asked.** Art. 1quater/1 § 2, 2° requires mainly private use. Ask `use` there too; `mixed` gives split.

**12-S14, LOW. A hand-picked treatment survives a changed customer, job, use or year.** Clear `chosen` and `chosenCode` on each change.

Raise `VAT_RULES_VERSION` to 2.

## Checked and found right
- All six long statements match character by character, apart from line breaks; so do the four short replacements.
- Article numbers; the French text also says "Article 1quater/1".
- Reverse charge first, including cleaning and gardens; private persons outside it.
- Ten calendar years.
- Forms 111/1, 111/2, 111/5; 31 December limit; same parcel.
- Mixed-use split, extensions, terrace, path, veranda, heat pump exclusions, 2026 to 2030.
- Apart from S9, no difference in meaning between the languages.
