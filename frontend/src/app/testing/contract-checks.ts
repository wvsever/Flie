import type { ContractChecks } from '../pages/contract-check-rules';

/** What the server answers for a quotation whose contract checks were never saved (BC24). */
export const NOTHING_RECORDED: ContractChecks = {
  breyne: null,
  architectRequired: null,
  offPremises: null,
  newOrConverted: null,
  urgentRepair: null,
  breyneItems: {},
  depositCents: null,
  worksDoneCents: null,
  askedCents: null,
  guarantee: null,
  certificateGivenOn: null,
  signedOn: null,
  conditionMetOn: null,
  guaranteeProofOn: null,
  provisionalOn: null,
  firstReleaseOn: null,
  finalOn: null,
  secondReleaseOn: null,
  withdrawalInfoOn: null,
  earlyStartAskedOn: null,
  withdrawnOn: null,
  donePercent: null,
  version: 0,
};
