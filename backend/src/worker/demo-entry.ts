/**
 * The Worker entry of a public demo installation (ADR 0016): the normal Worker, plus the
 * demo company its nightly reset loads. Only the `demo` environment of the deployment
 * template uses this entry, so a company's own installation never bundles the demo company.
 */
import demoCompanySql from '../../../database/seed/demo-company.sql';
import { registerDemoCompany } from './demo';
import { snapshotStatements } from './demo-snapshot';
import worker from './index';

registerDemoCompany((nowMs) => snapshotStatements(demoCompanySql, nowMs));

export default worker;
