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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at c6f7fc42a832ff8096e95e82a9a1faf4139b1d11"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.1,
  "detail": "run by the remote factory executor at c6f7fc42a832ff8096e95e82a9a1faf4139b1d11"
 }
]
```

## lk-7abe16ad-12d3-4320-8957-8c57b8fde550

- inputSha256: `941cff8787c4f53fd856d01328fb4e5c63639d406b7cbc522bbb8ee0a642766d`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-1970196a4b92568123f0d381 (context), royal-decree-2007-12-27-gazette/p-b4b412cdf72881d38420fedd (cited), royal-decree-2007-12-27-gazette/p-ba125c8a346a8813a4c243da (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7abe16ad-12d3-4320-8957-8c57b8fde550","kind":"obligation","title":"Royal decree 27 December 2007 art. 3 §2: competent registration commission for a contractor registration application","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b4b412cdf72881d38420fedd","quote":"§ 2. De aanvraag tot registratie wordt gericht tot de voorzitter van de"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b4b412cdf72881d38420fedd","quote":"de aanvrager zijn woonplaats heeft, wanneer het een natuurlijk"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b4b412cdf72881d38420fedd","quote":"de aanvrager zijn maatschappelijke zetel heeft, wanneer het een"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b4b412cdf72881d38420fedd","quote":"worden gericht tot de voorzitter van de centrale registratiecommissie."}],"actor":{"text":"Applicant for registration as a contractor.","evidenceIds":["e1"]},"action":{"text":"Address the registration application to the chair of the commission of the area of the applicant's domicile (natural person), registered seat (legal person), main establishment (temporary or silent partnership) or a partner's domicile or seat (maatschap); an applicant under art. 2 §5 (no domicile, seat or establishment in Belgium) addresses it to the chair of the central registration commission.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applicant established outside Belgium within the meaning of art. 2 §5 goes to the central commission.","evidenceIds":["e4"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012. Historical context only; do not build a registration check on it.","Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: the limitation said the end of the registration regime was not verified in this archive; the consolidated text is archived and is now cited. The art. 3 read here no longer exists: the consolidated text carries under art. 3 a different rule (meat sector: the contractor is treated as the principal), restored by the royal decree of 16 December 2015, in force 22 December 2015. Claims unchanged; they describe the first publication only.","Follow-up 2026-12-09: in the consolidated text royal-decree-2007-12-27, art. 3 (passage p-5e7b6fdc69fb80c7804dd495) was restored by royal decree 2015-12-16/09 (in force 22 December 2015) with a different rule for the meat sector, and registration was abolished (arts. 4 to 18 repealed from 1 September 2012); no current proposition replaces this one."]}
```

## lk-9baf03d0-2562-420c-ad8c-7975094cdec9

- inputSha256: `03a4c5a976f4e5e25c8705cef0506b45ae854061ca2ac9f568bdac875f11a7da`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-bfdb6a02625dc0f8e2a21399 (context), royal-decree-2007-12-27-gazette/p-cf73224791fa23401e836c4a (cited), royal-decree-2007-12-27-gazette/p-1d90a79dc6ea6073883c4dc6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9baf03d0-2562-420c-ad8c-7975094cdec9","kind":"definition","title":"Royal decree of 27 December 2007, article 1: activities covered by article 400, 1° CIR 92 and article 30bis § 1, 1° are those of article 20 § 2 of VAT royal decree no. 1","actor":{"text":"Royal decree of 27 December 2007, chapter I (scope).","evidenceIds":["e1"]},"action":{"text":"Defines the activities within article 400, 1° CIR 92 and article 30bis, § 1, 1° of the Act of 27 June 1969 as the activities in article 20, § 2 of VAT royal decree no. 1 of 29 December 1992.","evidenceIds":["e1","e2","e3"]},"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.","A parallel proposition may exist from the archived consolidated copy royal-decree-2007-12-27 (handled separately); reconcile before review.","Text as first published. Cross-check 2026-12-08: in royal-decree-2007-12-27 (consolidated) art. 1 now designates security-services activities under art. 53, first paragraph, 1°, b WMGI and art. 30ter (text of the royal decree of 17.07.2013, in force 1 September 2013, p-e66fe06fdaeab2b70c6c0a6d, p-589fa99b71948c71da8ea551); the reference to art. 20 § 2 of VAT royal decree no. 1 now sits in the statutes (recovery-code-art-53, p-8e32324d6420a081a27645cc; social-security-act-1969 art. 30bis § 1, p-e912ae67d2080c9e4ec2ce1c). Art. 20 § 2 is archived as vat-royal-decree-1-art-20 (p-832fa2b5680f41fcc33433a2, current text from 1 January 2024). Article 38 sets a different scope for article 30bis § 7 from 1 January 2008 to 31 May 2009 (see the declarations-of-works proposition)."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-cf73224791fa23401e836c4a","quote":"Les activités visées à l’article 400, 1°, du Code des impôts"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-cf73224791fa23401e836c4a","quote":"des travailleurs, sont les activités visées à l’article 20, § 2, de l’arrêté"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-cf73224791fa23401e836c4a","quote":"royal n° 1 du 29 décembre 1992, relatif aux mesures tendant à assurer"}]}
```

## lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb

- inputSha256: `bbb89cef20525728f4439ab17c324321690ec406914124fc84c4201af50c39e0`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-b6c670d025bef6268a6f6ee6 (context), royal-decree-2007-12-27-gazette/p-dcae1563bd84283be0609ac2 (cited), royal-decree-2007-12-27-gazette/p-f551df350a6a89b7f3ed3d9a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb","kind":"deadline","title":"Royal decree 27 December 2007 art. 6 §2: continuation of a registered contractor's activities by spouse or heirs","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-dcae1563bd84283be0609ac2","quote":"§ 2. Wanneer een geregistreerde aannemer zijn werkzaamheden"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-dcae1563bd84283be0609ac2","quote":"binnen vijftien dagen kennis geven aan de bevoegde registratie-"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-dcae1563bd84283be0609ac2","quote":"stopzet en die werkzaamheden worden voortgezet door de echtgenoot"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-dcae1563bd84283be0609ac2","quote":"commissie. Die kennisgeving geldt als een aanvraag tot registratie"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-dcae1563bd84283be0609ac2","quote":"commissie wordt de oorspronkelijke registratie geacht geldig te blijven"}],"actor":{"text":"Spouse, heir or direct-line successor who continues the activities of a registered contractor who stopped.","evidenceIds":["e1","e3"]},"action":{"text":"Notify the competent registration commission; the notification counts as a registration application and the original registration is deemed to remain valid in the continuer's name pending the decision.","evidenceIds":["e2","e4","e5"]},"timing":[{"text":"Within fifteen days.","evidenceIds":["e2"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012. Historical context only; do not build a registration check on it.","Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: the limitation said the end of the registration regime was not verified in this archive; the consolidated text is archived and is now cited. Art. 6 is repealed from 1 September 2012 (royal decree of 3 August 2012, art. 1). Claims unchanged; they describe the first publication only.","Follow-up 2026-12-09: the registration articles 4 to 18 (including this one) are shown as repealed by royal decree 2012-08-03/08, art. 1, in force 1 September 2012 (consolidated text royal-decree-2007-12-27, passage p-f9936ac6c2a6ecebe4cc5d1d); there is no current registration rule in this decree, so no proposition states one."]}
```

## lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97

- inputSha256: `4e72aed8981122bbe1b374d00b022e05ed633dc54c21fd58a6d18042411d945d`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-ba125c8a346a8813a4c243da (context), royal-decree-2007-12-27-gazette/p-af73a8d18ab29068a106cf27 (cited), royal-decree-2007-12-27-gazette/p-33c13974912b7010baa8df60 (cited), royal-decree-2007-12-27-gazette/p-6dbd796f4e58768db2d5db8b (cited), royal-decree-2007-12-27-gazette/p-b04df1aafecf56af98f92134 (cited), royal-decree-2007-12-27-gazette/p-8eac12a61656e65e57edb4c5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97","kind":"obligation","title":"Royal decree 27 December 2007 art. 5 §1: documents attached to a contractor registration application","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-af73a8d18ab29068a106cf27","quote":"op straffe van niet-"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-af73a8d18ab29068a106cf27","quote":"b) een uittreksel uit het strafregister of, bij ontstentenis, een gelijk-"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-33c13974912b7010baa8df60","quote":"c) een lijst met de namen van de bestuurders, de zaakvoerders en de"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-6dbd796f4e58768db2d5db8b","quote":"b) een bewijs van aansluiting bij een verzekeringsorganisme voor de"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-6dbd796f4e58768db2d5db8b","quote":"waaruit blijkt dat hij in die lidstaat geen achterstallige belastingen of"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b04df1aafecf56af98f92134","quote":"8° door de uitzendkantoren erkend voor activiteiten in de bouwsec-"},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-af73a8d18ab29068a106cf27","quote":"Met uitzondering van de stukken die gegevens bevatten"}],"actor":{"text":"Applicant for contractor registration (natural person, legal person, employer-applicant, foreign applicant under art. 2 §5, recognised social-economy enterprise, construction temporary-work agency).","evidenceIds":["e1","e6"]},"action":{"text":"Attach the listed documents to the application, including criminal-record extracts or equivalents, a list of directors and managers for legal persons, proof of employer registration and of employer accident-at-work insurance, and for foreign applicants attestations of no tax or social-contribution arrears in the state of establishment.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Documents whose data the enterprise counter confirms are already in the Crossroads Bank for Enterprises or another accessible public database need not be attached.","evidenceIds":["e7"]}],"exceptions":[{"text":"Data already held in the Crossroads Bank for Enterprises or another public database accessible to the counter.","evidenceIds":["e7"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012. Historical context only; do not build a registration check on it.","Art. 5 §2 (sworn statement where a document is not issued in the state concerned) and the requirement details per category were read in the layout text but not all cited. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: the limitation said the end of the registration regime was not verified in this archive; the consolidated text is archived and is now cited. Art. 5 is repealed from 1 September 2012 (royal decree of 3 August 2012, art. 1). Claims unchanged; they describe the first publication only.","Follow-up 2026-12-09: the registration articles 4 to 18 (including this one) are shown as repealed by royal decree 2012-08-03/08, art. 1, in force 1 September 2012 (consolidated text royal-decree-2007-12-27, passage p-81f50f6e86ef4be7f3769694); there is no current registration rule in this decree, so no proposition states one."]}
```

## lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d

- inputSha256: `fd0c0ab2cf27c2ee29db9dcfd14d68cdc5991d7bbc76425802b963e06731f47b`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-dcae1563bd84283be0609ac2 (context), royal-decree-2007-12-27-gazette/p-f551df350a6a89b7f3ed3d9a (cited), royal-decree-2007-12-27-gazette/p-43d28745763067fdeb617e2b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d","kind":"deadline","title":"Royal decree 27 December 2007 art. 6 §3: sole trader converted to a one-partner company informs the commission","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f551df350a6a89b7f3ed3d9a","quote":"§ 3. Wanneer een geregistreerde aannemer zijn eenmanszaak omvormt"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f551df350a6a89b7f3ed3d9a","quote":"vennootschap binnen vijftien dagen nadat de oprichtingsakte van de"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f551df350a6a89b7f3ed3d9a","quote":"Die kennisgeving geldt als een nieuwe aanvraag tot registratie over-"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f551df350a6a89b7f3ed3d9a","quote":"ten name van de vennootschap."}],"actor":{"text":"Company into which a registered contractor converted his sole proprietorship and of which he is the only partner.","evidenceIds":["e1"]},"action":{"text":"Inform the competent registration commission; the notice counts as a new registration application and the original registration is deemed valid in the company's name pending the decision.","evidenceIds":["e2","e3","e4"]},"timing":[{"text":"Within fifteen days after the company's deed of incorporation.","evidenceIds":["e2"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012. Historical context only; do not build a registration check on it.","Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: the limitation said the end of the registration regime was not verified in this archive; the consolidated text is archived and is now cited. Art. 6 is repealed from 1 September 2012 (royal decree of 3 August 2012, art. 1). Claims unchanged; they describe the first publication only.","Follow-up 2026-12-09: the registration articles 4 to 18 (including this one) are shown as repealed by royal decree 2012-08-03/08, art. 1, in force 1 September 2012 (consolidated text royal-decree-2007-12-27, passage p-f9936ac6c2a6ecebe4cc5d1d); there is no current registration rule in this decree, so no proposition states one."]}
```

