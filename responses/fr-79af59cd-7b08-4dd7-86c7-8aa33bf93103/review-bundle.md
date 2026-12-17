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
  "seconds": 11.4,
  "detail": "run by the remote factory executor at 9069609c705faf58035d45d029b7eb8615e238c2"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.5,
  "detail": "run by the remote factory executor at 9069609c705faf58035d45d029b7eb8615e238c2"
 }
]
```

## lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db

- inputSha256: `14296e84e44dc99739aeb16f0d3ae6edb81bad2b67010c18494f8f41d97dfcc1`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-92e4333acd28048dc16af88c (context), royal-decree-2007-12-27-gazette/p-8ab81a58ecbbef32588927c8 (cited), royal-decree-2007-12-27-gazette/p-1c4f02a717c577e3790389c5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db","kind":"definition","title":"Royal decree 27 December 2007 art. 26 §1: employer not considered an RSZ debtor for art. 30bis §3","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"Art. 26. § 1. Voor de toepassing van artikel 30bis, § 3, zevende lid,"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezon-"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"den tot en met de aangiften betreffende het voorlaatste verlopen"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"- niet meer dan 2.500,00 EUR verschuldigd is als bijdragen, vermeer-"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"- in afwijking van het streepje dat voorafgaat, voor de werkgever die"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen"},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"het vorig kalenderjaar, de provisies betaald hebben die voorzien zijn in"}],"actor":{"text":"Employer assessed for the purposes of art. 30bis §3, seventh paragraph, of the Act of 27 June 1969.","evidenceIds":["e1"]},"action":{"text":"Is considered not to be a debtor towards RSZ when the listed conditions are met.","evidenceIds":["e1"]},"conditions":[{"text":"All required declarations up to and including the penultimate elapsed quarter were sent to RSZ.","evidenceIds":["e2","e3"]},{"text":"Owes no more than EUR 2,500 in contributions, surcharges, fixed indemnities, late interest or court costs.","evidenceIds":["e4"]}],"exceptions":[{"text":"For an employer under the Joint Committee for construction (PC 124) that owed no contributions for the corresponding quarter of the previous calendar year, the EUR 2,500 condition is replaced by having paid the provisions of art. 34bis of the royal decree of 28 November 1969.","evidenceIds":["e5","e6","e7"]}],"quantities":[{"text":"EUR 2,500.00 maximum outstanding.","evidenceIds":["e4"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","The EUR 2,500 amount and the exact paragraph of art. 30bis it serves may have been amended since 2007; verify the current consolidated decree and the current RSZ withholding-obligation consultation. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: the limitations asked to verify the current text; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows art. 26 § 1 repealed by the Act of 21 December 2018 (art. 47), in force 1 April 2019. The EUR 2,500 amount and the PC 124 derogation claimed here are the 2007 wording only; the current debtor definition must be read in art. 30bis of the Act of 27 June 1969. Claims unchanged.","Follow-up 2026-12-09: art. 26, § 1, is shown as repealed by the Act of 21 December 2018 (art. 47), in force 1 April 2019, in the consolidated text royal-decree-2007-12-27 (passage p-08b87a9e9be09a817c70876d). The EUR 2,500 rule now sits in art. 30bis, § 3/1, of the Act of 27 June 1969 (lk-498e3469); who counts as a debtor in art. 30bis, § 3 (lk-779d3696)."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2007-12-27-gazette p-92e4333acd28048dc16af88c (context by lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db)

```text
§ 2. Lorsque, conformément à l’article 24, le montant versé est affecté, § 2. Wanneer overeenkomstig artikel 24 het gestorte bedrag geheel of
en tout ou en partie, au paiement de dettes qui concernent les gedeeltelijk wordt aangewend tot betaling van schulden inzake socia-
cotisations de sécurité sociale, l’Office national en avise le demandeur lezekerheidsbijdragen, geeft de Rijksdienst binnen de in § 1 vastge-
dans le délai fixé au § 1er et lui fournit en outre toutes les données stelde termijn daarvan kennis aan de aanvrager en verstrekt hem
concernant les dettes apurées. bovendien alle gegevens omtrent de aangezuiverde schulden.
```

### royal-decree-2007-12-27-gazette p-8ab81a58ecbbef32588927c8 (cited by lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db)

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

### royal-decree-2007-12-27-gazette p-1c4f02a717c577e3790389c5 (context by lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db)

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

