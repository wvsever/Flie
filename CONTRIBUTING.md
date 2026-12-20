# Contributing to Flie

Contributions are welcome. Open an issue for a substantial feature or architecture change. Keep pull requests small, include tests and document any user-facing or migration changes.

Collaborators cannot push to `main` directly. Work on your own branch and open a pull request. It merges once the code owner approves it and CI passes; pushing again after approval needs a fresh review. See [repository protection](docs/repository-protection.md).

- Use synthetic data and generic examples only. No real employee, company, deployment or government credentials.
- Follow [AGENTS.md](AGENTS.md) and the architecture boundaries. Document significant decisions as ADRs.
- Use strict TypeScript, formatting and lint checks across Angular and the Worker. Add the applicable checks and rely on [hosted CI](docs/deployment.md#cicd) after opening a pull request. Local execution is optional for human development, never a PR prerequisite or authoritative CI result.
- Make every new page reachable from the menu for the roles that can use them, and add demo data and demo-guide steps that show the feature; see the workflow in [AGENTS.md](AGENTS.md#workflow).
- Test role and assignment boundaries, mobile usability and offline behaviour where relevant. Provide reproducible test results.
- Ensure contributions and dependencies are compatible with Apache-2.0. Do not include proprietary assets or code without permission.
- Report security issues privately as described in SECURITY.md.