## lk-cead0189-3e18-4ae5-ab52-d993d91b6655

- inputSha256: `53281e95383984d85ee7ccf84b55ffda54e6904f8de4425fff4ddebec01d1628`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-f0966ae5a35d1dd467b49575 (context), royal-decree-2007-12-27-gazette/p-85bfd24048374c8d682b2f56 (cited), royal-decree-2007-12-27-gazette/p-e43ff4a625d220bc8c8acab7 (cited), royal-decree-2007-12-27-gazette/p-54d052ca5422b4329d96b204 (cited), royal-decree-2007-12-27-gazette/p-49959e7566ca8f49d9bbd226 (cited), royal-decree-2007-12-27-gazette/p-95b9dd2baf6dec2ae331e522 (cited), royal-decree-2007-12-27-gazette/p-8587f78c7a21df03d57c618d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cead0189-3e18-4ae5-ab52-d993d91b6655","kind":"deadline","title":"Report to the King: registration commission decides within two months of a complete application (extendable by one month); radiation decided at the latest one month after the proposal, with a hearing","actor":{"text":"Provincial (or central) registration commission, as described in the report to the King.","evidenceIds":["e3"]},"action":{"text":"Decides on a registration application within two months from a complete application, and on a radiation proposal at the latest one month after the entrepreneur received it, after hearing the entrepreneur.","evidenceIds":["e3","e7"]},"conditions":[{"text":"Where radiation is based on debts, the proposal gives the entrepreneur a short period (e.g. one week) to regularise, after which radiation is not pursued.","evidenceIds":["e6"]}],"exceptions":[{"text":"The two-month period can be extended by one month with specific reasons.","evidenceIds":["e4"]}],"timing":[{"text":"Enterprise counters to intervene only once the Crossroads Bank for Enterprises is ready, i.e. from 1 January 2009; during 2008 decisions continue to be published in the Moniteur belge.","evidenceIds":["e1","e2","e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.","Report to the King: explanatory text, not operative provisions. Read the operative articles of the royal decree and the statute (article 30bis of the Act of 27 June 1969; articles 400-408 CIR/WIB 1992) in their applicable versions.","Contractor registration (enregistrement / registratie) was later abolished; verify current law before any use. This proposition describes the text as first published only.","Describes the intended procedure once IT means exist; transitional periods were provided. Operative deadlines are in the decree's articles on the commissions (not in this package).","Cross-check 2026-12-08: royal-decree-2007-12-27 (consolidated, amendments published up to 12.02.2026) shows the registration articles 4 to 18 as repealed by the royal decree of 3 August 2012, in force 1 September 2012 (e.g. p-209820b78b043e864cdc7609, p-4ec1b005ec0dc766170b4a1c), and social-security-act-1969 art. 30bis (Justel text updated to 02.07.2026) shows § 1, 5° and § 2 as repealed by the Act of 7 November 2011, in force 1 September 2012 (p-2e81f493b150b2b7a3791242). The act that removed registration from the Income Tax Code 1992 is not archived."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-85bfd24048374c8d682b2f56","quote":"n’interviendront que lorsque la Banque-Carrefour des Entreprises"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-85bfd24048374c8d682b2f56","quote":"développés, soit à partir 1er janvier 2009."},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-e43ff4a625d220bc8c8acab7","quote":"- La CEP prend une décision dans un délai de deux mois. Ce délai"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-e43ff4a625d220bc8c8acab7","quote":"être prolongé d’un mois à condition que la CEP en donne une"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-54d052ca5422b4329d96b204","quote":"Actuellement et en 2008 les décisions d’enregistrement ainsi que les"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-49959e7566ca8f49d9bbd226","quote":"la possibilité de régulariser dans un bref délai déterminé (ex. : une"},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-95b9dd2baf6dec2ae331e522","quote":"- Au plus tard un mois après que l’entrepreneur a reçu la proposition"}]}
```

## lk-d2c9c337-58e2-459b-ae8b-0a12ba663a68

- inputSha256: `8490802e81dcba553c7d3fbae7c3361875f68c8f37d23b3b4a908a870a065df1`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-36eec66f7039f2e84b3645d6 (context), royal-decree-2007-12-27-gazette/p-630755c4783a8d3868fec2d9 (cited), royal-decree-2007-12-27-gazette/p-7c945e4f62eed0315ba621c9 (cited), royal-decree-2007-12-27-gazette/p-1dfac0b7c655a82663d07e8d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d2c9c337-58e2-459b-ae8b-0a12ba663a68","kind":"exception","title":"Royal decree 27 December 2007 arts. 32–33: transitional direct filing of registration applications","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-630755c4783a8d3868fec2d9","quote":"aannemers de aanvragen tot registratie rechtstreeks bij de bevoegde"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-630755c4783a8d3868fec2d9","quote":"en met de laatste dag van het trimester binnen hetwelk het in die"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7c945e4f62eed0315ba621c9","quote":"de laatste dag van het trimester binnen hetwelk het in die bepaling"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7c945e4f62eed0315ba621c9","quote":"aldaar vermelde termijn van twee maanden te lopen vanaf de datum"}],"actor":{"text":"Contractors applying for registration.","evidenceIds":["e1"]},"action":{"text":"File registration applications directly with the competent or central registration commission instead of through an enterprise counter; the two-month decision period runs from receipt of such an application.","evidenceIds":["e1","e4"]},"timing":[{"text":"Until the last day of the quarter in which the central IT platform became operational.","evidenceIds":["e2","e3"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012. Historical context only; do not build a registration check on it.","Transitional and historical. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: the limitation said the end of the registration regime was not verified in this archive; the consolidated text is archived and is now cited. Arts. 32 and 33 themselves still stand unchanged in the consolidated text, but they are spent: arts. 3 (as first published) and 12, from which they derogate, no longer exist. Claims unchanged.","Follow-up 2026-12-09: arts. 32 and 33 are unchanged in the consolidated text royal-decree-2007-12-27 (passages p-51f7cd8e1176127c7ea6cd78, p-67125bb44052a12942a457f1) but are spent: the articles they derogate from (art. 3 old text and art. 12) no longer exist in that form, and registration was abolished from 1 September 2012. No current-rule proposition was written."]}
```

## lk-dcdb6316-fba6-4206-8b72-2d640c025dd1

- inputSha256: `7fafcb9efd4ad381f379f45efe7c5ca0684746bd0cdce6f42c0489c7e5899e79`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-3bd31164ffdf18a737e43981 (context), royal-decree-2007-12-27-gazette/p-f7fc5fdb7213aefb75d6d304 (cited), royal-decree-2007-12-27-gazette/p-3eba52dbdd6acbe6f65bf92f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dcdb6316-fba6-4206-8b72-2d640c025dd1","kind":"deadline","title":"Royal decree 27 December 2007 art. 12 §1: registration commission decides within two months","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f7fc5fdb7213aefb75d6d304","quote":"aanvraag binnen een termijn van twee maanden te rekenen vanaf de"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f7fc5fdb7213aefb75d6d304","quote":"Die termijn kan met een maand worden verlengd op voorwaarde dat"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f7fc5fdb7213aefb75d6d304","quote":"vermelde termijn in kennis stelt bij een ter post aangetekend schrijven."},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f7fc5fdb7213aefb75d6d304","quote":"artikel 2 vormt het feit dat de aannemer nalaat gevolg te geven aan de"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f7fc5fdb7213aefb75d6d304","quote":"Art. 12. § 1. Na onderzoek naar het vervuld zijn van de in artikel 2"}],"actor":{"text":"Registration commission.","evidenceIds":["e5"]},"action":{"text":"Decide on the registration application after examining the art. 2 conditions; failing to answer the commission's requests under art. 10 §2 is also a ground for rejection.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Extension requires notifying the contractor within the initial period by registered letter stating objective reasons.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Two months from filing through the central platform, extendable once by one month.","evidenceIds":["e1","e2"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012. Historical context only; do not build a registration check on it.","Art. 33 temporarily counted the period from receipt of directly filed applications until the central platform was operational. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: the limitation said the end of the registration regime was not verified in this archive; the consolidated text is archived and is now cited. Art. 12 is repealed from 1 September 2012 (royal decree of 3 August 2012, art. 1). Claims unchanged; they describe the first publication only.","Follow-up 2026-12-09: the registration articles 4 to 18 (including this one) are shown as repealed by royal decree 2012-08-03/08, art. 1, in force 1 September 2012 (consolidated text royal-decree-2007-12-27, passage p-0a36e495a0a96c690df0e6ff); there is no current registration rule in this decree, so no proposition states one."]}
```

## lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7

- inputSha256: `1846cef4c0cf7e831cd54b3b85b994b0d0300e202d516721a15eba973c60ab48`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-cf73224791fa23401e836c4a (context), royal-decree-2007-12-27-gazette/p-1d90a79dc6ea6073883c4dc6 (cited), royal-decree-2007-12-27-gazette/p-8e3ad3ac1300f77695d06d6e (cited), royal-decree-2007-12-27-gazette/p-e3850be47fa7c1f7de2bd9a2 (cited), royal-decree-2007-12-27-gazette/p-d5ce6fb1c3431e5e1f2d78b9 (cited), royal-decree-2007-12-27-gazette/p-25aae485c36a402d9a2cc375 (cited), royal-decree-2007-12-27-gazette/p-d42e2a95c16ac8cc4e8234f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7","kind":"obligation","title":"Royal decree of 27 December 2007 (as first published), article 2 § 1: conditions an entrepreneur had to meet to be registered as contractor","actor":{"text":"Registration commission deciding on registration as contractor; applicant entrepreneur.","evidenceIds":["e1","e2"]},"action":{"text":"Registration as contractor is granted only to entrepreneurs meeting the article 2 § 1 conditions at the time of the commission's decision.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Enrolment in the Crossroads Bank for Enterprises as commercial or craft enterprise (or equivalent EEA register); enterprise number activated for VAT (or EEA VAT number for foreign applicants); identified as employer where applicable.","evidenceIds":["e3","e4","e5"]},{"text":"Not bankrupt (save excusability or rehabilitation), not banned, no liability for debts of a bankrupt company in the previous five years, no serious or repeated infringements.","evidenceIds":["e6","e7"]},{"text":"No arrears of wages, taxes, prepayments, social security or subsistence-fund contributions; sufficient financial, administrative and technical means.","evidenceIds":["e8","e10"]}],"exceptions":[{"text":"Sums covered by a duly respected repayment plan are not arrears.","evidenceIds":["e9"]}],"timing":[{"text":"Conditions assessed at the time of the registration commission's decision; several look back five years.","evidenceIds":["e2","e7"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.","Contractor registration (enregistrement / registratie) was later abolished; verify current law before any use. This proposition describes the text as first published only.","Cross-check 2026-12-08: in the consolidated copy royal-decree-2007-12-27 art. 2 now designates meat-sector activities (text inserted by the royal decree of 22.10.2013, in force 1 November 2013, p-01d0268de2b5560e05ca3ee9, p-c3c0428bd2f35442e56d5fdb), so the original registration text of art. 2 survives only in the gazette copy. Article 2 §§ 2-4 extend registration to temporary/internal/civil partnerships, approved social-economy enterprises and approved temporary-work agencies (neighbouring passages, not cited). Conditions 1°, 6°, 7°, 9°, 10° and 13° are summarised but only partly quoted.","Cross-check 2026-12-08: royal-decree-2007-12-27 (consolidated, amendments published up to 12.02.2026) shows the registration articles 4 to 18 as repealed by the royal decree of 3 August 2012, in force 1 September 2012 (e.g. p-209820b78b043e864cdc7609, p-4ec1b005ec0dc766170b4a1c), and social-security-act-1969 art. 30bis (Justel text updated to 02.07.2026) shows § 1, 5° and § 2 as repealed by the Act of 7 November 2011, in force 1 September 2012 (p-2e81f493b150b2b7a3791242). The act that removed registration from the Income Tax Code 1992 is not archived."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1d90a79dc6ea6073883c4dc6","quote":"Art. 2. § 1er. L’enregistrement comme entrepreneur n’est accordé"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1d90a79dc6ea6073883c4dc6","quote":"qu’aux entrepreneurs qui, au moment de la décision de la commission"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1d90a79dc6ea6073883c4dc6","quote":"2° pour une activité visée à l’article 1er, être inscrit, soit dans la"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8e3ad3ac1300f77695d06d6e","quote":"3° a. soit disposer d’un numéro d’entreprise attribué par la Banque-"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8e3ad3ac1300f77695d06d6e","quote":"4° le cas échéant, être identifié comme employeur conformément aux"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-e3850be47fa7c1f7de2bd9a2","quote":"5° ne pas se trouver en état de faillite, sauf en cas d’excusabilité ou de"},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-e3850be47fa7c1f7de2bd9a2","quote":"8° durant la période de cinq ans précédant la décision de la"},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-d5ce6fb1c3431e5e1f2d78b9","quote":"11° ne pas être redevable d’arriérés de salaires, d’impôts, de"},{"id":"e9","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-d5ce6fb1c3431e5e1f2d78b9","quote":"sommes pour lesquelles il existe un plan d’apurement dûment respecté;"},{"id":"e10","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-25aae485c36a402d9a2cc375","quote":"12° avoir les moyens financiers, administratifs et techniques suffi-"}]}
```

