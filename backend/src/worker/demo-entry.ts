/**
 * The Worker entry of a demo installation (ADR 0016): the normal Worker, plus the demo company
 * its nightly reset loads. Only the `demo` environment of the deployment template uses this
 * entry, so a company's own installation never bundles the demo company, and only this entry
 * can run the authenticated shared demo.
 */
import demoCompanySql from '../../../database/seed/demo-company.sql';
import { markDemoEntry, registerDemoCiSignIn, registerDemoCompany } from './demo';
import { snapshotStatements } from './demo-snapshot';
import { exchangeGithubReviewer } from './github-reviewer';
import worker from './index';

markDemoEntry();
registerDemoCiSignIn(exchangeGithubReviewer);
registerDemoCompany((nowMs) => snapshotStatements(demoCompanySql, nowMs));

export default worker;
