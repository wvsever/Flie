# Monthly regulatory watch

[Back to the documentation index](README.md)

Once a month, an AI agent (or a person) checks each official source below for changes that could affect Flie. This page only lists where to look and how to record what was found. A change that was spotted does not count as a rule yet. A rule is built only after its legal instrument, effective date and official contract are recorded in the [regulatory register](regulations.md) or the [integration register](government-integrations.md).

## Automated weekly monitoring

The **Legal source monitor** GitHub Actions workflow runs every Monday at 05:37 UTC (06:37 in Belgian winter time, 07:37 in summer), and can be launched manually from Actions once it is on the default branch. The human monthly review below remains necessary.

- `node scripts/legal-sources.ts monitor <review-directory>` checks the existing registered sources that are eligible for scripted retrieval, using the same conversions as the existing download command. It compares with the recorded SHA-256, never writes to the accepted archive, and retains changed copies under a filename containing the full new hash. Existing accepted and superseded versions remain available in the repository and its history. A changed hash can also result from web page styling, timestamps or a different PDF generator; it is not proof of amended legislation.
- Browser-only sources, access challenges, unexpected redirects, oversized files and failed downloads are explicitly reported rather than silently treated as unchanged. Unconfirmed or pending sources respect their existing recheck dates, and are flagged for research when due; monitoring does not invent an authoritative publication. Superseded sources are not refreshed.
- The [additional acquisition queue](legal-acquisition-2026-12-07.json) is rechecked, and [official discovery indexes](legal-discovery-indexes.json) are examined for new same-publisher legislation/news links. The first successful default-branch run establishes a baseline; subsequent runs compare with the previous successful main-branch report, if still available. Discovery is a heuristic, not exhaustive Gazette or CAO monitoring. Newly listed links are research leads, not verified legal instruments.
- Reports identify previous/new hashes, retrieval status, applicable recorded dates and direct references to existing regulatory entries where present. Missing references mean an agent must investigate the regulatory impact; do not conclude that there is no effect. Reviewers must check title/identity, original publication, current consolidation, effective date, scope, repeal/amendment relationships, translations, reuse permission and personal information before accepting a new copy. No AI model or legal analysis runs automatically.
- The Actions artifacts `legal-monitor-report` (structured metadata and review queue) and `legal-monitor-candidates` (downloaded candidate documents) are retained for 30 days. The report's `baselineAvailable` field tells whether discovery comparisons are possible; missing/expired baseline is not evidence that nothing changed. Public repository artifacts are public: do not download access-controlled or personal data, and do not accept embedded credentials.

### Optional automatic review pull requests

By default the workflow has read-only GitHub permissions and produces artifacts only. Flie's [repository protection](repository-protection.md) disables the GitHub Actions setting that allows Actions to create and approve pull requests; leave that setting off. To opt in to automatic review-only PRs, the owner can provision a separate non-administrator bot with repository-scoped Contents and Pull requests write permissions (and metadata read permission), create the GitHub environment `legal-monitor-review` and restrict its deployment branches to **only `main`** before putting the limited credential in the environment secret `LEGAL_MONITOR_PR_TOKEN` (never a repository-wide secret), and set the repository variable `LEGAL_MONITOR_CREATE_PRS` to `true`. Restrict the credential to Flie, use an expiry/rotation policy, and never use the owner's administrator token. If the owner does not configure both settings, PR creation stays disabled. The publisher job is limited to main-branch non-PR runs; the environment branch restriction independently prevents a contributor from accessing the credential on another branch. The publisher does not execute downloaded source documents.

The optional publisher opens at most one PR per stable change fingerprint, on a dedicated `legal-review/` branch, with a metadata-only review packet in `docs/legal-monitor-reports/` and a link to the corresponding Actions artifacts. It does not merge or approve its own PR, publish raw unreviewed web pages to git, modify the authoritative registry, alter branch protection or change application rules. Existing open and closed PRs with the same fingerprint are not recreated. Reviewers may accept suitable files into `legal-sources/` using the existing registry/hash procedure and record any amended rules in the normal regulatory register; preserve earlier versions in git history. Close irrelevant review PRs with an explanation.

### Agent review procedure

An agent investigating a review packet should inspect each actual candidate, compare it with the recorded previous text (not just the hashes), identify changed articles and effective dates, and list impacted regulation IDs, implementation tickets and tests. Verify new legal instruments against primary sources and never silently convert an instruction, circular, guidance or a proposed law into a binding rule. Record the acquisition result before marking a source saved or verified, and record unresolved questions. The review PR is an input to that work, not a replacement for it.

## Sources

| Source | Regulatory domain | What to look for |
|---|---|---|
| [Belgisch Staatsblad / Justel](https://www.ejustice.just.fgov.be/) | Federal legislation | New or amended acts and royal decrees on employment, social security, welfare at work, construction and VAT |
| [RSZ / socialsecurity.be](https://www.socialsecurity.be/) | Attendance, employment and subcontracting | Checkinatwork and CIaO changes, release notes, new contract versions, declaration of works, Dimona, withholding obligations |
| [RSVZ](https://www.rsvz.be/) | Self-employed workers | Rules for self-employed workers and subcontractors on site |
| [FOD WASO](https://werk.belgie.be/) | Employment, safety and collective agreements | New collective agreements (joint committee 124), working time, welfare at work, temporary and mobile sites |
| [FOD Financiën](https://financien.belgium.be/) | Tax and VAT | Construction VAT rates, reverse charge, withholding on payments to contractors, e-invoicing |
| [FOD Economie](https://economie.fgov.be/) | Construction contracts and product regulations | Contractor registration, construction contracts, product rules |
| [RVA](https://www.rva.be/) | Temporary unemployment | Bad-weather and economic temporary unemployment, notification rules |
| [Constructiv](https://constructiv.be/) | Construction sector agreements and guidance | Sector agreements, bad-weather rules, mobility and loyalty stamps, guidance for employers |
| [SIOD](https://www.siod.belgie.be/) | Social inspection | Inspection priorities, Limosa, new guidance on posted workers |
| [Fedris](https://www.fedris.be/) | Occupational accidents | Accident reporting rules and forms |
| [Codex Vlaanderen](https://codex.vlaanderen.be/) | Flemish legislation | New or amended Flemish decrees and orders |
| [Wallex](https://wallex.wallonie.be/) | Walloon legislation | New or amended Walloon decrees and orders |
| [Brussels Environment](https://environnement.brussels/) | Brussels environmental requirements | Site, waste, asbestos and soil rules in Brussels |
| [OVAM](https://ovam.vlaanderen.be/) | Waste, asbestos and soil | Waste, asbestos and soil rules in Flanders |
| [EUR-Lex](https://eur-lex.europa.eu/) | European legislation | New or amended regulations and directives on posting of workers, platform and pay transparency, data protection, construction products |

## How to run the check

1. Open each source and look at news, publications and changes since the date of the last row in the log below. Justel and the Gazette may show a CAPTCHA to automated requests; do not get around it. Record the source as **not checked** and leave it for a person.
2. For each change that could affect Flie, record the title, date published, effective date (if stated) and the official address. Do not guess the effect: write what could not be validated as unknown.
3. If a change touches an existing rule, register entry or contract, add a progress note to that entry in the [regulatory register](regulations.md), the [integration register](government-integrations.md) or the [Belgian contract sources](belgium-sources.md). If it raises a new question, open one in the [open questions](open-questions.md). Do not change application rules in the same step.
4. Add one row to the log, even when nothing changed.

## Log

| Date checked | Checked by | Sources not checked | Changes found | Follow-up |
|---|---|---|---|---|