## lk-ff882596-407a-477e-9f85-2c5ba683ca3f

- inputSha256: `8b11c971c3018d8d259d53adbb6609310b15eff0030dbd9e44910f07b8cdfc39`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-6dbd796f4e58768db2d5db8b (context), royal-decree-2007-12-27-gazette/p-b04df1aafecf56af98f92134 (cited), royal-decree-2007-12-27-gazette/p-8eac12a61656e65e57edb4c5 (cited), royal-decree-2007-12-27-gazette/p-a2c384e0d588b4b090f12f96 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ff882596-407a-477e-9f85-2c5ba683ca3f","kind":"deadline","title":"Royal decree 27 December 2007 art. 5 §1, last paragraphs: enterprise counter requests missing documents and sets the deadline","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b04df1aafecf56af98f92134","quote":"In voorkomend geval vraagt het ondernemingsloket aan de aanvra-"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b04df1aafecf56af98f92134","quote":"Het ondernemingsloket bepaalt de termijn binnen dewelke de"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8eac12a61656e65e57edb4c5","quote":"stukken moeten worden voorgelegd."}],"actor":{"text":"Enterprise counter (ondernemingsloket) filing a contractor registration application.","evidenceIds":["e1"]},"action":{"text":"Request missing documents, or documents for which no useful data is in the Crossroads Bank for Enterprises or another accessible public database, from the applicant.","evidenceIds":["e1"]},"timing":[{"text":"The counter sets the period within which the documents must be produced; no fixed number of days is stated.","evidenceIds":["e2","e3"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012. Historical context only; do not build a registration check on it.","Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: the limitation said the end of the registration regime was not verified in this archive; the consolidated text is archived and is now cited. Art. 5 is repealed from 1 September 2012 (royal decree of 3 August 2012, art. 1). Claims unchanged; they describe the first publication only.","Follow-up 2026-12-09: the registration articles 4 to 18 (including this one) are shown as repealed by royal decree 2012-08-03/08, art. 1, in force 1 September 2012 (consolidated text royal-decree-2007-12-27, passage p-81f50f6e86ef4be7f3769694); there is no current registration rule in this decree, so no proposition states one."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2007-12-27-gazette p-1970196a4b92568123f0d381 (context by lk-7abe16ad-12d3-4320-8957-8c57b8fde550)

```text
Art. 3. § 1 . Pour être enregistré comme entrepreneur, une demande Art. 3. § 1. Om als aannemer te worden geregistreerd, moet door een
doit être introduite par un guichet d’entreprises visé à l’article 2, 7°, ondernemingsloket als bedoeld in artikel 2, 7°, van de wet van
de la loi du 16 janvier 2003 portant création d’une Banque-Carrefour 16 januari 2003 tot oprichting van een Kruispuntbank van Onderne-
des Entreprises, modernisation du registre de commerce, création de mingen, tot modernisering van het handelsregister, tot oprichting van
guichets-entreprises agréés et portant diverses dispositions, par le biais erkende ondernemingsloketten en houdende diverse bepalingen,
de la plate-forme automatisée centrale, auprès d’une commission via het centraal informaticaplatform een aanvraag worden ingediend
d’enregistrement visée à la section 5 ci-après et selon la distinction visée bij een in afdeling 5 hierna bedoelde registratiecommissie volgens het
au § 2. in § 2 vermelde onderscheid.
```

### royal-decree-2007-12-27-gazette p-b4b412cdf72881d38420fedd (cited by lk-7abe16ad-12d3-4320-8957-8c57b8fde550)

```text
§ 2. La demande d’enregistrement est adressée au président de la § 2. De aanvraag tot registratie wordt gericht tot de voorzitter van de
commission dans le ressort de laquelle : commissie van het gebied waar :
- le demandeur a son domicile, s’il s’agit d’une personne physique; - de aanvrager zijn woonplaats heeft, wanneer het een natuurlijk
persoon betreft;
- le demandeur a son siège social, s’il s’agit d’une personne morale; - de aanvrager zijn maatschappelijke zetel heeft, wanneer het een
rechtspersoon betreft;
- le demandeur a son principal établissement, s’il s’agit d’une société - de aanvrager zijn voornaamste inrichting heeft, wanneer het een
momentanée ou d’une société interne; tijdelijke handelsvennootschap of een stille handelsvennootschap betreft;
- un des associés a son domicile ou son siège social, s’il s’agit d’une - één van de vennoten zijn woonplaats of maatschappelijke zetel
société de droit commun. heeft, wanneer het een maatschap betreft.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66279
En ce qui concerne le demandeur visé à l’article 2, § 5, la demande Wat de in artikel 2, § 5, bedoelde aanvrager betreft, moet de aanvraag
doit être adressée au président de la commission d’enregistrement worden gericht tot de voorzitter van de centrale registratiecommissie.
centrale.
```

### royal-decree-2007-12-27-gazette p-ba125c8a346a8813a4c243da (context by lk-7abe16ad-12d3-4320-8957-8c57b8fde550, lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97)

```text
Art. 4. Le modèle de la demande d’enregistrement est fixé par le Art. 4. Het model van de aanvraag tot registratie wordt vastgesteld
dirigeant de l’administration en charge de l’établissement et du door de leidinggevende ambtenaar van de administratie bevoegd voor
recouvrement des impôts sur les revenus. Elle est signée par le de vestiging en de invordering van de inkomstenbelastingen. De
demandeur ou par son mandataire légal ou statutaire. aanvraag wordt ondertekend door de aanvrager of door zijn wettelijke
of statutaire lasthebber.
```

### royal-decree-2007-12-27-gazette p-bfdb6a02625dc0f8e2a21399 (context by lk-9baf03d0-2562-420c-ad8c-7975094cdec9)

```text
neurs à effectuer des retenues sur factures à défaut de quoi leur gevers en aannemers verplicht zijn inhoudingen op facturen te doen,
responsabilité solidaire peut être mise en cause. Les textes en question zonder dewelke ze hoofdelijk aansprakelijk kunnen worden gesteld.
ne seront applicables que lorsque le SPF Finances sera dans la capacité Bedoelde teksten zullen slechts van toepassing zijn wanneer de FOD
de faire la publicité des dettes de ses débiteurs dans le respect de la loi Financiën de schulden van zijn schuldenaars zal kunnen bekendmaken
du 8 décembre 1992 relative à la protection de la vie privée à l’égard des mits naleving van de wet van 8 december 1992 tot bescherming van de
traitements de données à caractère personnel. Cette suspension n’entrant persoonlijke levenssfeer ten opzichte van de verwerking van persoons-
pas dans les mesures transitoires que le Roi peut prendre en application gegevens. Deze opschorting maakt geen deel uit van de overgangs-
de l’article 146 de la loi-programme du 27 avril 2007; maatregelen die de Koning bij toepassing van artikel 146 van de
programmawet van 27 april 2007 kan nemen;
Sur la proposition de Notre Vice-Premier Ministre et Ministre des Op de voordracht van Onze Vice-Eerste Minister en Minister van
Finances, de Notre Ministre de l’Economie et des Indépendants, de Financiën, Onze Minister van Economie en Zelfstandigen, Onze
Notre Ministre des Affaires sociales et de Notre Ministre de l’Emploi, Minister van Sociale Zaken en Onze Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
CHAPITRE I . — Champ d’application HOOFDSTUK I. — Werkingssfeer
er
```

