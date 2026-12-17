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
  "seconds": 11.1,
  "detail": "run by the remote factory executor at 9069609c705faf58035d45d029b7eb8615e238c2"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 9069609c705faf58035d45d029b7eb8615e238c2"
 }
]
```

## lk-b62565af-c28c-4a48-b851-2e046f0a3d83

- inputSha256: `da2878df2e3e295a6c4765cadb857c25f63bfb04267623c8a93d7a77c3a24b29`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-8ab81a58ecbbef32588927c8 (context), royal-decree-2007-12-27-gazette/p-1c4f02a717c577e3790389c5 (cited), royal-decree-2007-12-27-gazette/p-c1389f33d91131c4ceb912d5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b62565af-c28c-4a48-b851-2e046f0a3d83","kind":"definition","title":"Royal decree 27 December 2007 art. 26 §2: PC 124 employer not considered a debtor towards a subsistence fund","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c4f02a717c577e3790389c5","quote":"geen schuldenaar te zijn ten overstaan van een Fonds voor bestaans-"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c4f02a717c577e3790389c5","quote":"bouwbedrijf (PC 124);"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c4f02a717c577e3790389c5","quote":"arbeiders tot en met het voorlaatste vervallen kwartaal ter beschikking"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c4f02a717c577e3790389c5","quote":"zijn van de Patronale Dienst voor Organisatie voor Kontrole van de"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c4f02a717c577e3790389c5","quote":"- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c4f02a717c577e3790389c5","quote":"bijdrage voor de financiering van de getrouwheids- en weerverlet-"}],"actor":{"text":"Employer under the Joint Committee for construction (PC 124).","evidenceIds":["e2"]},"action":{"text":"Is considered not to be a debtor towards a Fund for subsistence security (Fonds voor bestaanszekerheid) when the listed conditions are met.","evidenceIds":["e1"]},"conditions":[{"text":"All gross-pay data of the workers up to and including the penultimate elapsed quarter are available to the PDOK/OPOC, via the DmfA through the Crossroads Bank for Social Security or by direct declarations for employers outside the DmfA.","evidenceIds":["e3","e4"]},{"text":"Owes no more than EUR 70 in contributions financing the loyalty and bad-weather stamps.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"EUR 70.00 maximum outstanding.","evidenceIds":["e5"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","Organisations (PDOK/OPOC) and stamp schemes may have been reorganised since 2007; verify the current text. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: the limitations asked to verify the current text; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows art. 26 § 2 repealed by the Act of 21 December 2018 (art. 47), in force 1 April 2019. The claims are historical only; the current rule on when a PC 124 employer counts as a debtor must be read in art. 30bis of the Act of 27 June 1969, not here. Claims unchanged.","Follow-up 2026-12-09: art. 26, § 2, is shown as repealed by the Act of 21 December 2018 (W 2018-12-21/49, art. 47), in force 1 April 2019, in the consolidated text royal-decree-2007-12-27 (passage p-6f651bd6c8bdf5b4baa2fc55). The current rule on debtors towards a subsistence-security fund is in art. 30bis, §§ 3 and 3/1, of the Act of 27 June 1969 (lk-779d3696, lk-498e3469)."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2007-12-27-gazette p-8ab81a58ecbbef32588927c8 (context by lk-b62565af-c28c-4a48-b851-2e046f0a3d83)

```text
Art. 26. § 1er. Pour l’application de l’article 30bis, § 3, alinéa 7, de la Art. 26. § 1. Voor de toepassing van artikel 30bis, § 3, zevende lid,
loi du 27 juin 1969 précitée, est considéré comme n’étant pas débiteur van de voornoemde wet van 27 juni 1969, wordt beschouwd geen
auprès de l’Office national de Sécurité social, l’employeur qui : schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale
Zekerheid, de werkgever die :
- a transmis à l’Office précité toutes les déclarations requises jusque et - aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezon-
y compris celles relatives à l’avant-dernier trimestre écoulé; den tot en met de aangiften betreffende het voorlaatste verlopen
kwartaal;
- n’est pas redevable de plus de 2.500,00 EUR en cotisations, - niet meer dan 2.500,00 EUR verschuldigd is als bijdragen, vermeer-
majorations, indemnités forfaitaires, intérêts de retard ou frais judiciai- deringen, vaste vergoedingen, nalatigheidsinteresten of gerechtskosten;
res;
- par dérogation au tiret qui précède, pour l’employeur ressortissant - in afwijking van het streepje dat voorafgaat, voor de werkgever die
à la Commission paritaire de la construction qui n’était pas redevable ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen
de cotisations au trimestre correspondant de l’année civile précédente, bijdragen verschuldigd was voor het overeenstemmend kwartaal van
avoir payé les provisions visées à l’article 34bis de l’arrêté royal du het vorig kalenderjaar, de provisies betaald hebben die voorzien zijn in
28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant artikel 34bis van het koninklijk besluit van 28 november 1969 in
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet
travailleurs. van 28 december 1944 betreffende de sociale zekerheid der werkne-
mers.
```

### royal-decree-2007-12-27-gazette p-1c4f02a717c577e3790389c5 (cited by lk-b62565af-c28c-4a48-b851-2e046f0a3d83)

```text
§ 2. Est considéré, pour l’application des mêmes articles, comme § 2. Voor de toepassing van dezelfde artikelen wordt beschouwd
n’étant pas débiteur auprès d’un Fonds de sécurité d’existence, geen schuldenaar te zijn ten overstaan van een Fonds voor bestaans-
l’employeur : zekerheid, de werkgever :
- qui ressortit à la commission paritaire de la construction (CP 124); - die valt onder bevoegdheid van het Paritair Comité voor het
bouwbedrijf (PC 124);
- pour lequel toutes les données relatives aux rémunérations brutes - waarvan alle gegevens betreffende de brutobezoldigingen van de
des travailleurs jusque et y compris l’avant dernier trimestre échu sont arbeiders tot en met het voorlaatste vervallen kwartaal ter beschikking
à disposition de l’Office Patronal d’Organisation et de Contrôle des zijn van de Patronale Dienst voor Organisatie voor Kontrole van de
régimes de sécurité d’existence (OPOC) soit du fait même que ces Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter
données sont à disposition via la Banque-Carrefour de la Sécurité beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze
sociale après qu’elles aient été transmises par l’employeur à l’O.N.S.S. door de werkgever via de Multifunctionele Aangifte (DmfA) aan de
via sa déclaration multifonctionnelle et validées par celui-ci, soit du fait RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat
que l’employeur, non soumis à la déclaration multifonctionnelle, ait de werkgever die niet aan de DmfA is onderworpen de vereiste
transmis à l’OPOC les déclarations exigées; aangiftes aan de PDOK heeft bezorgd;
- qui n’est pas redevable de plus de 70,00 EUR de cotisations dues - die niet meer dan 70,00 EUR verschuldigd is als verschuldigde
dans le régime des timbres fidélité et intempéries. bijdrage voor de financiering van de getrouwheids- en weerverlet-
zegels.
```

### royal-decree-2007-12-27-gazette p-c1389f33d91131c4ceb912d5 (context by lk-b62565af-c28c-4a48-b851-2e046f0a3d83)

```text
§ 3. Les dettes sociales propres d’un employeur se constituent : § 3. De eigen sociale schulden van een werkgever zijn gevormd door :
- des cotisations de sécurité sociale; - de socialezekerheidsbijdragen;
- des majorations de cotisations visées à l’article 28 de la loi précitée - de bijdrageopslag bedoeld in artikel 28 van de voornoemde wet van
du 27 juin 1969; 27 juni 1969;
- des indemnités forfaitaires visées aux articles 28, 29, 29bis et 30 de - de vaste vergoedingen bedoeld in artikelen 28, 29, 29bis en 30 van de
la loi précitée du 27 juin 1969; voornoemde wet van 27 juni 1969;
- de l’indemnité forfaitaire visée à l’article 38, § 3quater de la loi du - de vaste vergoeding bedoeld in artikel 38, § 3quater van de wet van
29 juin 1981 établissant les principes généraux de la sécurité sociale des 29 juni 1981 houdende de algemene beginselen van de sociale
travailleurs salariés; zekerheid voor werknemers;
- des intérêts de retard visés à l’article 28 de la loi précitée du - de verwijlinterest bedoeld in artikel 28 van de voornoemde wet van
27 juin 1969; 27 juni 1969;
- des éventuels frais judiciaires. - de eventuele gerechtelijke kosten.
CHAPITRE IV. — Réduction de l’amende HOOFDSTUK IV. — Vermindering van de boete
re
Section 1 . — Impôts Afdeling 1. — Belastingen
```

