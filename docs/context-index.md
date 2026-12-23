# Bounded Markdown retrieval (tier two)

[Task routes](agent-context.md) · [Documentation directory](README.md)

Locate a section before retrieving a large Markdown document. Locators are navigation metadata, not legal evidence or a substitute for reading applicable policy. Stored line-number maps were removed on 23 December 2026 because they went stale with every edit; compute ranges at the revision you read.

## Remote sessions

1. Take the exact heading anchor, ticket ID, register ID or Factory operation from the task, the [documentation directory](README.md) or a register index.
2. Find its line in the owning file at the current commit by searching for that text or inspecting bounded line ranges. For Factory request parameters, use the generated [request schema index](legal-knowledge/review/remote/request-schema-index.md).
3. Fetch the range at the same commit with the GitHub file reader's start and end line parameters. Expand when definitions, surrounding policy or legal context require it. A large section can be fetched in several bounded ranges; never truncate material evidence merely to meet a budget.

## Local checkout

Run the read-only locator against an immutable Git revision or HEAD:

```sh
node scripts/doc-sections.mjs docs/implementation-plan.md ticket-a2
node scripts/doc-sections.mjs docs/decisions-details.md --list
node scripts/doc-sections.mjs docs/legal-knowledge/review/remote-execution.md packages.find
```

The optional third argument selects a Git revision. The output contains the resolved commit, source blob, inclusive line ranges and character counts, not the underlying prose. Read only the required lines from that revision. The tool supports ATX headings, duplicate heading suffixes, explicit HTML anchors, ticket rows and Factory operation table rows; it skips fenced code blocks. It is not a general Markdown parser. Missing or ambiguous selectors fail rather than returning an arbitrary match. A heading includes its nested headings; a row locator covers the exact row. Inspect character counts before requesting large ranges.

For an uncommitted edit, inspect the working-tree file directly; the locator intentionally reads committed content only. No network service, dependency installation or Factory execution is required.