### royal-decree-2007-12-27-gazette p-cf73224791fa23401e836c4a (cited by lk-9baf03d0-2562-420c-ad8c-7975094cdec9, lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
Article 1 . Les activités visées à l’article 400, 1°, du Code des impôts Artikel 1. De in artikel 400, 1°, van het Wetboek van de inkomsten-
sur les revenus 1992 et à l’article 30bis, § 1er, 1°, de la loi du 27 juin 1969 belastingen 1992 en in artikel 30bis, § 1, 1°, van de wet van 27 juni 1969
révisant l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale tot herziening van de besluitwet van 28 december 1944 betreffende de
des travailleurs, sont les activités visées à l’article 20, § 2, de l’arrêté maatschappelijke zekerheid der arbeiders, bedoelde werkzaamheden
royal n° 1 du 29 décembre 1992, relatif aux mesures tendant à assurer zijn de werkzaamheden die zijn vermeld in artikel 20, § 2, van het
le paiement de la taxe sur la valeur ajoutée. koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de
regeling voor de voldoening van de belasting over de toegevoegde
waarde.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66277
CHAPITRE II. — Enregistrement comme entrepreneur HOOFDSTUK II. — Registratie als aannemer
re
Section 1 . — Conditions à remplir pour pouvoir être enregistré Afdeling 1. — Voorwaarden waaraan moet worden voldaan
comme entrepreneur om als aannemer te kunnen worden geregistreerd
```

### royal-decree-2007-12-27-gazette p-1d90a79dc6ea6073883c4dc6 (cited by lk-9baf03d0-2562-420c-ad8c-7975094cdec9, lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
Art. 2. § 1er. L’enregistrement comme entrepreneur n’est accordé Art. 2. § 1. De registratie als aannemer wordt slechts verleend aan
qu’aux entrepreneurs qui, au moment de la décision de la commission aannemers die op het ogenblik van de beslissing van de in afdeling 5
d’enregistrement visée à la section 5, remplissent les conditions hierna bedoelde registratiecommissie voldoen aan de navolgende
suivantes : voorwaarden :
1° s’il s’agit d’une personne physique, être établie en Belgique, dans 1° indien het een natuurlijke persoon betreft, gevestigd zijn in België,
un autre Etat membre de l’Espace économique européen ou dans un in een andere lidstaat van de Europese Economische Ruimte of in een
Etat dont les entreprises doivent, conformément à un accord interna- staat waarvan de ondernemingen ingevolge een internationaal akkoord
tional, être traitées en Belgique de la même façon que les entreprises in België op dezelfde manier moeten worden behandeld als de
belges; s’il s’agit d’une personne morale, avoir été constituée en Belgische ondernemingen; indien het een rechtspersoon betreft, opge-
conformité avec la législation belge, avec celle d’un autre Etat membre richt zijn in overeenstemming met de Belgische wetgeving, met die van
de l’Espace économique européen ou d’un Etat dont les entreprises een andere lidstaat van de Europese Economische Ruimte of met die
doivent, conformément à un accord international, être traitées en van een staat waarvan de ondernemingen ingevolge een internationaal
Belgique de la même façon que les entreprises belges et avoir son siège akkoord in België op dezelfde manier moeten worden behandeld als de
social, son principal établissement ou son siège de direction ou Belgische ondernemingen, en zijn maatschappelijke zetel, zijn voor-
d’administration dans l’Espace économique européen ou dans cet Etat; naamste inrichting of zijn zetel van bestuur of beheer binnen die
Europese Economische Ruimte of in die staat hebben;
2° pour une activité visée à l’article 1er, être inscrit, soit dans la 2° voor een in artikel 1 bedoelde werkzaamheid, ofwel ingeschreven
Banque-carrefour des Entreprises en qualité d’entreprise commerciale zijn in de Kruispuntbank van Ondernemingen in de hoedanigheid van
ou artisanale, soit au registre du commerce ou au registre professionnel een handels- of ambachtonderneming, ofwel in het handelsregister of
conformément aux exigences de la législation de l’Etat membre de in het beroepsregister volgens de eisen van de wetgeving van de
```

### royal-decree-2007-12-27-gazette p-b6c670d025bef6268a6f6ee6 (context by lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb)

```text
5° le fait qu’il est devenu employeur; 5° het feit dat hij werkgever is geworden;
6° le renouvellement de l’agrément d’une entreprise déconomie 6° de hernieuwing van de erkenning bedoeld in artikel 5, § 1, 6°, van
sociale, visée à l’article 5, § 1er, 6°; een sociale economiebedrijf;
7° le retrait de l’agrément d’une entreprise d’économie sociale, visée 7° de intrekking van de erkenning bedoeld in artikel 5, § 1, 6°, van
à l’article 5, § 1er, 6°; een sociale economiebedrijf;
8° le renouvellement de l’agrément d’une entreprise d’interim de 8° de hernieuwing van de erkenning bedoeld in artikel 5, § 1, 8°, van
construction, visée à l’article 5, § 1er, 8°; een uitzendkantoor in de bouwsector;
9° le retrait de l’agrément d’une entreprise d’interim de construction, 9° de intrekking van de erkenning bedoeld in artikel 5, § 1, 8°, van
visée à l’article 5, § 1er, 8°; een uitzendkantoor in de bouwsector;
10° la transformation d’une entreprise d’insertion enregistrée en 10° de omvorming van een geregistreerd inschakelingsbedrijf tot een
société à finalité sociale. vennootschap met een sociaal oogmerk.
La prise de connaissance par la commission d’enregistrement De kennisneming door de bevoegde registratiecommissie van de in
compétente des informations visées à l’alinéa 1er, 4° et 10°, via la het eerste lid, 4° en 10°, vermelde inlichtingen via de Kruispuntbank
Banque-carrefour des Entreprises, via d’autres bases de données de van Ondernemingen, via enige andere voor de registratiecommissies
services publics accessibles pour les commissions d’enregistrement ou toegankelijke gegevensbank van openbare diensten of ten gevolge van
suite à la communication de l’entrepreneur, est considérée comme une de kennisgeving door de aannemer geldt als een nieuwe aanvraag tot
nouvelle demande d’enregistrement conformément à l’article 3. registratie overeenkomstig artikel 3. In afwachting van een nieuwe
En attendant une nouvelle décision de la commission, l’enregistrement beslissing van de commissie blijft de oorspronkelijke registratie van
initial reste en vigueur. kracht.
```

### royal-decree-2007-12-27-gazette p-dcae1563bd84283be0609ac2 (cited by lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb, lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d)

```text
§ 2. Lorsqu’un entrepreneur enregistré cesse ses activités et que ces § 2. Wanneer een geregistreerde aannemer zijn werkzaamheden
activités sont continuées par le conjoint ou par un ou plusieurs héritiers stopzet en die werkzaamheden worden voortgezet door de echtgenoot
ou successibles en ligne directe de cet entrepreneur, celui qui continue of door één of meer erfgenamen of erfgerechtigden in de rechte lijn van
les activités doit en informer dans les quinze jours la commission die aannemer, moet degene die de werkzaamheden voortzet daarvan
d’enregistrement compétente. Cette information est considérée comme binnen vijftien dagen kennis geven aan de bevoegde registratie-
une demande d’enregistrement conformément à l’article 3. En atten- commissie. Die kennisgeving geldt als een aanvraag tot registratie
dant la décision de la commission, l’enregistrement initial est censé overeenkomstig artikel 3. In afwachting van een beslissing van de
valoir dans le chef de la personne qui continue les activités. commissie wordt de oorspronkelijke registratie geacht geldig te blijven
ten name van degene die de werkzaamheden voortzet.
```

### royal-decree-2007-12-27-gazette p-f551df350a6a89b7f3ed3d9a (cited by lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb, lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d)

```text
§ 3. Lorsqu’un entrepreneur enregistré transforme son entreprise § 3. Wanneer een geregistreerde aannemer zijn eenmanszaak omvormt
individuelle en une société dans laquelle il est l’unique associé, tot een vennootschap waarin hij de enige vennoot is, moet die
cette société doit en informer la commission d’enregistrement compé- vennootschap binnen vijftien dagen nadat de oprichtingsakte van de
tente dans les quinze jours de l’acte de constitution de la société. vennootschap is verleden, de bevoegde registratiecommissie inlichten.
Cette information est considérée comme une demande d’enregistre- Die kennisgeving geldt als een nieuwe aanvraag tot registratie over-
ment conformément à l’article 3. En attendant la décision de la eenkomstig artikel 3. In afwachting van een beslissing van de
commission, l’enregistrement initial est censé valoir dans le chef de la commissie wordt de oorspronkelijke registratie geacht geldig te blijven
société. ten name van de vennootschap.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66281
Section 4. — Radiation de l’enregistrement Afdeling 4. — Schrapping van de registratie
```

### royal-decree-2007-12-27-gazette p-af73a8d18ab29068a106cf27 (cited by lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97)

```text
Art. 5. § 1er. A l’exception des pièces contenant des données dont le Art. 5. § 1. Met uitzondering van de stukken die gegevens bevatten
guichet d’entreprises qui introduit la demande d’enregistrement confirme waarvan het ondernemingsloket dat de aanvraag indient, bevestigt dat
qu’elles sont déjà reprises dans la Banque-Carrefour des Entreprises ou ze reeds opgenomen zijn in de Kruispuntbank van Ondernemingen of
d’autres bases de données de services publics accessibles pour ce in enige andere voor het loket toegankelijke gegevensbank van
guichet, les pièces suivantes doivent, sous peine de non-recevabilité, openbare diensten, moeten bij de aanvraag, op straffe van niet-
être jointes à la demande : ontvankelijkheid, de navolgende stukken worden gevoegd :
1° par les personnes physiques : 1° door natuurlijke personen :
er
a) une attestation établissant que la condition fixée à l’article 2, § 1 , a) een bewijs waaruit blijkt dat de in artikel 2, § 1, 1°, gestelde
1° est remplie; voorwaarde vervuld is;
b) un extrait du casier judiciaire, ou, à défaut, un document b) een uittreksel uit het strafregister of, bij ontstentenis, een gelijk-
équivalent délivré par une autorité judiciaire ou administrative de waardig document afgeleverd door een gerechtelijke of overheids-
l’Etat membre de l’Espace économique européen ou de l’Etat dont les instantie van de lidstaat van de Europese Economische Ruimte of van
entreprises doivent, conformément à un accord international, être de staat waarvan de ondernemingen ingevolge een internationaal
traitées en Belgique de la même façon que les entreprises belges dans akkoord in België op dezelfde manier moeten worden behandeld als de
lequel le demandeur est établi et dont il résulte qu’il n’a pas fait l’objet Belgische ondernemingen, waar de aanvrager gevestigd is en waaruit
d’une condamnation prononcée par un jugement ayant force de chose blijkt dat hij niet, bij een in kracht van gewijsde gegaan vonnis,
jugée portant interdiction d’exercer, personnellement ou par interposi- veroordeeld is geweest tot een verbod om persoonlijk of door een
tion de personne, toute activité commerciale; tussenpersoon enig koopmansbedrijf uit te oefenen;
2° par les personnes morales : 2° door rechtspersonen :
```

### royal-decree-2007-12-27-gazette p-33c13974912b7010baa8df60 (cited by lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97)

