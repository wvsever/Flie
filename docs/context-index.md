# Bounded Markdown retrieval (tier two)

[Task routes](agent-context.md) · [Documentation directory](README.md)

Use a section locator before retrieving a large Markdown document. Locators are navigation metadata, not legal evidence or a substitute for reading applicable policy.

## Remote sessions

1. Choose only the relevant locator map below. Read its snapshot commit and source blob.
2. Select the exact heading anchor, ticket ID or Factory operation. The map provides inclusive one-based line numbers and character count.
3. For current work, fetch line 1 of the owning file at the chosen current commit and compare its returned blob SHA with the map. Only an identical blob authorizes using the mapped ranges at that commit. Otherwise locate the section afresh against the current version (search for the stable anchor or inspect bounded line ranges). Never silently reuse stale offsets. Historical snapshots may be read at the listed commit but do not establish current state.
4. Fetch the range with the GitHub file reader's start and end line parameters. Expand when definitions, surrounding policy or legal context require it. A large section can be fetched in several bounded ranges; never truncate material evidence merely to meet a budget.

| Source | Locator map |
|---|---|
| Project status | [Status sections](context-index/status.md) |
| Implementation plan and ticket rows | [Implementation plan sections](context-index/implementation-plan.md) |
| Decision details by stable UUID | [Decision sections](context-index/decisions.md) |
| Factory operations and protocol sections | [Factory operation locators](context-index/factory-operations.md) |

Maps are optional snapshots. They are intentionally not a merge gate and may become stale as owners update their documents. Use the existing source paths, IDs and headings as authoritative locators. Do not copy entire maps into startup instructions.

## Local checkout

Run the read-only locator against an immutable Git revision or HEAD:

```sh
node scripts/doc-sections.mjs docs/implementation-plan.md ticket-a2
node scripts/doc-sections.mjs docs/decisions-details.md --list
node scripts/doc-sections.mjs docs/legal-knowledge/review/remote-execution.md packages.find
```

The optional third argument selects a Git revision. The output contains the resolved commit, source blob, inclusive line ranges and character counts, not the underlying prose. Read only the required lines from that revision. The tool supports ATX headings, duplicate heading suffixes, explicit HTML anchors, ticket rows and Factory operation table rows; it skips fenced code blocks. It is not a general Markdown parser. Missing or ambiguous selectors fail rather than returning an arbitrary match. A heading includes its nested headings; a row locator covers the exact row. Inspect character counts before requesting large ranges.

For an uncommitted edit, inspect the working-tree file directly; the locator intentionally reads committed content only. To refresh a remote snapshot, generate its entries using the owning file and an exact revision, update the snapshot commit/blob and range table together. Keep the existing document path and IDs. No network service, dependency installation or Factory execution is required.
