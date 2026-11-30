# Integrations

Country-specific adapters (for example the Belgian attendance providers) live here behind the ports in `src/application/official-attendance-ports.ts` ([ADR 0017](../../../docs/adr/0017-official-attendance-ports.md)). Only `mock/` exists: a stand-in for tests and local development that sends nothing anywhere. Provider traffic stays disabled until the gates in [docs/belgium.md](../../../docs/belgium.md) are met.