```text
a) une copie de l’acte de constitution tel que celui-ci a été modifié a) een afschrift van de oprichtingsakte zoals die tot op de datum van
jusqu’à la date de la demande ou une copie des statuts coordonnés; de aanvraag is gewijzigd of een afschrift van de gecoördineerde
statuten;
b) tout document établissant que la condition fixée à l’article 2, § 1er, b) enig document waaruit blijkt dat de in artikel 2, § 1, 1°, gestelde
1°, est remplie; voorwaarde vervuld is;
c) la liste nominative des administrateurs, gérants et personnes ayant c) een lijst met de namen van de bestuurders, de zaakvoerders en de
le pouvoir d’engager la personne morale; personen die bevoegd zijn om de rechtspersoon te verbinden;
d) pour chacune des personnes visées au c, un extrait du casier d) voor de ten name van de in c bedoelde personen, een uittreksel uit
judiciaire ou, à défaut, un document équivalent délivré par une autorité het strafregister of, bij ontstentenis, een gelijkwaardig document
judiciaire ou administrative de l’Etat dans lequel ces dernières sont afgeleverd door een gerechtelijke of overheidsinstantie van de Staat
établies et dont il résulte qu’elles n’ont pas fait l’objet d’une condam- waar die personen gevestigd zijn en waaruit blijkt dat zij niet, bij een in
nation prononcée par un jugement ayant force de chose jugée portant kracht van gewijsde gegaan vonnis, veroordeeld zijn geweest tot een
interdiction d’exercer, personnellement ou par interposition de per- verbod om persoonlijk of door een tussenpersoon enig koopmansbe-
sonne, toute activité commerciale; drijf uit te oefenen;
e) un extrait du casier judiciaire de la personne morale ou, à défaut, e) een uittreksel uit het strafregister van de rechtspersonen of, bij
un document équivalent délivré par une autorité judiciaire ou admi- ontstentenis, een gelijkwaardig document afgeleverd door een gerech-
nistrative de l’Etat membre de l’Espace économique européen ou de telijke of overheidsinstantie van de lidstaat van de Europese Economi-
l’Etat dont les entreprises doivent, conformément à un accord interna- sche Ruimte of van de staat waarvan de ondernemingen ingevolge een
tional, être traitées en Belgique de la même façon que les entreprises internationaal akkoord in België op dezelfde manier moeten worden
belges dans lequel le demandeur est établi; behandeld als de Belgische ondernemingen, waar de aanvrager geves-
```

### royal-decree-2007-12-27-gazette p-6dbd796f4e58768db2d5db8b (cited by lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97, lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
tigd is;
3° par chaque demandeur : une copie de l’inscription au registre 3° door iedere aanvrager : een afschrift van de inschrijving in het
professionnel dans les conditions prévues par la législation du pays où beroepsregister volgens de eisen van de wetgeving van het land waar
il est établi; hij gevestigd is;
4° par le demandeur-employeur : 4° door de aanvrager-werkgever :
a) une attestation certifiant son inscription en tant qu’employeur a) een bewijs van de inschrijving als werkgever bij de bevoegde
auprès de l’autorité compétente, suivant les prescriptions de la overheid volgens de eisen van de wetgeving van het land waar hij
législation du pays où il est établi; gevestigd is;
b) une attestation certifiant son affiliation à un organisme d’assuran- b) een bewijs van aansluiting bij een verzekeringsorganisme voor de
ces sur la responsabilité de l’employeur en matière d’accidents de aansprakelijkheid van de werkgever inzake arbeidsongevallen;
travail;
5° par le demandeur visé à l’article 2, § 5, des attestations délivrées 5° door de in artikel 2, § 5, bedoelde aanvrager : attesten afgeleverd
par l’autorité compétente de l’Etat membre de l’Espace économique door de bevoegde overheid van de lidstaat van de Europese Economi-
européen ou de l’Etat dont les entreprises doivent, conformément à un sche Ruimte of van een staat waarvan de ondernemingen ingevolge een
accord international, être traitées en Belgique de la même façon que les internationaal akkoord in België op dezelfde manier moeten worden
entreprises belges dans lequel il est établi et certifiant qu’il n’est pas behandeld als de Belgische ondernemingen, waar hij gevestigd is en
redevable d’arriérés d’impôts ou de cotisations sociales dans cet Etat waaruit blijkt dat hij in die lidstaat geen achterstallige belastingen of
membre; sociale bijdragen verschuldigd is;
6° par les entreprises d’économie sociale agréées : la preuve de leur 6° door erkende sociale economie-ondernemingen : het bewijs van
agrément par les instances compétentes; hun erkenning door de bevoegde instanties;
```

### royal-decree-2007-12-27-gazette p-b04df1aafecf56af98f92134 (cited by lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97, lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
7° par le demandeur visé à l’article 2, § 5, qui ne dispose pas d’un 7° door de in artikel 2, § 5, vermelde aanvrager die niet beschikt over
numéro d’entreprise attribué par la Banque-Carrefour des Entreprises een identificatienummer toegekend door de Kruispuntbank van Onder-
qui est activé comme numéro d’identification à la taxe sur la valeur nemingen dat als inschrijvingsnummer inzake de belasting over de
ajoutée : une attestation d’assujettissement à la taxe sur la valeur toegevoegde waarde is geactiveerd : een attest afgeleverd door de
ajoutée délivrée par l’administration fiscale de l’Etat membre de fiscale administratie van de lidstaat van de Europese Economische
l’Espace économique européen ou de l’Etat dont les entreprises doivent, Ruimte of van een staat waarvan de ondernemingen ingevolge een
conformément à un accord international, être traitées en Belgique de la internationaal akkoord in België op dezelfde manier moeten worden
même façon que les entreprises belges dans lequel il est établi et behandeld als de Belgische ondernemingen, waar hij is gevestigd,
reprenant son numéro d’identification à cette taxe; waaruit blijkt dat hij de hoedanigheid van belastingplichtige inzake de
66280 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
belastingoverdetoegevoegdewaardebezitenwaaropzijninschrijvingsnum-
mer inzake die belasting voorkomt;
8° par les agences d’intérim construction agréées : la preuve de leur 8° door de uitzendkantoren erkend voor activiteiten in de bouwsec-
agrément par les instances compétentes. tor : het bewijs van hun erkenning door de bevoegde instanties.
Le cas échéant, le guichet d’entreprises réclame au demandeur les In voorkomend geval vraagt het ondernemingsloket aan de aanvra-
pièces manquantes ou celles pour lesquelles aucune information utile ger de ontbrekende stukken of de stukken waarvoor geen enkele
ne figure dans la Banque-Carrefour des Entreprises ou d’autres bases de nuttige informatie beschikbaar is in de Kruispuntbank van Onderne-
données de services publics accessibles pour ce guichet. mingen of in enige andere voor het loket toegankelijke gegevensbank
van openbare diensten.
Le guichet d’entreprises fixe le délai endéans lequel les pièces Het ondernemingsloket bepaalt de termijn binnen dewelke de
```

