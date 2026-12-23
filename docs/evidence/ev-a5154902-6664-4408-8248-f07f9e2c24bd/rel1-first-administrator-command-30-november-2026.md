# REL1 first-administrator command, 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: REL1 first-administrator command, 30 November 2026** — `npm run rehearse:bootstrap`: 10 of 10 checks passed in about 23 seconds, against a throwaway local database with no account.

- **Empty database:** the command printed one 43-character link at the given `https` address. The invitation table held an administrator invitation whose hash is the SHA-256 of the printed token, and the token itself appeared nowhere in the database. The setup record was deactivated, had no sign-in and was not an administrator.
- **Repeated run:** the unused link was revoked and one new pending link issued. Both runs were audited.
- **Administrator exists:** the command exited 1, printed no link and changed nothing.
- **Bad input:** a missing name or a plain `http` address exited 2 before reading the database.
- **API test** (415 backend tests in all): an invitation in the command's format previews as an administrator invitation. Reactivating or promoting the setup record gets 409 `setup-record`.
- **Not proven:** a run against a remote D1 database and a sign-in through a real identity provider.

**CI for the first-administrator command** — Run 42 at `1584eb3` (https://github.com/wvsever/Flie/actions/runs/46359559026): **success**.