### royal-decree-2007-12-27-gazette p-8eac12a61656e65e57edb4c5 (cited by lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97, lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
doivent être produites. stukken moeten worden voorgelegd.
```

### royal-decree-2007-12-27-gazette p-43d28745763067fdeb617e2b (context by lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d)

```text
Art. 7. La commission d’enregistrement visée à la section 5 ci-après Art. 7. De in afdeling 5 hierna bedoelde registratiecommissie kan in
peut décider la radiation de l’enregistrement dans les cas suivants : de navolgende gevallen beslissen dat de registratie wordt geschrapt :
1° lorsqu’il se produit un fait, autre que ceux visés à l’article 8, 1° wanneer zich een ander feit dan de in artikel 8 bedoelde feiten,
qui aurait constitué un empêchement à l’octroi de l’enregistrement en voordoet dat een beletsel zou zijn geweest voor het verlenen van de
application de l’article 2 s’il s’était produit auparavant; registratie bij toepassing van artikel 2, mocht het zich tevoren hebben
voorgedaan;
2° lorsque l’intéressé néglige de fournir aux organismes compétents, 2° wanneer de betrokkene nalaat gegevens nodig voor de berekening
dans les délais prescrits et conformément aux prescriptions du pays van de bijdragen voor sociale zekerheid, binnen de voorgeschreven
concerné, les données nécessaires au calcul des cotisations à la sécurité termijnen aan de bevoegde instellingen te bezorgen volgens de
sociale; voorschriften van het betrokken land;
3° lorsque l’intéressé accuse un retard de plus de trois mois dans le 3° wanneer de betrokkene meer dan drie maanden ten achteren is
dépôt de ses déclarations en matière de précompte professionnel ou de met het indienen van zijn aangiften inzake bedrijfsvoorheffing of
taxe sur la valeur ajoutée; belasting over de toegevoegde waarde;
4° lorsqu’un ensemble de circonstances fait apparaître que l’on peut 4° wanneer uit een geheel van omstandigheden blijkt dat er een
sérieusement craindre que l’intéressé ne remplira pas ses obligations ernstig gevaar bestaat dat de betrokkene zijn fiscale of sociale
fiscales ou sociales; verplichtingen niet zal nakomen;
5° lorsque l’intéressé s’est abstenu de donner suite à l’invitation qui 5° wanneer de betrokkene heeft nagelaten gevolg te geven aan de
lui a été adressée en vertu de l’article 10, § 2; verzoeken die krachtens artikel 10, § 2, aan hem worden gericht;
6° lorsque les prescriptions de l’article 6 du présent arrête ne sont pas 6° wanneer het bepaalde in artikel 6 van dit besluit niet wordt
observées; nageleefd;
```

### royal-decree-2007-12-27-gazette p-f0966ae5a35d1dd467b49575 (context by lk-cead0189-3e18-4ae5-ab52-d993d91b6655)

```text
plus avoir de caractère : meer :
- automatique, - automatisch,
- préventif - preventief
- et général. - en algemeen mogen zijn.
En outre, il faut viser à une simplification et à une procédure Er dient ook te worden gestreefd naar een vereenvoudiging en een
d’enregistrement plus rapide et plus efficace. snellere en efficiëntere procedure van registratie.
Toute l’information doit être disponible par le biais d’une plate-forme Alle informatie moet beschikbaar zijn via een informaticaplatform
informatique avec des liens directs vers les bases de données nécessai- met rechtstreekse links naar de nodige gegevensbestanden.
res.
1. Principes de la Procédure d’enregistrement 1. Principes van de Registratieprocedure
- L’enregistrement est volontaire. - De registratie is vrijwillig
- L’enregistrement est d’application à tous les travaux en état - De registratie wordt van toepassing op alle werken in onroerende
immobilier et immobiliers par destination. La réglementation men- staat en onroerend door bestemming. In de reglementering wordt een
tionne une définition de cet élargissement (arrêté T.V.A. en ajoutant definitie van deze verruiming vermeld (BTW-besluit met toevoeging
d’autres activités). Il y a un enregistrement unique pour tous les van andere activiteiten). Er wordt één registratie verricht voor alle
travaux en état immobilier (et non plus les 28 catégories partielles). werken in onroerende staat (niet langer de 28 deelcategorieën).
- A termes la demande est simplifiée par une collecte unique des - Op termijn wordt de aanvraag vereenvoudigd door een unieke
données via un guichet d’entreprise. Ce guichet d’entreprise devra être gegevensinzameling via een ondernemingsloket. Dit ondernemingslo-
équipé d’une plate-forme informatique reliée à toutes les commissions ket dient uitgerust te zijn met een informaticaplatform dat in verbin-
d’enregistrement provinciales et à la commission d’enregistrement ding staat met alle provinciale registratiecommissies en de centrale
```

### royal-decree-2007-12-27-gazette p-85bfd24048374c8d682b2f56 (cited by lk-cead0189-3e18-4ae5-ab52-d993d91b6655)

```text
centrale pour que l’information puisse être consultée dans tous les sens. registratiecommissie zodat de informatie consulteerbaar is in alle
En ce qui concerne les entreprises étrangères, une ’déclaration’ est faite richtingen. Voor buitenlandse ondernemingen gebeurt via het onder-
via le guichet d’entreprise, conformément à la jurisprudence de la Cour nemingsloket een melding’ in overeenstemming met de rechtspraak
de justice. L’implication de la BCE et des guichets d’entreprise devant van het Hof van Justitie. De betrokkenheid van KBO en de onderne-
être évaluée en concertation avec les administrations compétentes. mingsloketten moet voor de uitwerking worden afgetoetst in samen-
spraak met de bevoegde administraties.
- Il est prévu, dans un premier temps, de continuer comme - Er wordt in een eerste fase bepaald om verder te gaan zoals nu het
actuellement. Les entreprises introduiront elles mêmes leur dossier geval is. De ondernemingen zullen hun dossiers zelf indienen bij de
auprès de la Commission compétente. Les guichets d’entreprises bevoegde commissie. De ondernemingsloketten zullen slechts tussen-
n’interviendront que lorsque la Banque-Carrefour des Entreprises komen wanneer de Kruispuntbank van Ondernemingen klaar zal zijn
sera prête et que les moyens informatiques nécessaires auront été en de noodzakelijke informaticamiddelen zullen zijn uitgewerkt, hetzij
développés, soit à partir 1er janvier 2009. vanaf 1 januari 2009.
2. Traitement de la demande d’enregistrement. 2. Behandeling van de aanvraag voor registratie.
Il s’agit ici, Sire, de vous exposer brièvement la procédure telle qu’elle Hierna wordt de procedure zoals ze zal bestaan wanneer alle
existera lorsque tous les moyens informatiques nécessaires auront été noodzakelijke informaticamiddelen zullen zijn uitgewerkt, voor U, Sire,
développés. in het kort uiteengezet.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66273
- La demande est envoyée (par voie électronique) via le guichet - De aanvraag wordt via het ondernemersloket (OL) (unieke
d’entreprise (GE) (collecte de données unique) à la commission gegevensinzameling) op (elektronische) wijze doorgestuurd naar de
d’enregistrement provinciale compétente (CEP) ou, pour les demandes bevoegde provinciale registratiecommissie (PRC) of, voor aanvragen
```

### royal-decree-2007-12-27-gazette p-e43ff4a625d220bc8c8acab7 (cited by lk-cead0189-3e18-4ae5-ab52-d993d91b6655)

```text
d’entrepreneurs étrangers, à la commission d’enregistrement centrale van buitenlandse aannemers, naar de centrale registratiecommissie
(CEC) enrichie de l’information (fisc) provenant de la plate-forme (CRC), aangevuld met informatie (fiscus) vanuit het informaticaplat-
informatique et contenant un certain nombre d’éléments comme le form en met inbegrip van een aantal elementen zoals het betalingsge-
comportement de paiement à l’égard du fisc. Les données que le GE drag t.o.v. fiscus. De gegevens die het OL aan de PRC dient te leveren
doit fournir à la CEP sont clairement définies afin que la CEP (ou CEC) zodat de PRC (of centrale RC) binnen een termijn van twee maanden
puisse prendre une décision dans un délai de deux mois. En attendant een beslissing kan nemen, worden duidelijk bepaald. In afwachting van
la réalisation de la plateforme informatique, un règlement de transition de realisatie van het informaticaplatform is een overgangsregeling
est prévu afin qu’un délai réaliste soit accordé à la CEP (ou CEC). bepaald zodat er een realistische termijn wordt gegeven aan de PRC (of
centrale RC).
- La CEP prend une décision dans un délai de deux mois. Ce délai - De PRC neemt binnen een termijn van twee maanden een
prend cours à partir du moment où une demande complète (de la part beslissing. Deze termijn loopt vanaf het moment dat er een volledige
du demandeur) a été effectuée. Le délai précité peut éventuellement aanvraag (van de zijde van de aanvrager) is verricht. De voormelde
être prolongé d’un mois à condition que la CEP en donne une termijn kan eventueel verlengd worden met één maand mits de PRC
motivation spécifique. hiervoor een specifieke motivatie geeft.
- Lors de l’évaluation des dossiers pour l’octroi de l’enregistrement, - De PRC’s dienen bij de beoordeling van de dossiers voor de
les CEP doivent appliquer les mêmes critères que ceux actuellement toekenning van de registratie dezelfde criteria te hanteren die nu
prévus pour l’octroi ou la radiation d’un enregistrement (réglementa- worden voorzien voor de toekenning of schrapping van een registratie
tion actuelle). Pour combattre le shopping, elles doivent en outre tenir (huidige regelgeving). Om het shoppen tegen te gaan dienen ze
compte, lors du traitement, des instructions générales (interprétation et bovendien bij de behandeling rekening te houden met de algemene
mode d’application des règles, non pas sur des dossiers individuels) richtlijnen (interpretatie en wijze van toepassing van de regels, niet op
```

### royal-decree-2007-12-27-gazette p-54d052ca5422b4329d96b204 (cited by lk-cead0189-3e18-4ae5-ab52-d993d91b6655)

```text
diffusées par le groupe d’impulsion central. Les commissions d’enre- individuele dossiers) die door de centrale stuurgroep worden ver-
gistrement auront accès à la plateforme informatique afin de pouvoir spreid. De registratiecommissies zullen toegang hebben tot het infor-
rechercher ainsi de l’information supplémentaire sur le demandeur (ou maticaplatform om zo bijkomende informatie over de aanvrager (of
administrateurs ou gérants) (par exemple : demandes refusées par le bestuurders of zaakvoerders) te kunnen opzoeken (vb. : vroeger
passé ou radiations,...). De cette manière, le ’shopping’ entre différentes afgewezen aanvragen of schrappingen,…). Hierdoor wordt het ’shop-
commissions d’enregistrement est combattu. pen’ tussen verschillende registratiecommissies bestreden.
- En ce qui concerne les entreprises étrangères qui veulent exécuter - Buitenlandse ondernemingen die in België werkzaamheden wensen
des travaux en Belgique, celles-ci doivent s’adresser au guichet uit te voeren, melden zich bij het ondernemingsloket dat zal dienst
d’entreprise qui fera office de guichet unique (par exemple : actuelle- doen als enig loket (vb. : nu aparte dienst op Economische Zaken waar
ment un service spécifique auprès des Affaires économiques où l’on men kennis van bedrijfsbeheer dient aan te tonen). Het ondernemings-
doit démontrer des connaissances en matière de gestion d’entreprise). loket zal hierbij de toegangspoort zijn. Een centrale RC (die in nauw
Le guichet d’entreprise sera à cet égard la porte d’accès. Une CE contact staat met de bestaande stuurgroep, maar wel een ander orgaan
centrale (qui est en contact étroit avec le groupe d’impulsion existant, is) zal binnen dezelfde termijn (twee maanden, eventueel verlengbaar
tout en étant un autre organe) examinera l’octroi et ce dans le même met één maand mits motivering) de toekenning onderzoeken.
délai (deux mois, éventuellement prolongé d’un mois moyennant
motivation).
3. Publication de l’enregistrement. 3. Publicatie van de registratie.
Actuellement et en 2008 les décisions d’enregistrement ainsi que les Op dit ogenblik en nog tot einde 2008 worden de beslissingen tot
décisions de radiation d’enregistrement continueront à être publiées au registratie en de beslissingen tot schrapping van de registratie bij
Moniteur belge. Il est cependant prévu qu’à termes la publicité de ces voortduur in het Belgisch Staatsblad bekendgemaakt. Op termijn is
```

### royal-decree-2007-12-27-gazette p-49959e7566ca8f49d9bbd226 (cited by lk-cead0189-3e18-4ae5-ab52-d993d91b6655)

```text
décisions soit assurée par l’entremise du site internet de la Banque- bepaald dat de bekendmaking van die beslissingen zal gebeuren via de
carrefour des Entreprises. internetsite van de Kruispuntbank van Ondernemingen.
4. Radiation de l’enregistrement. 4. Schrapping van de registratie.
- L’initiative d’une proposition de radiation peut être prise par la - Het initiatief voor een schrappingsvoorstel kan door de bevoegde
commission compétente. Les critères pour déterminer quand la CEP commissie worden opgestart. De criteria om te bepalen wanneer de
(ou la CEC) peut envisager une proposition de radiation de sa propre PRC (of CRC) een schrappingsvoorstel uit eigen beweging kunnen
initiative sont déterminés dans l’arrêté. overwegen, zijn omschreven in het besluit.
- La proposition de radiation peut aussi être initiée par les - Het schrappingsvoorstel kan echter ook worden geïnitieerd door de
organisations membres de ces commissions (ex. : les partenaires ledenorganisaties van de commissies (vb. : de sociale partners), de
sociaux), les différents services d’inspection ou les services compétents verschillende inspectiediensten of bevoegde diensten (rsz, rva, BTW).
(onss, onem, T.V.A.). La commission compétente s’occupe alors de la De bevoegde commissie handelt dan dit schrappingsvoorstel verder af.
finalisation de cette proposition de radiation.
- La commission informe sans délai l’entrepreneur de l’existence - De commissie licht de ondernemer onverwijld in dat er een
d’une proposition de radiation. Si le motif de radiation est lié à schrappingsvoorstel is. Indien de reden van schrapping verband houdt
l’existence de dettes, il s’agit d’une sorte de mise en demeure, et la met het bestaan van schulden is dit een soort waarschuwing en zal in
proposition de radiation disposera explicitement que l’entrepreneur a het schrappingsvoorstel uitdrukkelijk worden bepaald dat de onderne-
la possibilité de régulariser dans un bref délai déterminé (ex. : une mer de mogelijkheid krijgt om zich binnen een korte vastgestelde
semaine). Dans ce cas, le processus de radiation n’est bien sûr pas termijn (vb. : één week) te regulariseren. Als dit gebeurt, wordt er
poursuivi. uiteraard niet verder gegaan met de schrapping.
- La commission d’enregistrement conserve dans tous les cas une - De registratiecommissie behoudt steeds een feitelijke appreciatiebe-
```

### royal-decree-2007-12-27-gazette p-95b9dd2baf6dec2ae331e522 (cited by lk-cead0189-3e18-4ae5-ab52-d993d91b6655)

```text
compétence d’appréciation de fait, mais est tenue de suivre les voegdheid maar dient de richtlijnen omtrent de principes van de
directives du groupe directeur central relatives aux principes. centrale stuurgroep op te volgen.
- Au plus tard un mois après que l’entrepreneur a reçu la proposition - Uiterlijk één maand nadat de ondernemer het voormelde schrap-
de radiation précitée, la commission prend une décision (devoir pingsvoorstel ontving neemt de commissie een beslissing (hoorplicht !).
d’audition!).
5. Obligation de retenues sur factures et responsabilité solidaire. 5. Verplichting tot inhouding op factuur en hoofdelijke aansprake-
lijkheid.
L’obligation de faire ou non des retenues et la responsabilité solidaire De verplichting om al dan niet inhoudingen te verrichten en de
en cas d’absence de retenues ont été modifiées suite à l’arrêt de la hoofdelijke aansprakelijkheid bij afwezigheid van inhoudingen zijn
C.J.C.E. du 9 novembre 2006. gewijzigd ingevolge het arrest van het H.J.E.G. van 9 november 2006.
Le critère de l’enregistrement n’intervient plus dans l’appréciation de Het criterium van de registratie heeft geen invloed meer op de
l’obligation. beoordeling van de verplichting.
66274 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
Le nouveau mécanisme mis en place trouve sa pierre angulaire dans Het nieuw opgezette mechanisme heeft als hoeksteen de verplichting
l’obligation pour le commettant ou l’entrepreneur d’effectuer une voor de opdrachtgever of de aannemer om de inhouding slechts uit te
retenue uniquement en cas d’existence de dettes sociales et/ou fiscales voeren in het geval van het bestaan van sociale en/of belastingschulden
dans le chef de l’entrepreneur ou du sous-traitant cocontractant, la in hoofde van de aannemer of de onderaannemer medecontractant, en
retenue étant limitée au montant de la dette avec un maximum de 35 % deze inhouding wordt beperkt tot het bedrag van de schuld met een
(en matière de dettes sociales) ou de 15 % (en matière de dettes fiscales) maximum van 35 % (inzake sociale schulden) of 15 % (inzake fiscale
du montant dont le commettant ou l’entrepreneur est redevable. schulden) van het bedrag waarvan de opdrachtgever of de aannemer
```

### royal-decree-2007-12-27-gazette p-8587f78c7a21df03d57c618d (context by lk-cead0189-3e18-4ae5-ab52-d993d91b6655)

```text
de belastingschuldige is.
Conformément à l’article 30bis, § 3, alinéa 7, (et non § 4, alinéa 6 Overeenkomstig artikel 30bis, § 3, zevende lid, (en niet § 4, zesde lid
comme indiqué dans le texte envoyé au Conseil d’Etat, ce qui a suscité zoals was vermeld in de tekst die naar de Raad van State was gezonden
une remarque de sa part) l’arrêté définit en son article 26 les dettes qui waardoor die Raad een opmerking heeft gemaakt) bepaalt het besluit in
sont ou non prises en compte pour déterminer si un employeur est artikel 26 de schulden die al dan niet in aanmerking worden genomen
débiteur, tenant notamment compte des exigences liées à la réglemen- om te bepalen of een werkgever schuldenaar is, inzonderheid door
tation en matière de marchés publics. rekening te houden met de vereisten verbonden aan de reglementering
inzake openbare werken.
Il s’agit en l’espèce : Het gaat terzake om :
- d’avoir transmis à l’O.N.S.S. toutes les déclarations requises jusque - aan de R.S.Z. alle geëiste aangiften toegezonden hebben tot en met
et y compris celles relatives à l’avant-dernier trimestre écoulé; de aangiften betreffende het voorlaatste verlopen kwartaal;
- de ne pas être redevable de plus de 2.500,00 EUR en cotisations, - niet meer dan 2.500,00 EUR verschuldigd zijn als bijdragen,
majorations, indemnités forfaitaires, intérêts de retard ou frais judiciai- vermeerderingen, vaste vergoedingen, nalatigheidsinteresten of gerechts-
res; kosten;
- par dérogation au tiret qui précède, pour l’employeur ressortissant - in afwijking van het streepje dat voorafgaat, voor de werkgever die
à la Commission paritaire de la construction qui n’était pas redevable ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen
de cotisations au trimestre correspondant de l’année civile précédente, bijdragen verschuldigd was voor het overeenstemmend kwartaal van
avoir payé les provisions visées à l’article 34bis de l’arrêté royal du het vorig kalenderjaar, de provisies betaald hebben die voorzien zijn in
28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant artikel 34bis van het koninklijk besluit van 28 november 1969 in
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet
```

### royal-decree-2007-12-27-gazette p-36eec66f7039f2e84b3645d6 (context by lk-d2c9c337-58e2-459b-ae8b-0a12ba663a68)

```text
Art. 31. L’article 30bis, § 7, précité, n’est pas applicable aux entre- Art. 31. Voormeld artikel 30bis, § 7, is niet van toepassing op de
preneurs qui ne font pas appel à un sous-traitant, pour les travaux pour aannemers die geen beroep doen op een onderaannemer, voor de
lesquels le montant total, non compris la taxe sur la valeur ajoutée, qui werken waarvoor het totaal bedrag, exclusief de belasting over de
leurs sont concédés est inférieur à 25.000,00 EUR. toegevoegde waarde, die aan hen zijn toevertrouwd, lager is dan
25.000,00 EUR.
CHAPITRE VI. — Mesures transitoires HOOFDSTUK VI. — Overgangsbepalingen
```

### royal-decree-2007-12-27-gazette p-630755c4783a8d3868fec2d9 (cited by lk-d2c9c337-58e2-459b-ae8b-0a12ba663a68)

```text
Art. 32. Par dérogation à l’article 3, § 1er, et § 2, deuxième alinéa, Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de
les entrepreneurs doivent remettre les demandes d’enregistrement aannemers de aanvragen tot registratie rechtstreeks bij de bevoegde
directement à la commission d’enregistrement compétente ou à la registratiecommissie of bij de centrale registratiecommissie indienen tot
commission centrale d’enregistrement jusqu’au dernier jour du trimes- en met de laatste dag van het trimester binnen hetwelk het in die
tre durant lequel la plate-forme centrale automatisée mentionnée dans bepaling vermelde centraal informaticaplatform operationeel is gewor-
cette disposition sera devenue opérationnelle. den.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66289
```

### royal-decree-2007-12-27-gazette p-7c945e4f62eed0315ba621c9 (cited by lk-d2c9c337-58e2-459b-ae8b-0a12ba663a68)

```text
Art. 33. Par dérogation à l’article 12, § 1, premier alinéa, le délai de Art. 33. In afwijking van artikel 12, § 1, eerste lid, begint, tot en met
deux mois qui y est mentionné commence à courir à partir de la date de de laatste dag van het trimester binnen hetwelk het in die bepaling
réception de la demande déposée en application de l’article 32, et ce vermelde centraal informaticaplatform operationeel is geworden, de
jusqu’au dernier jour du trimestre dans lequel la plate-forme centrale aldaar vermelde termijn van twee maanden te lopen vanaf de datum
automatisée sera devenue opérationnelle. van ontvangst van de bij toepassing van artikel 32 ingediende
aanvragen.
```

### royal-decree-2007-12-27-gazette p-1dfac0b7c655a82663d07e8d (context by lk-d2c9c337-58e2-459b-ae8b-0a12ba663a68)

```text
Art. 34. Par dérogation à l’article 18, § 2, les avis du groupe Art. 34. In afwijking van artikel 18, § 2, worden de in artikel 17, § 2,
d’impulsion visés à l’article 17, § 2 sont publiés au Moniteur belge bedoelde adviezen van de stuurgroep bekend gemaakt in het Belgisch
comme les décisions coulés en force de chose jugée visées à l’article 401, Staatsblad zoals de in kracht van gewijsde gegane uitspraken als
```

### royal-decree-2007-12-27-gazette p-3bd31164ffdf18a737e43981 (context by lk-dcdb6316-fba6-4206-8b72-2d640c025dd1)

```text
§ 6. Les frais de fonctionnement des commissions d’enregistrement § 6. De werkingskosten van de registratiecommissies zijn ten laste
sont à la charge du budget du Service public fédéral Finances. van de begroting van de Federale Overheidsdienst Financiën.
Les frais judiciaires afférents aux litiges auxquels la commission De gerechtskosten inzake betwistingen waarin de registratiecommis-
d’enregistrement est partie sont à la charge du budget du département sie betrokken is, zijn ten laste van de begroting van het departement
dont relève le Président. waarvan de voorzitter afhangt.
Sous-section 2. — Décision relative à la demande d’enregistrement Onderafdeling 2. — Beslissing over de aanvraag tot registratie
ou à l’information d’un entrepreneur enregistré of over de mededeling door een geregistreerde aannemer
```

### royal-decree-2007-12-27-gazette p-f7fc5fdb7213aefb75d6d304 (cited by lk-dcdb6316-fba6-4206-8b72-2d640c025dd1)

```text
Art. 12. § 1er. Après avoir examiné si les conditions mentionnées à Art. 12. § 1. Na onderzoek naar het vervuld zijn van de in artikel 2
l’article 2 sont remplies, la commission d’enregistrement se prononce vermelde voorwaarden doet de registratiecommissie uitspraak over de
sur la demande dans un délai de deux mois à partir de son introduction aanvraag binnen een termijn van twee maanden te rekenen vanaf de
par le guichet d’entreprise via la plate-forme automatisée centrale. indiening ervan via het centraal informaticaplatform.
Ce délai peut être prolongé d’un mois à condition que la commission Die termijn kan met een maand worden verlengd op voorwaarde dat
en informe l’entrepreneur endéans le délai visé à l’alinéa 1er par lettre de commissie de aannemer daarvan binnen de in het eerste lid
recommandée à la poste. Celle-ci doit être dûment motivée et indiquer vermelde termijn in kennis stelt bij een ter post aangetekend schrijven.
les raisons objectives qui justifient la prolongation du délai. Dit schrijven moet behoorlijk gemotiveerd zijn en de objectieve redenen
aanduiden die de verlenging van de termijn verantwoorden.
Outre le non-respect des conditions de l’article 2 précité, constitue un Naast het niet vervullen van de voorwaarden van het genoemde
motif de rejet de la demande le fait pour l’entrepreneur de s’abstenir de artikel 2 vormt het feit dat de aannemer nalaat gevolg te geven aan de
donner suite à l’invitation qui lui a été adressée en vertu de l’article 10, verzoeken die krachtens artikel 10, § 2, aan hem worden gericht,
```

### royal-decree-2007-12-27-gazette p-3eba52dbdd6acbe6f65bf92f (context by lk-dcdb6316-fba6-4206-8b72-2d640c025dd1)

```text
§ 2. eveneens een reden tot afwijzing van de aanvraag.
```

### royal-decree-2007-12-27-gazette p-8e3ad3ac1300f77695d06d6e (cited by lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
l’Espace économique européen où ils sont établis ou de l’Etat dont les lidstaat van de Europese Economische Ruimte of van de staat waarvan
entreprises doivent, conformément à un accord international, être de ondernemingen ingevolge een internationaal akkoord in België op
traitées en Belgique de la même façon que les entreprises belges; dezelfde manier moeten worden behandeld als de Belgische onderne-
mingen, waar zij zijn gevestigd;
3° a. soit disposer d’un numéro d’entreprise attribué par la Banque- 3° a. ofwel, beschikken over een ondernemingsnummer toegekend
carrefour des Entreprises qui est activé comme numéro d’identification door de Kruispuntbank van Ondernemingen dat als inschrijvingsnum-
à la taxe sur la valeur ajoutée; mer inzake de belasting over de toegevoegde waarde is geactiveerd;
b. soit, pour un demandeur visé au § 5, qui ne dispose pas d’un b. ofwel, voor een in § 5 vermelde aanvrager, die niet beschikt over
numéro d’identification attribué par la Banque-carrefour des Entrepri- een identificatienummer toegekend door de Kruispuntbank van Onder-
ses qui est activé comme numéro d’identification à la taxe sur la valeur nemingen dat als inschrijvingsnummer inzake de belasting over de
ajoutée, disposer, pour autant qu’il existe, d’un numéro d’identification toegevoegde waarde is geactiveerd, beschikken, voorzover het bestaat,
à la taxe sur la valeur ajoutée dans l’Etat membre de l’Espace over een inschrijvingsnummer inzake de belasting over de toegevoegde
économique européen dans lequel il est établi ou dans l’Etat dont les waarde in de lidstaat van de Europese Economische Ruimte of in de
entreprises doivent, conformément à un accord international, être staat waarvan de ondernemingen ingevolge een internationaal akkoord
traitées en Belgique de la même façon que les entreprises belges; in België op dezelfde manier moeten worden behandeld als de
Belgische ondernemingen, waar hij is gevestigd;
4° le cas échéant, être identifié comme employeur conformément aux 4° in voorkomend geval, geïdentificeerd zijn als werkgever volgens
exigences de la législation de l’Etat membre de l’Espace économique de eisen van de wetgeving van de lidstaat van de Europese Economi-
européen où ils sont établis ou de l’Etat dont les entreprises doivent, sche Ruimte of van de staat waarvan de ondernemingen ingevolge een
conformément à un accord international, être traitées en Belgique de la internationaal akkoord in België op dezelfde manier moeten worden
```

### royal-decree-2007-12-27-gazette p-e3850be47fa7c1f7de2bd9a2 (cited by lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
même façon que les entreprises belges; behandeld als de Belgische ondernemingen, waar zij zijn gevestigd;
5° ne pas se trouver en état de faillite, sauf en cas d’excusabilité ou de 5° niet in staat van faillissement verkeren, tenzij in geval van
réhabilitation, ni faire l’objet d’une procédure de déclaration de faillite verschoonbaarheid of rehabilitatie, noch het voorwerp zijn van een
ou d’une procédure de même nature; procedure tot faillietverklaring of soortgelijke;
6° ne pas être l’objet d’une interdiction d’exercer, personnellement ou 6° niet het voorwerp zijn van een verbod om persoonlijk of door een
par interposition de personne, toute activité commerciale, en vertu de tussenpersoon enig koopmansbedrijf uit te oefenen, krachtens het
l’arrêté royal n° 22 du 24 octobre 1934, relatif à l’interdiction judiciaire koninklijk besluit nr. 22 van 24 oktober 1934, betreffende het rechterlijk
faite à certains condamnés et faillis d’exercer certaines fonctions, verbod aan bepaalde veroordeelden en gefailleerden om bepaalde
professions ou activités; ambten, beroepen of werkzaamheden uit te oefenen;
7° s’il s’agit d’une société, les administrateurs, les gérants ou les 7° indien het gaat om een vennootschap, mogen de bestuurders,
personnes ayant le pouvoir d’engager la société, ne peuvent pas être : zaakvoerders of personen die bevoegd zijn om de onderneming te
verbinden :
- des personnes à qui l’exercice de telles fonctions est défendu en - geen personen zijn aan wie het uitoefenen van dergelijke functies
vertu de l’arrêté royal n° 22 du 24 octobre 1934 cité au 6°; verboden is krachtens het in 6° genoemd koninklijk besluit nr. 22 van
24 oktober 1934;
- des personnes qui se trouvent en état de faillite, sauf en cas - niet in staat van faillissement verkeren, tenzij in geval van
d’excusabilité ou de réhabilitation, ou qui font l’objet d’une procédure verschoonbaarheid of rehabilitatie, noch het voorwerp zijn van een
de déclaration de faillite ou d’une procédure de même nature; procedure tot faillietverklaring of soortgelijke;
8° durant la période de cinq ans précédant la décision de la 8° tijdens de periode van vijf jaar voorafgaand aan de beslissing van
commission d’enregistrement, ne pas avoir été déclaré obligé des de registratiecommissie niet aansprakelijk gesteld zijn voor de verbin-
```

### royal-decree-2007-12-27-gazette p-d5ce6fb1c3431e5e1f2d78b9 (cited by lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
engagements ou dettes d’une société faillie, en application des arti- tenissen of schulden van een gefailleerde vennootschap, bij toepassing
cles 229, 5°, 265, 456, 4°, ou 530 du Code des sociétés; van de artikelen 229, 5°, 265, 456, 4°, of 530 van het Wetboek van
vennootschappen;
9° ne pas être en état d’infraction grave dans le domaine des 9° niet op ernstige wijze in overtreding zijn met de wettelijke en
dispositions légales et réglementaires relatives à l’exercice d’activités reglementaire bepalingen in verband met de uitoefening van in artikel 1
visées à l’article 1er; bedoelde werkzaamheden;
10° durant la période de cinq ans précédant la décision de la 10° tijdens de periode van vijf jaar voorafgaand aan de beslissing van
commission d’enregistrement, ne pas avoir commis des infractions de registratiecommissie, niet herhaaldelijk of op ernstige wijze in
répétées ou une infraction grave dans le domaine des obligations overtreding zijn geweest met betrekking tot de fiscale, sociale en
fiscales, sociales et salariales, dans le domaine des dispositions de la loi loonverplichtingen, met betrekking tot de bepalingen van de wet van
du 15 décembre 1980 sur l’accès au territoire ou dans le domaine des 15 december 1980 betreffende de toegang tot het grondgebied of met
dispositions légales et réglementaires relatives à l’exercice d’activités betrekking tot de wettelijke en reglementaire bepalingen in verband
visées à l’article 1er; met de uitoefening van in artikel 1 bedoelde werkzaamheden;
66278 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
11° ne pas être redevable d’arriérés de salaires, d’impôts, de 11° geen achterstallige bedragen verschuldigd zijn als lonen, belas-
précomptes, de cotisations à percevoir par un organisme de sécurité tingen, voorheffingen, bijdragen te innen door een instelling van sociale
sociale ou de cotisations à percevoir par ou pour un fonds de sécurité zekerheid, of als bijdragen te innen door of voor een fonds voor
d’existence en vertu de la loi du 7 janvier 1958 concernant les fonds de bestaanszekerheid krachtens de wet van 7 januari 1958 betreffende de
sécurité d’existence; ne sont pas considérées comme arriérés les fondsen voor bestaanszekerheid; de bedragen waarvoor een afbetalings-
sommes pour lesquelles il existe un plan d’apurement dûment respecté; plan bestaat en wordt nageleefd, worden niet als achterstallige
```

### royal-decree-2007-12-27-gazette p-25aae485c36a402d9a2cc375 (cited by lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
bedragen aangemerkt;
12° avoir les moyens financiers, administratifs et techniques suffi- 12° voldoende financiële, administratieve en technische middelen
santspour garantir l’observation des obligations fiscales, sociales et hebben om het naleven van fiscale, sociale en loonverplichtingen te
salariales. Les critères pour déterminer s’il y a suffisamment de moyens waarborgen. De criteria om te bepalen of er voldoende financiële
financiers sont fixés par arrêté ministériel cosigné par les trois Ministres middelen zijn, worden vastgelegd bij ministerieel besluit, medeonder-
qui ont les Finances, l’Emploi et les Affaires sociales dans leurs tekend door de drie Ministers die bevoegd zijn voor Financiën, Werk en
attributions; Sociale Zaken;
13° ne pas compter parmi les administrateurs, les gérants ou les 13° onder de bestuurders, zaakvoerders of personen die bevoegd zijn
personnes ayant le pouvoir d’engager la société, des personnes om de vennootschap te verbinden, geen natuurlijke of rechtspersonen
physiques ou morales qui, durant la période de cinq ans précédant la tellen die tijdens de periode van vijf jaar voorafgaand aan de beslissing
décision de la commission d’enregistrement, ont commis des infrac- van de registratiecommissie, herhaaldelijk of op ernstige wijze in
tions répétées ou une infraction grave dans le domaine des obligations overtreding zijn geweest met betrekking tot de fiscale, sociale en
fiscales, sociales et salariales, dans le domaine des dispositions de la loi loonverplichtingen, met betrekking tot de bepalingen van de wet van
du 15 décembre 1980 ou dans le domaine des dispositions légales et 15 december 1980 betreffende de toegang tot het grondgebied of met
réglementaires relatives à l’exercice d’activités visées à l’article 1er. betrekking tot de wettelijke en reglementaire bepalingen in verband
Le fait d’avoir commis ces infractions lors de l’exercice d’une activité à met de uitoefening van in artikel 1 bedoelde werkzaamheden.
titre personnel ou lors de l’exercice de responsabilités dans une société Het speelt daarbij geen rol of deze overtredingen gepleegd zijn ten
quelconque ne joue aucun rôle; persoonlijken titel of bij de uitoefening van verantwoordelijkheden in
één of andere vennootschap;
```

### royal-decree-2007-12-27-gazette p-d42e2a95c16ac8cc4e8234f4 (context by lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
§ 2. L’enregistrement comme entrepreneur est également accordé aux § 2. De registratie als aannemer wordt eveneens verleend aan
sociétés momentanées, aux sociétés internes et aux sociétés de droit tijdelijke handelsvennootschappen, aan stille handelsvennootschappen
commun dont les associés qui exercent une activité visée à l’article 1er of aan maatschappen waarvan de deelgenoten, die een in artikel 1
remplissent les conditions fixées au § 1er. vermelde werkzaamheid verrichten, voldoen aan de in § 1 gestelde
voorwaarden.
```

### royal-decree-2007-12-27-gazette p-a2c384e0d588b4b090f12f96 (context by lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
§ 2. Lorsque le document exigé au § 1er, 1°, b, ou 2°, d et e, n’est pas § 2. Wanneer het overeenkomstig § 1, 1°, b, of 2°, d en e, gevraagde
délivré dans l’Etat membre ou l’Etat concerné, il peut être remplacé par document niet wordt uitgereikt in de betrokken lidstaat of Staat, kan
une déclaration sous serment ou par une déclaration solennelle faite het worden vervangen door een verklaring onder eed of een plechtige
par l’intéressé devant une autorité judiciaire ou administrative, un verklaring van de betrokkene vóór een gerechtelijke of overheidsinstan-
notaire ou un organisme professionnel qualifié de cet Etat membre ou tie, een notaris of een bevoegde beroepsorganisatie van die lidstaat of
Etat. Staat.
Section 3. — Devoirs de communication Afdeling 3. — Mededelingsplicht van de geregistreerde aannemers
incombant aux entrepreneurs enregistrés
```

