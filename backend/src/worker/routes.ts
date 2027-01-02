/**
 * Route classification for the same-origin API. Every path under /api is
 * answered by the Worker with JSON, so an unknown API path can never fall
 * through to the single-page application shell.
 */
export const API_VERSION = 'v1';

export type RouteId =
  | 'health'
  | 'company.get'
  | 'company.update'
  | 'session.get'
  | 'session.delete'
  | 'auth.methods'
  | 'auth.login'
  | 'auth.callback'
  | 'dev.members'
  | 'dev.signIn'
  | 'dev.reviewer'
  | 'demo.ciSignIn'
  | 'demo.personas'
  | 'demo.persona'
  | 'members.list'
  | 'member.role'
  | 'member.deactivate'
  | 'member.reactivate'
  | 'invitations.list'
  | 'invitations.create'
  | 'invitations.preview'
  | 'invitation.revoke'
  | 'employers.list'
  | 'employers.create'
  | 'employer.update'
  | 'workers.list'
  | 'workers.create'
  | 'worker.update'
  | 'worker.engagements.create'
  | 'worker.openWork.get'
  | 'engagement.end'
  | 'project.openEnds.get'
  | 'worksite.openEnds.get'
  | 'projects.list'
  | 'projects.create'
  | 'project.chain.list'
  | 'project.chain.add'
  | 'project.catena.read'
  | 'project.catenaSubmissions.list'
  | 'project.catenaSubmissions.declare'
  | 'catenaSubmission.lookUp'
  | 'catenaCodes.read'
  | 'chainParty.update'
  // A project's certificate checklist (BC40, ADR 0079).
  | 'project.certificates.list'
  | 'project.certificates.add'
  | 'projectCertificate.remove'
  // A project's public works contract and its claims (BC25, ADR 0082).
  | 'project.publicContract.get'
  | 'project.publicContract.save'
  | 'project.publicContract.remove'
  | 'project.publicAdvance.get'
  | 'project.publicAdvance.save'
  | 'project.publicAdvance.remove'
  | 'project.term.get'
  | 'project.term.save'
  | 'project.term.remove'
  | 'project.publicTerm.get'
  | 'project.publicTerm.save'
  | 'publicTerms.list'
  | 'project.publicTerm.remove'
  | 'worksite.worksDeclarations.get'
  | 'worksite.publicContract.get'
  | 'worksite.publicEvents.get'
  | 'worksite.publicEvents.add'
  | 'project.publicEvents.list'
  | 'publicEvent.save'
  | 'publicEvent.remove'
  // Photos with an event and of a signed paper, and a project's documents (ADRs 0188 and 0189).
  | 'publicEventPhoto.get'
  | 'publicEventPhoto.put'
  | 'publicEventPhoto.remove'
  | 'signedCopyPhoto.get'
  | 'signedCopyPhoto.put'
  | 'signedCopyPhoto.remove'
  | 'project.documents.list'
  | 'project.documents.announce'
  | 'projectDocument.remove'
  | 'projectDocument.access'
  | 'worksite.documents.list'
  | 'worksite.document.get'
  | 'me.siteDocuments.list'
  | 'projectDocument.file.get'
  | 'projectDocument.file.put'
  | 'publicClaim.save'
  | 'publicClaim.remove'
  | 'project.claimStatements.get'
  | 'publicClaim.statement.save'
  | 'project.recognitions.list'
  | 'preventionDocuments.list'
  | 'preventionDocuments.add'
  | 'preventionDocument.remove'
  | 'companyAgreements.list'
  | 'companyAgreements.add'
  | 'companyAgreement.remove'
  | 'companyRecognitions.list'
  | 'companyRecognitions.add'
  | 'companyRecognition.remove'
  | 'dossier.get'
  | 'dossierDocuments.create'
  | 'dossierDocument.update'
  | 'dossierDocument.remove'
  | 'worksite.dossier.get'
  | 'worksite.regionalRules.get'
  | 'agencyInvoices.get'
  | 'agencyInvoiceLines.create'
  | 'agencyInvoiceLine.update'
  | 'agencyInvoiceLine.decide'
  | 'invoices.list'
  | 'invoices.register'
  | 'invoices.create'
  | 'customerPayments.list'
  | 'interestRates.list'
  | 'interestRates.save'
  | 'customerPayments.addEntry'
  | 'customerPayments.saveCollection'
  | 'eInvoiceInbox.list'
  | 'eInvoiceInbox.read'
  | 'eInvoiceInbox.setAside'
  | 'invoiceSends.list'
  | 'invoiceSends.send'
  | 'invoiceSends.followUp'
  | 'invoiceSends.settle'
  | 'invoiceSends.file'
  | 'eInvoiceConnection.get'
  | 'eInvoiceConnection.save'
  | 'eInvoiceConnection.remove'
  | 'eInvoiceConnection.check'
  | 'letterMails.list'
  | 'letterMails.send'
  | 'letterMails.retry'
  | 'letterMails.remove'
  | 'customerPaymentEntry.remove'
  | 'bankruptcyFiles.list'
  | 'bankruptcyFiles.parties'
  | 'bankruptcyFiles.add'
  | 'bankruptcyFile.update'
  | 'bankruptcyFile.remove'
  | 'recycledLoads.list'
  | 'recycledLoad.save'
  | 'recycledLoad.remove'
  | 'recycledFiles.list'
  | 'recycledFile.get'
  | 'recycledFile.put'
  | 'recycledFile.remove'
  | 'productSearch'
  | 'recallNotices.list'
  | 'recallNotices.add'
  | 'recallNotice.update'
  | 'recallNotice.remove'
  | 'paymentHolds.list'
  | 'paymentHolds.add'
  | 'paymentHolds.companies'
  | 'paymentHold.update'
  | 'paymentHold.remove'
  | 'inspectionVisits.list'
  | 'inspectionVisits.add'
  | 'inspectionVisit.update'
  | 'inspectionVisit.remove'
  | 'inspectionVisit.shifts'
  | 'inspectionVisitRepair.finish'
  | 'inspectionVisitPhoto.get'
  | 'inspectionVisitPhoto.put'
  | 'inspectionVisitPhoto.remove'
  | 'worksite.inspectionRepairs'
  | 'worksite.quotedWork'
  | 'officeReminders.read'
  | 'siteReminders.read'
  | 'invoice.vat.confirm'
  | 'invoice.premiumSheet.get'
  | 'invoice.premiumSheet.save'
  | 'invoice.premiumStatements.issue'
  | 'invoice.get'
  | 'invoice.update'
  | 'invoice.discard'
  | 'invoice.issue'
  | 'invoice.lines.add'
  | 'invoice.line.remove'
  | 'project.billable'
  | 'invoiceSettings.save'
  | 'engagement.posting.set'
  | 'engagement.limosaSeen.set'
  | 'engagement.workerCategory.set'
  | 'workerCategories.list'
  | 'economicUnemployment.get'
  | 'economicUnemployment.days.create'
  | 'economicUnemployment.crewDays.create'
  | 'economicUnemployment.day.delete'
  | 'economicUnemployment.notices.create'
  | 'economicUnemployment.notice.update'
  | 'economicUnemployment.notice.delete'
  | 'safety.get'
  | 'safetyQualifications.create'
  | 'safetyQualification.update'
  | 'worksite.safety.get'
  | 'worksite.safetyRequirements.set'
  | 'worksite.temporaryMobile.set'
  // Prior notice and safety coordination facts per site (BC23, ADR 0046).
  | 'worksite.coordination.get'
  | 'worksite.coordination.set'
  // Risk assessments and toolbox talks per site (BC37, ADR 0089).
  | 'worksite.safetyRecords.list'
  | 'worksite.safetyRecords.add'
  | 'siteSafetyRecord.remove'
  | 'equipmentInspections.list'
  | 'equipmentInspections.add'
  | 'equipmentInspection.remove'
  | 'worksite.equipmentInspections'
  | 'project.acceptance.get'
  | 'project.acceptance.save'
  | 'project.acceptance.remove'
  | 'project.energyDeclaration.get'
  | 'project.energyDeclaration.save'
  | 'project.energyDeclaration.remove'
  | 'project.roofPremium.get'
  | 'project.roofPremium.save'
  | 'project.roofPremium.remove'
  | 'project.acceptanceRecords.list'
  | 'project.acceptanceRecords.add'
  | 'acceptanceRecord.remove'
  | 'project.stop.get'
  | 'project.stop.save'
  | 'project.stop.remove'
  | 'project.stopHours.get'
  | 'project.costs.get'
  | 'project.costs.list'
  | 'uninvoicedWork.list'
  | 'uninvoicedWork.dismiss'
  | 'uninvoicedWork.restore'
  | 'shortcomings.list'
  | 'shortcomings.add'
  | 'shortcoming.update'
  | 'shortcoming.remove'
  | 'shortcomingParties.list'
  | 'afterSales.list'
  | 'afterSales.add'
  | 'afterSalesFile.update'
  | 'afterSalesFile.remove'
  | 'afterSalesPhoto.get'
  | 'afterSalesPhoto.put'
  | 'afterSalesPhoto.remove'
  | 'afterSalesRepair.remove'
  | 'suppliedProduct.get'
  | 'suppliedProduct.save'
  | 'suppliedProduct.remove'
  | 'workOrder.job.get'
  | 'workOrder.job.visits.add'
  | 'workOrder.job.repairs.add'
  | 'workOrder.job.photo.get'
  | 'workOrder.job.photo.put'
  | 'heldAmounts.list'
  | 'heldAmounts.add'
  | 'heldAmount.update'
  | 'heldAmount.remove'
  | 'heldAmount.releases.add'
  | 'heldRelease.update'
  | 'heldRelease.remove'
  | 'maintenanceContracts.list'
  | 'maintenanceContracts.add'
  | 'maintenanceContract.update'
  | 'maintenanceContract.remove'
  | 'maintenanceContract.visits.add'
  | 'handoverReminders.get'
  | 'companyPapers.list'
  | 'companyPapers.add'
  | 'companyPaper.update'
  | 'companyPaper.remove'
  | 'companyPaperFiles.list'
  | 'companyPaperFile.get'
  | 'companyPaperFile.put'
  | 'companyPaperFile.remove'
  | 'applianceVisitFiles.list'
  | 'applianceVisitFile.get'
  | 'applianceVisitFile.put'
  | 'applianceVisitFile.remove'
  | 'equipmentInspectionFiles.list'
  | 'equipmentInspectionFile.get'
  | 'equipmentInspectionFile.put'
  | 'equipmentInspectionFile.remove'
  | 'paperCopies.list'
  | 'paperCopies.add'
  | 'paperCopy.update'
  | 'paperCopy.remove'
  | 'officeTasks.list'
  | 'officeTasks.add'
  | 'officeTask.update'
  | 'officeTask.remove'
  | 'officeLineDays.list'
  | 'officeLineDays.add'
  | 'officeLineDay.update'
  | 'officeLineDay.remove'
  | 'officeTicks.list'
  | 'officeTicks.add'
  | 'officeTick.update'
  | 'officeTick.remove'
  | 'tools.list'
  | 'tools.add'
  | 'tool.places'
  | 'worksite.tools'
  | 'tool.update'
  | 'tool.remove'
  | 'workerItems.list'
  | 'workerItems.add'
  | 'workerItem.update'
  | 'workerItem.remove'
  | 'damageFiles.list'
  | 'damageFiles.add'
  | 'damageFile.update'
  | 'damageFile.remove'
  | 'equipmentAbroad.list'
  | 'equipmentAbroad.add'
  | 'equipmentAbroad.update'
  | 'equipmentAbroad.remove'
  | 'tachographs.list'
  | 'vehicle.tachograph.save'
  | 'vehicleCosts.list'
  | 'vehicleCosts.add'
  | 'vehicleCost.update'
  | 'vehicleCost.remove'
  | 'ownPremises.list'
  | 'ownPremises.add'
  | 'ownPremise.update'
  | 'ownPremise.remove'
  | 'premiseChecks.list'
  | 'premiseChecks.add'
  | 'premiseCheck.update'
  | 'premiseCheck.remove'
  | 'payLines.list'
  | 'payLines.add'
  | 'payLine.update'
  | 'payLine.remove'
  | 'payDays.list'
  | 'payDays.add'
  | 'payDay.update'
  | 'payDay.remove'
  | 'headcountTicks.list'
  | 'headcountTicks.add'
  | 'headcountTick.update'
  | 'headcountTick.remove'
  | 'fireParts.list'
  | 'fireParts.add'
  | 'firePartFiles.list'
  | 'firePartFile.get'
  | 'firePartFile.put'
  | 'firePartFile.remove'
  | 'firePart.update'
  | 'firePart.remove'
  | 'fireDrills.list'
  | 'fireDrills.add'
  | 'fireDrill.update'
  | 'fireDrill.remove'
  | 'headcount.get'
  | 'termRequests.list'
  | 'termRequests.add'
  | 'termRequest.update'
  | 'termRequest.remove'
  | 'projectReferences.list'
  | 'projectReferences.add'
  | 'projectReference.update'
  | 'projectReference.remove'
  | 'projectReferences.finished'
  | 'project.referenceAnswer.save'
  | 'vehicleCards.list'
  | 'vehicleCards.add'
  | 'vehicleCard.update'
  | 'vehicleCard.remove'
  | 'heatPumpModels.list'
  | 'heatPumpModels.add'
  | 'heatPumpModel.update'
  | 'heatPumpModel.remove'
  | 'dustKinds.list'
  | 'dustKinds.add'
  | 'dustKind.update'
  | 'dustKind.remove'
  | 'workRulesCopies.list'
  | 'workRulesCopies.add'
  | 'workRulesCopy.update'
  | 'workRulesCopy.remove'
  | 'workRulesChanges.list'
  | 'workRulesChanges.add'
  | 'workRulesChange.update'
  | 'workRulesChange.remove'
  | 'workRulesItems.list'
  | 'workRulesItems.add'
  | 'workRulesItem.update'
  | 'workRulesItem.remove'
  | 'preventionNotices.list'
  | 'preventionNotices.add'
  | 'preventionNotice.update'
  | 'preventionNotice.remove'
  | 'preventionServiceYears.list'
  | 'preventionServiceYears.add'
  | 'preventionServiceYear.update'
  | 'preventionServiceYear.remove'
  | 'vehicleLoads.list'
  | 'vehicleLoads.add'
  | 'vehicleLoad.update'
  | 'vehicleLoad.remove'
  | 'damageFile.photos'
  | 'damageFile.photo.get'
  | 'damageFile.photo.put'
  | 'damageFile.photo.remove'
  | 'officeDue.get'
  | 'maintainedAppliances.list'
  | 'maintainedAppliances.add'
  | 'maintainedAppliance.update'
  | 'maintainedAppliance.remove'
  | 'maintainedAppliance.visits.add'
  | 'maintainedAppliance.order.link'
  | 'applianceVisit.report'
  | 'applianceVisit.remove'
  | 'project.energyEvidence.read'
  | 'project.energyEvidence.save'
  | 'project.energyEvidence.remove'
  | 'worksite.energyEvidence'
  | 'hazardousProducts.list'
  | 'hazardousProducts.add'
  | 'hazardousProduct.update'
  | 'hazardousProduct.remove'
  | 'hazardousProduct.sheet.get'
  | 'hazardousProduct.sheet.put'
  | 'worksite.products.list'
  | 'worksite.product.link'
  | 'worksite.product.unlink'
  | 'me.productSheets.list'
  | 'worksite.wasteRemovals.list'
  | 'worksite.wasteRemovals.add'
  | 'worksite.wasteInvoice.link'
  | 'worksite.wasteInvoice.unlink'
  | 'wasteRemoval.update'
  | 'wasteRemoval.remove'
  | 'wasteRemoval.photo.get'
  | 'wasteRemoval.photo.put'
  | 'accidents.list'
  | 'siteReports.list'
  | 'worksite.report.form'
  | 'worksite.report.add'
  | 'worksite.supplements.form'
  | 'worksite.supplements.add'
  | 'worksite.travel.form'
  | 'worksite.travel.add'
  | 'accidents.add'
  | 'accident.update'
  | 'accident.remove'
  | 'sickPayClaims.list'
  | 'sickPayClaims.due'
  | 'sickPayClaims.add'
  | 'sickPayClaim.update'
  | 'sickPayClaim.remove'
  | 'leaveYear.get'
  | 'leaveAllowances.add'
  | 'leaveAllowance.update'
  | 'leaveAllowance.remove'
  | 'trainings.list'
  | 'trainings.add'
  | 'training.update'
  | 'training.remove'
  | 'apprentices.list'
  | 'apprentices.add'
  | 'apprentice.update'
  | 'apprentice.remove'
  | 'flexiJobs.list'
  | 'flexiJobs.add'
  | 'flexiJobs.day'
  | 'flexiJob.update'
  | 'flexiJob.remove'
  | 'flexiJob.records'
  | 'studentContracts.list'
  | 'studentContracts.add'
  | 'studentContracts.plan'
  | 'studentContract.update'
  | 'studentContract.remove'
  | 'studentContract.hours'
  | 'dimonaReferences.list'
  | 'dimonaReferences.add'
  | 'dimonaReference.update'
  | 'dimonaReference.remove'
  | 'permitRenewals.list'
  | 'permitRenewals.add'
  | 'permitRenewal.update'
  | 'permitRenewal.remove'
  | 'ninePoints.list'
  | 'ninePoints.add'
  | 'ninePoint.update'
  | 'ninePoint.remove'
  | 'driverCards.list'
  | 'driverCards.add'
  | 'driverCard.update'
  | 'driverCard.remove'
  | 'wageClaims.list'
  | 'wageClaims.add'
  | 'wageClaim.update'
  | 'wageClaim.remove'
  | 'awayStays.list'
  | 'awayStays.add'
  | 'awayStay.update'
  | 'awayStay.remove'
  | 'competentPersons.list'
  | 'competentPersons.add'
  | 'competentPerson.update'
  | 'competentPerson.remove'
  | 'preventionContacts.list'
  | 'preventionContacts.add'
  | 'preventionContact.update'
  | 'preventionContact.remove'
  | 'contractKinds.list'
  | 'contractKinds.add'
  | 'contractKind.update'
  | 'contractKind.remove'
  | 'longService.list'
  | 'longService.add'
  | 'longServiceOne.update'
  | 'longServiceOne.remove'
  | 'longServiceOne.addLeave'
  | 'contractDates.due'
  | 'fitnessDecisions.list'
  | 'fitnessDecisions.add'
  | 'fitnessDecision.update'
  | 'fitnessDecision.remove'
  | 'workingPartners.list'
  | 'workingPartners.add'
  | 'workingPartner.update'
  | 'workingPartner.remove'
  | 'companyContacts.list'
  | 'companyContacts.add'
  | 'companyContact.update'
  | 'companyContact.remove'
  | 'workerRequests.list'
  | 'workerRequests.add'
  | 'workerRequests.due'
  | 'workerRequest.update'
  | 'workerRequest.remove'
  | 'noticeNumbers.list'
  | 'noticeNumbers.add'
  | 'noticeNumber.update'
  | 'noticeNumber.remove'
  | 'vehicleLetters.list'
  | 'vehicleLetters.due'
  | 'vehicleLetters.add'
  | 'vehicleLetter.update'
  | 'vehicleLetter.remove'
  | 'worksite.facilities.get'
  | 'worksite.facilities.save'
  | 'worksite.facilities.remove'
  | 'worksite.pollution.get'
  | 'worksite.pollution.add'
  | 'pollutionEvent.update'
  | 'pollutionEvent.remove'
  | 'pollutionEvent.addNotice'
  | 'pollutionNotice.remove'
  | 'pollutionPhoto.get'
  | 'pollutionPhoto.put'
  | 'pollutionPhoto.remove'
  | 'workOrder.risks.get'
  | 'workOrder.risks.put'
  | 'worksite.scaffolds.get'
  | 'worksite.scaffolds.add'
  | 'scaffoldInspection.update'
  | 'scaffoldInspection.remove'
  | 'worksite.signs.get'
  | 'worksite.signs.remove'
  | 'worksite.signs.addContact'
  | 'worksite.signs.addRound'
  | 'worksite.signs.addCall'
  | 'signContact.update'
  | 'signRound.update'
  | 'signRounds.missing'
  | 'signCall.update'
  | 'signRecord.remove'
  | 'signPhoto.get'
  | 'signPhoto.put'
  | 'signPhoto.remove'
  | 'worksite.street.get'
  | 'worksite.street.remove'
  | 'worksite.street.addLetter'
  | 'worksite.street.addParking'
  | 'neighbourLetter.update'
  | 'parkingSigns.update'
  | 'streetRecord.remove'
  | 'streetPhoto.get'
  | 'streetPhoto.put'
  | 'streetPhoto.remove'
  | 'streetReminders.get'
  | 'worksite.power.get'
  | 'worksite.power.add'
  | 'sitePower.update'
  | 'sitePower.remove'
  | 'worksite.pumping.get'
  | 'worksite.pumping.add'
  | 'pumpingJob.update'
  | 'pumpingJob.remove'
  | 'pumpingJob.addReading'
  | 'pumpingReading.remove'
  | 'pumpingYear.get'
  | 'runningPumps.list'
  | 'worksite.condition.get'
  | 'worksite.condition.addRound'
  | 'conditionRound.update'
  | 'conditionRound.remove'
  | 'conditionRound.addPlace'
  | 'conditionPlace.remove'
  | 'conditionPhoto.get'
  | 'conditionPhoto.put'
  | 'conditionPhoto.remove'
  | 'worksite.accessNotices.add'
  | 'accessNotice.update'
  | 'accessNotice.remove'
  | 'worksite.inspectionDossiers.list'
  | 'worksite.inspectionDossier.make'
  | 'worker.safetyProfile.set'
  | 'me.safety'
  | 'project.update'
  | 'worksites.list'
  | 'worksites.create'
  | 'worksite.get'
  | 'worksite.update'
  | 'worksite.assignments.list'
  | 'worksite.assignments.create'
  | 'assignment.end'
  | 'me.day'
  | 'siteLabels.list'
  | 'me.time'
  | 'me.catchUpRest'
  | 'me.hoursStatement'
  | 'hoursStatement.read'
  | 'me.workerItems'
  | 'me.travel'
  | 'me.supplementHours'
  | 'me.signRounds'
  | 'me.weatherReturn'
  | 'me.timeEvents.create'
  | 'me.timeEvent.linkSite'
  | 'timesheets.list'
  | 'timesheets.approve'
  | 'timesheets.reopen'
  | 'timesheets.export'
  | 'me.timesheets.submit'
  | 'timesheets.entries'
  | 'timesheets.corrections'
  | 'worksite.workOrders.list'
  | 'worksite.workOrders.create'
  | 'workOrder.get'
  | 'workOrder.update'
  | 'workOrder.act'
  | 'me.workOrders'
  | 'dashboard.get'
  | 'legalKnowledge.read'
  | 'compliance.get'
  | 'me.compliance'
  | 'complianceEvidence.create'
  | 'complianceEvidence.status'
  | 'compliancePolicy.get'
  | 'compliancePolicy.update'
  | 'workOrder.photos.list'
  | 'workOrder.materials.list'
  | 'workOrder.materials.book'
  | 'workOrder.deliveries'
  | 'workOrder.signatures.list'
  | 'workOrder.signatures.sign'
  | 'workOrder.signature.email'
  | 'workOrder.photo.get'
  | 'workOrder.photo.put'
  | 'workOrder.photo.share'
  | 'workOrder.photo.unshare'
  | 'plan.get'
  | 'plan.shifts.create'
  | 'plan.shift.delete'
  | 'plan.absences.create'
  | 'plan.absence.delete'
  | 'plan.publish'
  | 'calendar.list'
  | 'calendar.entries.add'
  | 'calendar.entry.delete'
  // Working-time arrangements (BC22, ADR 0044 amendment of 6 December 2026).
  | 'workingTimeArrangements.list'
  | 'workingTimeArrangements.add'
  | 'workingTimeArrangement.remove'
  | 'weekendNotices.list'
  | 'weekendNotices.add'
  | 'weekendNotice.remove'
  | 'workRulesHours.list'
  | 'workRulesHours.add'
  | 'workRulesHours.remove'
  // The joint committee per staff group, from a date (BC29, ADR 0050).
  | 'jointCommittees.list'
  | 'jointCommittees.add'
  | 'jointCommittee.remove'
  | 'me.schedule'
  | 'photoPolicy.get'
  | 'photoPolicy.update'
  | 'retentionPolicy.get'
  | 'retentionPolicy.update'
  | 'rateLimitAlerts.get'
  | 'timesheets.approvals'
  | 'privacy.export'
  | 'privacy.erase'
  | 'worksite.official.get'
  | 'worksite.declarations.create'
  | 'declaration.remove'
  | 'me.official'
  | 'officialSubmissions.create'
  | 'officialSubmission.reconcile'
  | 'officialDay.get'
  | 'me.absenceRequests'
  | 'me.absenceRequests.create'
  | 'absenceRequests.list'
  | 'absenceRequest.get'
  | 'absenceRequest.act'
  | 'vehicles.list'
  | 'vehicles.create'
  | 'vehicle.update'
  | 'vehicle.assignments.create'
  | 'vehicleAssignment.end'
  | 'me.vehicles'
  | 'me.trips.create'
  | 'trips.list'
  | 'trips.create'
  | 'trip.get'
  | 'trip.corrections.create'
  | 'lowEmissionZones.list'
  | 'lowEmissionZones.create'
  | 'lowEmissionZone.update'
  | 'lowEmissionZone.rules.create'
  | 'worksite.lowEmissionZone.set'
  | 'lowEmissionExceptions.list'
  | 'lowEmissionExceptions.create'
  | 'lowEmissionDayPasses.list'
  | 'lowEmissionDayPasses.create'
  | 'lowEmissionDayPass.withdraw'
  | 'lowEmissionDerogations.list'
  | 'lowEmissionDerogations.create'
  | 'lowEmissionDerogation.withdraw'
  | 'payrollMappings.list'
  | 'payrollMappings.create'
  | 'payrollWeek.get'
  // Weeks given to payroll (BC53, ADR 0199).
  | 'payrollGiven.read'
  | 'payrollGiven.mark'
  | 'payrollGiven.changes'
  // Wage categories per worker, from a date (BC35, ADR 0077).
  | 'wageCategories.list'
  | 'wageCategories.add'
  | 'wageCategory.remove'
  // Daily travel per worker (BC35, ADR 0077 amendment).
  | 'travelDays.list'
  | 'travelDays.add'
  | 'travelYear.read'
  | 'travelDay.remove'
  | 'supplementHours.list'
  | 'supplementHours.add'
  | 'supplementHours.remove'
  | 'ownTools.list'
  | 'ownTools.add'
  | 'ownTools.remove'
  | 'privacyPapers.get'
  | 'privacyPapers.save'
  | 'privacyLog.list'
  | 'privacyLog.add'
  | 'privacyLog.update'
  | 'privacyLog.remove'
  | 'wageNotices.list'
  | 'wageNotices.hours'
  | 'wageNotice.save'
  | 'wageNotice.remove'
  | 'teamWork.read'
  | 'workedDays.read'
  | 'teamWork.add'
  | 'teamWork.remove'
  | 'partTime.read'
  | 'partTime.records'
  | 'engagement.partTime.set'
  | 'payrollPolicy.get'
  // Company choices (ADR 0045).
  | 'companyChoices.get'
  | 'companyChoices.update'
  | 'firstAidCard.get'
  | 'firstAidCard.update'
  | 'payrollPolicy.update'
  | 'officialIdentifiers.get'
  | 'worker.nationalNumber.set'
  | 'worker.nationalNumber.remove'
  | 'employer.officialNumber.set'
  | 'employer.officialNumber.remove'
  | 'worksite.officialPlace.set'
  | 'worksite.officialPlace.remove'
  | 'project.visits.list'
  | 'project.visits.create'
  | 'visit.act'
  | 'visitFlag.resolve'
  | 'worksite.crewMessages.list'
  | 'worksite.crewMessages.create'
  | 'worksite.crewMessages.crew'
  | 'worksite.diary.get'
  | 'worksite.diary.write'
  | 'worksite.diary.period'
  // Weather stops (BC6, ADR 0091).
  | 'worksite.weatherStops.list'
  | 'worksite.weatherStops.create'
  | 'weatherStop.act'
  | 'weatherStops.list'
  | 'me.crewMessages'
  | 'me.crewMessage.confirm'
  | 'worksite.snags.list'
  | 'worksite.snags.create'
  | 'project.snags.list'
  | 'snags.open'
  | 'snag.act'
  | 'snag.photo.get'
  | 'snag.photo.put'
  // Ground works and utility plans (BC27, ADR 0066): records only, no rule.
  | 'workOrder.devices.list'
  | 'workOrder.devices.add'
  | 'device.update'
  | 'device.remove'
  | 'installerNotices.list'
  | 'installerNotices.markSent'
  | 'workOrder.firePermission.get'
  | 'workOrder.firePermission.put'
  | 'workOrder.groundWorks.get'
  | 'workOrder.groundWorks.put'
  | 'workOrder.groundFindings.create'
  | 'groundFinding.report'
  | 'groundFinding.photo.get'
  | 'groundFinding.photo.put'
  // The asbestos check before a job and a find during it (BC48, ADR 0096): records only.
  | 'workOrder.asbestos.get'
  | 'workOrder.asbestos.put'
  | 'workOrder.asbestosRemoval.put'
  | 'workOrder.asbestosFinds.create'
  | 'groundFinding.asbestosOutcome'
  | 'worksite.snagLinks.list'
  | 'worksite.snagLinks.create'
  | 'snagLink.revoke'
  // Public: anyone holding a read-only snag link (BC19 second slice); no session is resolved.
  | 'snagLink.view'
  // Public: one photo of a snag the link shows; the token is in the body.
  | 'snagLink.photo'
  | 'project.links.list'
  | 'project.links.create'
  | 'projectLink.revoke'
  // Public: anyone holding a read-only project link (BC18 slice 2); no session is resolved.
  | 'projectLink.view'
  // Public: one photo shared with a link's project (BC18 slice 3); the token is in the body.
  | 'projectLink.photo'
  | 'customers.list'
  | 'customers.create'
  | 'customers.update'
  | 'customers.deactivate'
  | 'customers.export'
  | 'customers.erase'
  | 'customers.invitations.create'
  | 'customerInvitation.revoke'
  | 'customerInvitations.preview'
  | 'customers.projects.create'
  | 'customerProjectAccess.update'
  | 'dev.customerSignIn'
  // Customer routes (BC18): only these ids start with `customer.`, and only these resolve a
  // customer session. Staff route ids must never start with it.
  | 'customer.session.get'
  | 'customer.session.delete'
  | 'customer.projects.list'
  | 'customer.project.visits'
  | 'customer.project.photos'
  | 'customer.project.photo'
  | 'customer.visit.flag'
  // Extra work to approve (ADR 0163) and the handover file (ADR 0164).
  | 'customer.project.extras'
  | 'customer.extra.answer'
  | 'customer.project.defects'
  | 'customer.project.defects.add'
  | 'customer.project.defects.photo'
  | 'customer.project.handover'
  | 'customer.handover.receive'
  | 'customer.project.document'
  // Site permits (BC16, ADR 0036).
  | 'sitePermits.list'
  | 'sitePermits.create'
  | 'sitePermit.update'
  | 'sitePermit.remove'
  | 'sitePermit.file.get'
  | 'sitePermit.file.put'
  | 'sitePermit.file.remove'
  | 'sitePermitSettings.get'
  | 'sitePermitSettings.update'
  | 'sitePermitReminders.list'
  | 'me.sitePermits'
  | 'engagement.welcome.get'
  | 'welcomeRecords.create'
  | 'welcomeRecord.remove'
  | 'workstationSheet.save'
  | 'workstationSheet.remove'
  // Itemised quotations and tax codes (B1, ADR 0067): administrators only.
  | 'taxCodes.list'
  | 'taxCodes.create'
  | 'taxCode.update'
  | 'quotations.list'
  | 'quotations.create'
  | 'quotation.get'
  | 'quotation.revisions.create'
  // Private-customer contract checks and the ten-year insurance (BC24, ADR 0087).
  | 'tenders.list'
  | 'quotationFollowUps.list'
  | 'quotationRevision.followUp'
  | 'quotationRevision.followUp.get'
  | 'quotation.tender.get'
  | 'quotation.tender.save'
  | 'quotation.tender.remove'
  // Extra work the customer approves (BC10, BC18, ADR 0163).
  | 'quotation.extra.get'
  | 'quotation.extra.save'
  | 'quotation.extra.remove'
  | 'quotationRevision.approveOnPaper'
  // The handover file shared with the customer (BC40, BC18, ADR 0164).
  | 'project.handoverShares.list'
  | 'project.handoverShares.create'
  | 'handoverShare.withdraw'
  | 'quotation.renovationLoan.get'
  | 'quotation.renovationLoan.save'
  | 'quotation.renovationLoan.remove'
  | 'quotation.contractChecks.get'
  | 'quotation.contractChecks.save'
  // Contracts a customer may still withdraw from (BC79, ADR 0145).
  | 'openWithdrawals.list'
  | 'liabilityInsurance.get'
  | 'liabilityInsurance.save'
  | 'quotationRevision.save'
  | 'quotationRevision.move'
  | 'lendingNotes.list'
  | 'lendingNotes.create'
  | 'lendingNote.update'
  | 'lendingNote.remove'
  | 'vehiclePapers.list'
  | 'vehiclePapers.create'
  | 'vehiclePaper.update'
  | 'vehiclePaper.remove'
  | 'vehiclePaperReminders.list'
  | 'vehiclePaperFiles.list'
  | 'vehiclePaperFile.get'
  | 'vehiclePaperFile.put'
  | 'vehiclePaperFile.remove'
  | 'wasteRemovalFiles.list'
  | 'wasteRemovalFile.get'
  | 'wasteRemovalFile.put'
  | 'wasteRemovalFile.remove'
  | 'supplierInvoiceFiles.list'
  | 'supplierInvoiceFile.get'
  | 'supplierInvoiceFile.put'
  | 'supplierInvoiceFile.remove'
  | 'damagePapers.list'
  | 'damagePaper.get'
  | 'damagePaper.put'
  | 'damagePaper.remove'
  | 'signedQuotations.of'
  | 'signedQuotation.get'
  | 'signedQuotation.put'
  | 'signedQuotation.remove'
  // Counterparty withholding checks (BC3, ADR 0041).
  | 'withholdingChecks.list'
  | 'withholdingChecks.record'
  // Asks RSZ's service for one company; stores nothing (BC34, ADR 0081).
  | 'withholdingChecks.consult'
  | 'withholdingCheckRetention.preview'
  | 'withholdingCheckSettings.get'
  | 'withholdingCheckSettings.update'
  // Payments to counterparties recorded by hand (BC3, ADR 0053 amendment).
  | 'counterpartyPayments.list'
  | 'counterpartyPayments.record'
  | 'counterpartyPayments.deleteCompany'
  | 'counterpartyPaymentRetention.preview'
  // Invoices received from suppliers (BC38, ADR 0080).
  | 'supplierInvoices.list'
  | 'supplierInvoices.record'
  | 'supplierInvoices.toPay'
  | 'supplierInvoice.settle'
  | 'supplierInvoiceSettlement.remove'
  | 'supplierPaymentFiles.add'
  | 'supplierPaymentFile.remove'
  | 'supplierInvoice.link'
  | 'supplierInvoice.remove'
  | 'supplierInvoice.order'
  | 'supplierInvoice.match'
  | 'supplierInvoice.unmatch'
  | 'supplierInvoice.decide'
  | 'supplierInvoice.answer.read'
  | 'supplierInvoice.answer'
  | 'supplierInvoice.answer.remove'
  | 'supplierInvoiceAnswers.list'
  // Expense receipts by photo (BC14, ADR 0037).
  | 'expenseReceipts.review'
  | 'expenseReceipts.submit'
  | 'expenseReceipts.mine'
  | 'expenseReceipts.sites'
  | 'expenseReceipts.invoices'
  | 'expenseReceipts.repay'
  | 'expenseReceipts.toRepay'
  | 'expenseReceipt.resubmit'
  | 'expenseReceipt.withdraw'
  | 'expenseReceipt.image'
  | 'expenseReceipt.decide'
  // Purchase requests, orders and deliveries (BC13, ADR 0086).
  | 'purchases.list'
  | 'purchaseRequests.create'
  | 'purchaseRequest.decide'
  | 'purchaseOrders.create'
  | 'purchaseOrders.expected'
  | 'purchaseOrder.change'
  | 'purchaseOrder.deliver'
  | 'purchaseDelivery.withdraw'
  | 'purchaseDelivery.image'
  | 'purchaseDelivery.damage.report'
  | 'purchaseDelivery.damage.remove'
  | 'purchaseDelivery.damageImage'
  | 'damagePhoto.get'
  | 'damagePhoto.put'
  | 'damagePhoto.remove'
  | 'deliveryDamages.list'
  | 'deliveryDamage.update'
  // The ready-to-start check's reads for one day (BC11, ADR 0032 amendment).
  | 'readyCheck.get'
  // The company's agents (ADR 0071), managed by administrators.
  | 'agents.list'
  | 'agents.create'
  | 'agents.key.replace'
  | 'agents.revoke'
  // Agent routes: only these ids start with `agent.`, and only these accept an agent's key.
  | 'agent.mcp'
  | 'agentConnection.get'
  | 'agentConnection.decide'
  | 'oauth.authorize'
  | 'oauth.token'
  | 'agent.self'
  | 'agent.papers'
  | 'agent.proposals.list'
  | 'agent.proposals.create'
  | 'agent.proposal.withdraw'
  // What agents proposed, reviewed by administrators.
  | 'agentProposals.list'
  | 'agentProposals.count'
  | 'agentProposal.record'
  | 'agentProposal.reject';

/** A route served to customers, never to members (ADR 0029). */
export function isCustomerRoute(route: RouteId): boolean {
  return route.startsWith('customer.');
}

/** A route served to the company's agents, never to members or customers (ADR 0071). */
export function isAgentRoute(route: RouteId): boolean {
  return route.startsWith('agent.');
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type RouteMatch =
  | {
      readonly kind: 'api';
      readonly route: RouteId;
      readonly params: Readonly<Record<string, string>>;
    }
  | { readonly kind: 'method-not-allowed'; readonly allow: readonly HttpMethod[] }
  | { readonly kind: 'api-not-found' }
  | { readonly kind: 'not-api' };

interface RouteDefinition {
  /** Path under /api/v1; `:name` segments match an opaque UUID identifier. */
  readonly path: string;
  readonly methods: Readonly<Partial<Record<HttpMethod, RouteId>>>;
}

const ROUTES: readonly RouteDefinition[] = [
  { path: '/health', methods: { GET: 'health' } },
  { path: '/company', methods: { GET: 'company.get', PATCH: 'company.update' } },
  { path: '/agents', methods: { GET: 'agents.list', POST: 'agents.create' } },
  { path: '/agents/:id/key', methods: { POST: 'agents.key.replace' } },
  { path: '/agents/:id/revoke', methods: { POST: 'agents.revoke' } },
  { path: '/agent/mcp', methods: { POST: 'agent.mcp' } },
  {
    path: '/agent-connections/pending',
    methods: { GET: 'agentConnection.get', POST: 'agentConnection.decide' },
  },
  { path: '/oauth/authorize', methods: { GET: 'oauth.authorize' } },
  { path: '/oauth/token', methods: { POST: 'oauth.token' } },
  { path: '/agent/self', methods: { GET: 'agent.self' } },
  { path: '/agent/papers', methods: { GET: 'agent.papers' } },
  {
    path: '/agent/proposals',
    methods: { GET: 'agent.proposals.list', POST: 'agent.proposals.create' },
  },
  { path: '/agent/proposals/:id/withdraw', methods: { POST: 'agent.proposal.withdraw' } },
  { path: '/agent-proposals', methods: { GET: 'agentProposals.list' } },
  { path: '/agent-proposals/count', methods: { GET: 'agentProposals.count' } },
  { path: '/agent-proposals/:id/record', methods: { POST: 'agentProposal.record' } },
  { path: '/agent-proposals/:id/reject', methods: { POST: 'agentProposal.reject' } },
  { path: '/session', methods: { GET: 'session.get', DELETE: 'session.delete' } },
  { path: '/auth/methods', methods: { GET: 'auth.methods' } },
  { path: '/auth/login', methods: { POST: 'auth.login' } },
  { path: '/auth/callback', methods: { GET: 'auth.callback' } },
  { path: '/dev/members', methods: { GET: 'dev.members' } },
  { path: '/dev/sign-in', methods: { POST: 'dev.signIn' } },
  { path: '/dev/reviewer', methods: { POST: 'dev.reviewer' } },
  { path: '/dev/customer-sign-in', methods: { POST: 'dev.customerSignIn' } },
  { path: '/customers', methods: { GET: 'customers.list', POST: 'customers.create' } },
  { path: '/customers/:id', methods: { PATCH: 'customers.update' } },
  { path: '/customers/:id/deactivate', methods: { POST: 'customers.deactivate' } },
  { path: '/customers/:id/export', methods: { GET: 'customers.export' } },
  { path: '/customers/:id/erase', methods: { POST: 'customers.erase' } },
  { path: '/customers/:id/invitations', methods: { POST: 'customers.invitations.create' } },
  { path: '/customers/:id/projects', methods: { POST: 'customers.projects.create' } },
  { path: '/customer-invitations/preview', methods: { POST: 'customerInvitations.preview' } },
  { path: '/customer-invitations/:id', methods: { DELETE: 'customerInvitation.revoke' } },
  { path: '/customer-project-access/:id', methods: { PATCH: 'customerProjectAccess.update' } },
  {
    path: '/customer/session',
    methods: { GET: 'customer.session.get', DELETE: 'customer.session.delete' },
  },
  { path: '/customer/projects', methods: { GET: 'customer.projects.list' } },
  { path: '/customer/projects/:id/visits', methods: { GET: 'customer.project.visits' } },
  { path: '/customer/projects/:id/photos', methods: { GET: 'customer.project.photos' } },
  {
    path: '/customer/projects/:id/photos/:photoId',
    methods: { GET: 'customer.project.photo' },
  },
  { path: '/customer/visits/:id/flags', methods: { POST: 'customer.visit.flag' } },
  { path: '/customer/projects/:id/extras', methods: { GET: 'customer.project.extras' } },
  {
    path: '/customer/projects/:id/defects',
    methods: { GET: 'customer.project.defects', POST: 'customer.project.defects.add' },
  },
  {
    path: '/customer/projects/:id/defects/:reportId/photos/:photoId',
    methods: { PUT: 'customer.project.defects.photo' },
  },
  { path: '/customer/extras/:id/answer', methods: { POST: 'customer.extra.answer' } },
  { path: '/customer/projects/:id/handover', methods: { GET: 'customer.project.handover' } },
  {
    path: '/customer/projects/:id/documents/:documentId',
    methods: { GET: 'customer.project.document' },
  },
  { path: '/customer/handovers/:id/received', methods: { POST: 'customer.handover.receive' } },
  { path: '/demo/ci-sign-in', methods: { POST: 'demo.ciSignIn' } },
  { path: '/demo/personas', methods: { GET: 'demo.personas' } },
  { path: '/demo/persona', methods: { POST: 'demo.persona' } },
  { path: '/members', methods: { GET: 'members.list' } },
  { path: '/members/:id/role', methods: { PUT: 'member.role' } },
  { path: '/members/:id/deactivate', methods: { POST: 'member.deactivate' } },
  { path: '/members/:id/reactivate', methods: { POST: 'member.reactivate' } },
  { path: '/invitations', methods: { GET: 'invitations.list', POST: 'invitations.create' } },
  { path: '/invitations/preview', methods: { POST: 'invitations.preview' } },
  { path: '/invitations/:id', methods: { DELETE: 'invitation.revoke' } },
  { path: '/employers', methods: { GET: 'employers.list', POST: 'employers.create' } },
  { path: '/employers/:id', methods: { PATCH: 'employer.update' } },
  { path: '/workers', methods: { GET: 'workers.list', POST: 'workers.create' } },
  { path: '/workers/:id', methods: { PATCH: 'worker.update' } },
  { path: '/workers/:id/open-work', methods: { GET: 'worker.openWork.get' } },
  { path: '/workers/:id/engagements', methods: { POST: 'worker.engagements.create' } },
  { path: '/engagements/:id/end', methods: { POST: 'engagement.end' } },
  { path: '/engagements/:id/posting', methods: { PUT: 'engagement.posting.set' } },
  { path: '/engagements/:id/limosa-seen', methods: { PUT: 'engagement.limosaSeen.set' } },
  { path: '/engagements/:id/part-time', methods: { PUT: 'engagement.partTime.set' } },
  // Manual or not, per engagement (BC29, ADR 0050 amendment of 16 December 2026).
  {
    path: '/engagements/:id/worker-category',
    methods: { PUT: 'engagement.workerCategory.set' },
  },
  { path: '/worker-categories', methods: { GET: 'workerCategories.list' } },
  // Economic unemployment on the plan, per worker (BC42 Part B, ADR 0064).
  { path: '/economic-unemployment', methods: { GET: 'economicUnemployment.get' } },
  {
    path: '/economic-unemployment/days',
    methods: { POST: 'economicUnemployment.days.create' },
  },
  {
    path: '/economic-unemployment/crew-days',
    methods: { POST: 'economicUnemployment.crewDays.create' },
  },
  {
    path: '/economic-unemployment/days/:id',
    methods: { DELETE: 'economicUnemployment.day.delete' },
  },
  {
    path: '/economic-unemployment/notices',
    methods: { POST: 'economicUnemployment.notices.create' },
  },
  {
    path: '/economic-unemployment/notices/:id',
    methods: {
      PUT: 'economicUnemployment.notice.update',
      DELETE: 'economicUnemployment.notice.delete',
    },
  },
  { path: '/dossier', methods: { GET: 'dossier.get' } },
  { path: '/dossier-documents', methods: { POST: 'dossierDocuments.create' } },
  {
    path: '/dossier-documents/:id',
    methods: { PATCH: 'dossierDocument.update', DELETE: 'dossierDocument.remove' },
  },
  {
    path: '/worksites/:id/regional-rules',
    methods: { GET: 'worksite.regionalRules.get' },
  },
  { path: '/worksites/:id/dossier', methods: { GET: 'worksite.dossier.get' } },
  { path: '/agency-invoices', methods: { GET: 'agencyInvoices.get' } },
  { path: '/agency-invoice-lines', methods: { POST: 'agencyInvoiceLines.create' } },
  { path: '/agency-invoice-lines/:id', methods: { PATCH: 'agencyInvoiceLine.update' } },
  { path: '/agency-invoice-lines/:id/decision', methods: { PUT: 'agencyInvoiceLine.decide' } },
  // Invoices and credit notes to customers (B3, ADR 0068), for administrators only.
  { path: '/invoices', methods: { GET: 'invoices.list', POST: 'invoices.create' } },
  { path: '/invoices/register', methods: { GET: 'invoices.register' } },
  { path: '/invoices/:id', methods: { GET: 'invoice.get', PATCH: 'invoice.update' } },
  { path: '/invoices/:id/discard', methods: { POST: 'invoice.discard' } },
  { path: '/invoices/:id/issue', methods: { POST: 'invoice.issue' } },
  // Renovation premium sheet and the statements issued from it (BC17, ADR 0088).
  {
    path: '/invoices/:id/premium-sheet',
    methods: { GET: 'invoice.premiumSheet.get', PUT: 'invoice.premiumSheet.save' },
  },
  {
    path: '/invoices/:id/premium-statements',
    methods: { POST: 'invoice.premiumStatements.issue' },
  },
  { path: '/invoices/:id/lines', methods: { POST: 'invoice.lines.add' } },
  { path: '/invoices/:id/vat', methods: { PUT: 'invoice.vat.confirm' } },
  { path: '/invoices/:id/lines/:lineId/remove', methods: { POST: 'invoice.line.remove' } },
  { path: '/projects/:id/open-ends', methods: { GET: 'project.openEnds.get' } },
  { path: '/worksites/:id/open-ends', methods: { GET: 'worksite.openEnds.get' } },
  { path: '/projects/:id/billable', methods: { GET: 'project.billable' } },
  { path: '/invoice-settings', methods: { PUT: 'invoiceSettings.save' } },
  // What customers paid and the reminders sent, a company choice (BC66, ADR 0133).
  { path: '/customer-payments', methods: { GET: 'customerPayments.list' } },
  // Official rates of interest that this version does not know yet (ADR 0177).
  { path: '/interest-rates', methods: { GET: 'interestRates.list', PUT: 'interestRates.save' } },
  {
    path: '/invoices/:id/payment-entries',
    methods: { POST: 'customerPayments.addEntry' },
  },
  { path: '/invoices/:id/collection', methods: { PUT: 'customerPayments.saveCollection' } },
  {
    path: '/invoices/:id/sends',
    methods: { GET: 'invoiceSends.list', POST: 'invoiceSends.send' },
  },
  { path: '/invoice-sends/:id/follow-up', methods: { POST: 'invoiceSends.followUp' } },
  { path: '/invoice-sends/:id/settle', methods: { POST: 'invoiceSends.settle' } },
  // The company's Peppol provider (BC38, ADR 0205).
  {
    path: '/e-invoice-connection',
    methods: {
      GET: 'eInvoiceConnection.get',
      PUT: 'eInvoiceConnection.save',
      DELETE: 'eInvoiceConnection.remove',
    },
  },
  { path: '/e-invoice-connection/check', methods: { POST: 'eInvoiceConnection.check' } },
  { path: '/e-invoice-inbox', methods: { GET: 'eInvoiceInbox.list' } },
  { path: '/e-invoice-inbox/document', methods: { GET: 'eInvoiceInbox.read' } },
  { path: '/e-invoice-inbox/set-aside', methods: { POST: 'eInvoiceInbox.setAside' } },
  { path: '/invoice-sends/:id/file', methods: { GET: 'invoiceSends.file' } },
  // Letters e-mailed from Flie, a company choice (ADR 0190).
  { path: '/letter-mails', methods: { GET: 'letterMails.list', POST: 'letterMails.send' } },
  { path: '/letter-mails/:id', methods: { DELETE: 'letterMails.remove' } },
  { path: '/letter-mails/:id/retry', methods: { POST: 'letterMails.retry' } },
  { path: '/invoice-payment-entries/:id', methods: { DELETE: 'customerPaymentEntry.remove' } },
  // Letters that a creditor claims what the company owes, a company choice (BC82, ADR 0158).
  // Recycled material on site: its paper, and a temporary layer to take away (BC104, ADR 0229).
  { path: '/recycled-loads', methods: { GET: 'recycledLoads.list' } },
  {
    path: '/recycled-loads/:id',
    methods: { PUT: 'recycledLoad.save', DELETE: 'recycledLoad.remove' },
  },
  // The declaration, agreement or certificate itself.
  { path: '/recycled-load-files', methods: { GET: 'recycledFiles.list' } },
  {
    path: '/recycled-loads/:id/files/:fileId',
    methods: { GET: 'recycledFile.get', PUT: 'recycledFile.put', DELETE: 'recycledFile.remove' },
  },
  // Where a faulty product is, and whom the company told (BC106, ADR 0228).
  { path: '/product-search', methods: { GET: 'productSearch' } },
  { path: '/recall-notices', methods: { GET: 'recallNotices.list', POST: 'recallNotices.add' } },
  {
    path: '/recall-notices/:id',
    methods: { PUT: 'recallNotice.update', DELETE: 'recallNotice.remove' },
  },
  { path: '/payment-holds', methods: { GET: 'paymentHolds.list', POST: 'paymentHolds.add' } },
  { path: '/payment-holds/companies', methods: { GET: 'paymentHolds.companies' } },
  {
    path: '/payment-holds/:id',
    methods: { PUT: 'paymentHold.update', DELETE: 'paymentHold.remove' },
  },
  // Visits by an inspectorate, a company choice (BC92, ADR 0159).
  {
    path: '/inspection-visits',
    methods: { GET: 'inspectionVisits.list', POST: 'inspectionVisits.add' },
  },
  {
    path: '/inspection-visits/:id',
    methods: { PUT: 'inspectionVisit.update', DELETE: 'inspectionVisit.remove' },
  },
  { path: '/inspection-visits/:id/shifts', methods: { GET: 'inspectionVisit.shifts' } },
  {
    path: '/inspection-visits/:id/repairs/:lineId/finish',
    methods: { POST: 'inspectionVisitRepair.finish' },
  },
  {
    path: '/inspection-visits/:id/photos/:photoId',
    methods: {
      GET: 'inspectionVisitPhoto.get',
      PUT: 'inspectionVisitPhoto.put',
      DELETE: 'inspectionVisitPhoto.remove',
    },
  },
  { path: '/worksites/:id/inspection-repairs', methods: { GET: 'worksite.inspectionRepairs' } },
  // What the customer accepted, without prices (ADR 0067 amendment): the office and the site's supervisors.
  { path: '/worksites/:id/quoted-work', methods: { GET: 'worksite.quotedWork' } },
  // Files for a claim in a bankruptcy, a company choice (BC77, ADR 0136).
  {
    path: '/bankruptcy-files',
    methods: { GET: 'bankruptcyFiles.list', POST: 'bankruptcyFiles.add' },
  },
  { path: '/bankruptcy-files/parties', methods: { GET: 'bankruptcyFiles.parties' } },
  {
    path: '/bankruptcy-files/:id',
    methods: { PUT: 'bankruptcyFile.update', DELETE: 'bankruptcyFile.remove' },
  },
  // Counts for the Overview about invoices, quotations and claims (ADRs 0133 to 0136).
  { path: '/office-reminders', methods: { GET: 'officeReminders.read' } },
  { path: '/site-reminders', methods: { GET: 'siteReminders.read' } },
  { path: '/safety', methods: { GET: 'safety.get' } },
  { path: '/safety-qualifications', methods: { POST: 'safetyQualifications.create' } },
  { path: '/safety-qualifications/:id', methods: { PATCH: 'safetyQualification.update' } },
  { path: '/worksites/:id/safety', methods: { GET: 'worksite.safety.get' } },
  {
    path: '/worksites/:id/safety-requirements',
    methods: { PUT: 'worksite.safetyRequirements.set' },
  },
  { path: '/worksites/:id/temporary-mobile', methods: { PUT: 'worksite.temporaryMobile.set' } },
  {
    path: '/worksites/:id/coordination',
    methods: { GET: 'worksite.coordination.get', PUT: 'worksite.coordination.set' },
  },
  {
    path: '/worksites/:id/safety-records',
    methods: { GET: 'worksite.safetyRecords.list', POST: 'worksite.safetyRecords.add' },
  },
  {
    path: '/worksites/:id/inspection-dossiers',
    methods: {
      GET: 'worksite.inspectionDossiers.list',
      POST: 'worksite.inspectionDossier.make',
    },
  },
  { path: '/site-safety-records/:id', methods: { DELETE: 'siteSafetyRecord.remove' } },
  // The register of equipment inspections, a company choice (BC37, ADR 0111).
  {
    path: '/equipment-inspections',
    methods: { GET: 'equipmentInspections.list', POST: 'equipmentInspections.add' },
  },
  { path: '/equipment-inspections/:id', methods: { DELETE: 'equipmentInspection.remove' } },
  { path: '/equipment-inspection-files', methods: { GET: 'equipmentInspectionFiles.list' } },
  {
    path: '/equipment-inspections/:id/files/:fileId',
    methods: {
      GET: 'equipmentInspectionFile.get',
      PUT: 'equipmentInspectionFile.put',
      DELETE: 'equipmentInspectionFile.remove',
    },
  },
  // Acceptance and guarantee dates (BC65), complaints after handover (BC64), money held back
  // (BC68), maintenance contracts (BC76), and what the overview shows of them.
  {
    path: '/projects/:id/acceptance',
    methods: {
      GET: 'project.acceptance.get',
      PUT: 'project.acceptance.save',
      DELETE: 'project.acceptance.remove',
    },
  },
  // Who owes the Flemish energy declaration when the company builds to sell (BC101).
  {
    path: '/projects/:id/energy-declaration',
    methods: {
      GET: 'project.energyDeclaration.get',
      PUT: 'project.energyDeclaration.save',
      DELETE: 'project.energyDeclaration.remove',
    },
  },
  // The premium for an asbestos roof replaced under solar panels (BC111).
  {
    path: '/projects/:id/roof-premium',
    methods: {
      GET: 'project.roofPremium.get',
      PUT: 'project.roofPremium.save',
      DELETE: 'project.roofPremium.remove',
    },
  },
  // The records of the whole works or one phase, also signed on the screen (ADR 0194).
  {
    path: '/projects/:id/acceptance-records',
    methods: { GET: 'project.acceptanceRecords.list', POST: 'project.acceptanceRecords.add' },
  },
  { path: '/acceptance-records/:id', methods: { DELETE: 'acceptanceRecord.remove' } },
  // A job that stops before it is done (BC93, ADR 0147).
  {
    path: '/projects/:id/stop',
    methods: {
      GET: 'project.stop.get',
      PUT: 'project.stop.save',
      DELETE: 'project.stop.remove',
    },
  },
  { path: '/projects/:id/stop-hours', methods: { GET: 'project.stopHours.get' } },
  // The estimate against what was recorded (BC10, ADR 0191): administrators only.
  { path: '/projects/:id/costs', methods: { GET: 'project.costs.get' } },
  { path: '/uninvoiced-work', methods: { GET: 'uninvoicedWork.list' } },
  {
    path: '/uninvoiced-work/:id',
    methods: { PUT: 'uninvoicedWork.dismiss', DELETE: 'uninvoicedWork.restore' },
  },
  { path: '/project-costs', methods: { GET: 'project.costs.list' } },
  // A subcontractor or supplier who does not deliver (BC86, ADR 0146).
  { path: '/shortcomings', methods: { GET: 'shortcomings.list', POST: 'shortcomings.add' } },
  {
    path: '/shortcomings/:id',
    methods: { PUT: 'shortcoming.update', DELETE: 'shortcoming.remove' },
  },
  { path: '/worksites/:id/shortcoming-parties', methods: { GET: 'shortcomingParties.list' } },
  { path: '/after-sales', methods: { GET: 'afterSales.list', POST: 'afterSales.add' } },
  {
    path: '/after-sales/:id',
    methods: { PUT: 'afterSalesFile.update', DELETE: 'afterSalesFile.remove' },
  },
  {
    path: '/after-sales/:id/photos/:photoId',
    methods: {
      GET: 'afterSalesPhoto.get',
      PUT: 'afterSalesPhoto.put',
      DELETE: 'afterSalesPhoto.remove',
    },
  },
  { path: '/after-sales-repairs/:id', methods: { DELETE: 'afterSalesRepair.remove' } },
  // A product the company supplied, inside a complaint file (BC95, ADR 0220).
  {
    path: '/after-sales/:id/product',
    methods: {
      GET: 'suppliedProduct.get',
      PUT: 'suppliedProduct.save',
      DELETE: 'suppliedProduct.remove',
    },
  },
  // The technician's side of a complaint or an appliance in service (ADR 0176).
  { path: '/work-orders/:id/job', methods: { GET: 'workOrder.job.get' } },
  { path: '/work-orders/:id/job/visits', methods: { POST: 'workOrder.job.visits.add' } },
  { path: '/work-orders/:id/job/repairs', methods: { POST: 'workOrder.job.repairs.add' } },
  {
    path: '/work-orders/:id/job/photos/:photoId',
    methods: { GET: 'workOrder.job.photo.get', PUT: 'workOrder.job.photo.put' },
  },
  { path: '/held-amounts', methods: { GET: 'heldAmounts.list', POST: 'heldAmounts.add' } },
  {
    path: '/held-amounts/:id',
    methods: { PUT: 'heldAmount.update', DELETE: 'heldAmount.remove' },
  },
  { path: '/held-amounts/:id/releases', methods: { POST: 'heldAmount.releases.add' } },
  {
    path: '/held-releases/:id',
    methods: { PUT: 'heldRelease.update', DELETE: 'heldRelease.remove' },
  },
  {
    path: '/maintenance-contracts',
    methods: { GET: 'maintenanceContracts.list', POST: 'maintenanceContracts.add' },
  },
  {
    path: '/maintenance-contracts/:id',
    methods: { PUT: 'maintenanceContract.update', DELETE: 'maintenanceContract.remove' },
  },
  {
    path: '/maintenance-contracts/:id/visits',
    methods: { POST: 'maintenanceContract.visits.add' },
  },
  { path: '/handover-reminders', methods: { GET: 'handoverReminders.get' } },
  // The office's plain registers (BC67, BC72, BC73 and BC78, ADRs 0137 to 0140).
  { path: '/office-due', methods: { GET: 'officeDue.get' } },
  { path: '/company-papers', methods: { GET: 'companyPapers.list', POST: 'companyPapers.add' } },
  {
    path: '/company-papers/:id',
    methods: { PUT: 'companyPaper.update', DELETE: 'companyPaper.remove' },
  },
  { path: '/company-paper-files', methods: { GET: 'companyPaperFiles.list' } },
  {
    path: '/company-papers/:id/files/:fileId',
    methods: {
      GET: 'companyPaperFile.get',
      PUT: 'companyPaperFile.put',
      DELETE: 'companyPaperFile.remove',
    },
  },
  { path: '/company-paper-copies', methods: { GET: 'paperCopies.list', POST: 'paperCopies.add' } },
  {
    path: '/company-paper-copies/:id',
    methods: { PUT: 'paperCopy.update', DELETE: 'paperCopy.remove' },
  },
  { path: '/office-tasks', methods: { GET: 'officeTasks.list', POST: 'officeTasks.add' } },
  { path: '/office-tasks/:id', methods: { PUT: 'officeTask.update', DELETE: 'officeTask.remove' } },
  {
    path: '/office-line-days',
    methods: { GET: 'officeLineDays.list', POST: 'officeLineDays.add' },
  },
  {
    path: '/office-line-days/:id',
    methods: { PUT: 'officeLineDay.update', DELETE: 'officeLineDay.remove' },
  },
  { path: '/office-ticks', methods: { GET: 'officeTicks.list', POST: 'officeTicks.add' } },
  { path: '/office-ticks/:id', methods: { PUT: 'officeTick.update', DELETE: 'officeTick.remove' } },
  { path: '/tools', methods: { GET: 'tools.list', POST: 'tools.add' } },
  { path: '/tools/:id', methods: { PUT: 'tool.update', DELETE: 'tool.remove' } },
  { path: '/tools/:id/places', methods: { GET: 'tool.places' } },
  { path: '/worksites/:id/tools', methods: { GET: 'worksite.tools' } },
  {
    path: '/worksites/:id/equipment-inspections',
    methods: { GET: 'worksite.equipmentInspections' },
  },
  { path: '/worksites/:id/energy-evidence', methods: { GET: 'worksite.energyEvidence' } },
  { path: '/worker-items', methods: { GET: 'workerItems.list', POST: 'workerItems.add' } },
  { path: '/worker-items/:id', methods: { PUT: 'workerItem.update', DELETE: 'workerItem.remove' } },
  { path: '/damage-files', methods: { GET: 'damageFiles.list', POST: 'damageFiles.add' } },
  { path: '/damage-files/:id', methods: { PUT: 'damageFile.update', DELETE: 'damageFile.remove' } },
  {
    path: '/equipment-abroad',
    methods: { GET: 'equipmentAbroad.list', POST: 'equipmentAbroad.add' },
  },
  {
    path: '/equipment-abroad/:id',
    methods: { PUT: 'equipmentAbroad.update', DELETE: 'equipmentAbroad.remove' },
  },
  { path: '/vehicle-tachographs', methods: { GET: 'tachographs.list' } },
  { path: '/vehicles/:id/tachograph', methods: { PUT: 'vehicle.tachograph.save' } },
  { path: '/vehicle-costs', methods: { GET: 'vehicleCosts.list', POST: 'vehicleCosts.add' } },
  {
    path: '/vehicle-costs/:id',
    methods: { PUT: 'vehicleCost.update', DELETE: 'vehicleCost.remove' },
  },
  { path: '/own-premises', methods: { GET: 'ownPremises.list', POST: 'ownPremises.add' } },
  { path: '/own-premises/:id', methods: { PUT: 'ownPremise.update', DELETE: 'ownPremise.remove' } },
  { path: '/premise-checks', methods: { GET: 'premiseChecks.list', POST: 'premiseChecks.add' } },
  {
    path: '/premise-checks/:id',
    methods: { PUT: 'premiseCheck.update', DELETE: 'premiseCheck.remove' },
  },
  { path: '/pay-lines', methods: { GET: 'payLines.list', POST: 'payLines.add' } },
  { path: '/pay-lines/:id', methods: { PUT: 'payLine.update', DELETE: 'payLine.remove' } },
  { path: '/pay-days', methods: { GET: 'payDays.list', POST: 'payDays.add' } },
  { path: '/pay-days/:id', methods: { PUT: 'payDay.update', DELETE: 'payDay.remove' } },
  { path: '/headcount-ticks', methods: { GET: 'headcountTicks.list', POST: 'headcountTicks.add' } },
  {
    path: '/headcount-ticks/:id',
    methods: { PUT: 'headcountTick.update', DELETE: 'headcountTick.remove' },
  },
  { path: '/fire-parts', methods: { GET: 'fireParts.list', POST: 'fireParts.add' } },
  { path: '/fire-part-files', methods: { GET: 'firePartFiles.list' } },
  {
    path: '/fire-parts/:id/files/:fileId',
    methods: { GET: 'firePartFile.get', PUT: 'firePartFile.put', DELETE: 'firePartFile.remove' },
  },
  { path: '/fire-parts/:id', methods: { PUT: 'firePart.update', DELETE: 'firePart.remove' } },
  { path: '/fire-drills', methods: { GET: 'fireDrills.list', POST: 'fireDrills.add' } },
  { path: '/fire-drills/:id', methods: { PUT: 'fireDrill.update', DELETE: 'fireDrill.remove' } },
  { path: '/headcount', methods: { GET: 'headcount.get' } },
  { path: '/term-requests', methods: { GET: 'termRequests.list', POST: 'termRequests.add' } },
  {
    path: '/term-requests/:id',
    methods: { PUT: 'termRequest.update', DELETE: 'termRequest.remove' },
  },
  {
    path: '/project-references',
    methods: { GET: 'projectReferences.list', POST: 'projectReferences.add' },
  },
  { path: '/project-references/finished', methods: { GET: 'projectReferences.finished' } },
  {
    path: '/project-references/:id',
    methods: { PUT: 'projectReference.update', DELETE: 'projectReference.remove' },
  },
  {
    path: '/projects/:id/reference-answer',
    methods: { PUT: 'project.referenceAnswer.save' },
  },
  {
    path: '/prevention-service-years',
    methods: { GET: 'preventionServiceYears.list', POST: 'preventionServiceYears.add' },
  },
  {
    path: '/prevention-service-years/:id',
    methods: { PUT: 'preventionServiceYear.update', DELETE: 'preventionServiceYear.remove' },
  },
  {
    path: '/prevention-notices',
    methods: { GET: 'preventionNotices.list', POST: 'preventionNotices.add' },
  },
  {
    path: '/prevention-notices/:id',
    methods: { PUT: 'preventionNotice.update', DELETE: 'preventionNotice.remove' },
  },
  {
    path: '/work-rules-items',
    methods: { GET: 'workRulesItems.list', POST: 'workRulesItems.add' },
  },
  {
    path: '/work-rules-items/:id',
    methods: { PUT: 'workRulesItem.update', DELETE: 'workRulesItem.remove' },
  },
  {
    path: '/work-rules-changes',
    methods: { GET: 'workRulesChanges.list', POST: 'workRulesChanges.add' },
  },
  {
    path: '/work-rules-changes/:id',
    methods: { PUT: 'workRulesChange.update', DELETE: 'workRulesChange.remove' },
  },
  {
    path: '/work-rules-copies',
    methods: { GET: 'workRulesCopies.list', POST: 'workRulesCopies.add' },
  },
  {
    path: '/work-rules-copies/:id',
    methods: { PUT: 'workRulesCopy.update', DELETE: 'workRulesCopy.remove' },
  },
  {
    path: '/vehicle-cards',
    methods: { GET: 'vehicleCards.list', POST: 'vehicleCards.add' },
  },
  {
    path: '/vehicle-cards/:id',
    methods: { PUT: 'vehicleCard.update', DELETE: 'vehicleCard.remove' },
  },
  {
    path: '/heat-pump-models',
    methods: { GET: 'heatPumpModels.list', POST: 'heatPumpModels.add' },
  },
  {
    path: '/heat-pump-models/:id',
    methods: { PUT: 'heatPumpModel.update', DELETE: 'heatPumpModel.remove' },
  },
  { path: '/dust-kinds', methods: { GET: 'dustKinds.list', POST: 'dustKinds.add' } },
  { path: '/dust-kinds/:id', methods: { PUT: 'dustKind.update', DELETE: 'dustKind.remove' } },
  { path: '/vehicle-loads', methods: { GET: 'vehicleLoads.list', POST: 'vehicleLoads.add' } },
  {
    path: '/vehicle-loads/:id',
    methods: { PUT: 'vehicleLoad.update', DELETE: 'vehicleLoad.remove' },
  },
  { path: '/damage-files/:id/photos', methods: { GET: 'damageFile.photos' } },
  {
    path: '/damage-files/:id/photos/:photoId',
    methods: {
      GET: 'damageFile.photo.get',
      PUT: 'damageFile.photo.put',
      DELETE: 'damageFile.photo.remove',
    },
  },
  {
    path: '/maintained-appliances',
    methods: { GET: 'maintainedAppliances.list', POST: 'maintainedAppliances.add' },
  },
  {
    path: '/maintained-appliances/:id',
    methods: { PUT: 'maintainedAppliance.update', DELETE: 'maintainedAppliance.remove' },
  },
  {
    path: '/maintained-appliances/:id/visits',
    methods: { POST: 'maintainedAppliance.visits.add' },
  },
  {
    path: '/maintained-appliances/:id/work-orders/:orderId',
    methods: { PUT: 'maintainedAppliance.order.link' },
  },
  { path: '/appliance-visits/:id', methods: { DELETE: 'applianceVisit.remove' } },
  { path: '/appliance-visits/:id/report', methods: { PUT: 'applianceVisit.report' } },
  { path: '/appliance-visit-files', methods: { GET: 'applianceVisitFiles.list' } },
  {
    path: '/appliance-visits/:id/files/:fileId',
    methods: {
      GET: 'applianceVisitFile.get',
      PUT: 'applianceVisitFile.put',
      DELETE: 'applianceVisitFile.remove',
    },
  },
  {
    path: '/projects/:id/energy-evidence',
    methods: {
      GET: 'project.energyEvidence.read',
      PUT: 'project.energyEvidence.save',
      DELETE: 'project.energyEvidence.remove',
    },
  },
  {
    path: '/hazardous-products',
    methods: { GET: 'hazardousProducts.list', POST: 'hazardousProducts.add' },
  },
  {
    path: '/hazardous-products/:id',
    methods: { PUT: 'hazardousProduct.update', DELETE: 'hazardousProduct.remove' },
  },
  {
    path: '/hazardous-products/:id/sheet',
    methods: { GET: 'hazardousProduct.sheet.get', PUT: 'hazardousProduct.sheet.put' },
  },
  { path: '/worksites/:id/products', methods: { GET: 'worksite.products.list' } },
  {
    path: '/worksites/:id/products/:productId',
    methods: { PUT: 'worksite.product.link', DELETE: 'worksite.product.unlink' },
  },
  { path: '/me/product-sheets', methods: { GET: 'me.productSheets.list' } },
  {
    path: '/worksites/:id/waste-removals',
    methods: { GET: 'worksite.wasteRemovals.list', POST: 'worksite.wasteRemovals.add' },
  },
  {
    path: '/worksites/:id/waste-invoices/:invoiceId',
    methods: { PUT: 'worksite.wasteInvoice.link', DELETE: 'worksite.wasteInvoice.unlink' },
  },
  {
    path: '/waste-removals/:id',
    methods: { PUT: 'wasteRemoval.update', DELETE: 'wasteRemoval.remove' },
  },
  {
    path: '/waste-removals/:id/photo',
    methods: { GET: 'wasteRemoval.photo.get', PUT: 'wasteRemoval.photo.put' },
  },
  // The street and the neighbours before and after the work, a company choice (BC54, ADR 0127).
  // What stands on a site for the crew (BC80, ADR 0149).
  {
    path: '/worksites/:id/facilities',
    methods: {
      GET: 'worksite.facilities.get',
      PUT: 'worksite.facilities.save',
      DELETE: 'worksite.facilities.remove',
    },
  },
  // The logs of a site: pollution (BC84), signs (BC87) and pumping (BC88), ADRs 0150 to 0152.
  { path: '/worksites/:id/pollution', methods: { GET: 'worksite.pollution.get' } },
  { path: '/worksites/:id/pollution-events', methods: { POST: 'worksite.pollution.add' } },
  {
    path: '/pollution-events/:id',
    methods: { PUT: 'pollutionEvent.update', DELETE: 'pollutionEvent.remove' },
  },
  { path: '/pollution-events/:id/notices', methods: { POST: 'pollutionEvent.addNotice' } },
  { path: '/pollution-notices/:id', methods: { DELETE: 'pollutionNotice.remove' } },
  {
    path: '/pollution-events/:id/photos/:photoId',
    methods: {
      GET: 'pollutionPhoto.get',
      PUT: 'pollutionPhoto.put',
      DELETE: 'pollutionPhoto.remove',
    },
  },
  {
    path: '/worksites/:id/signs',
    methods: { GET: 'worksite.signs.get', DELETE: 'worksite.signs.remove' },
  },
  { path: '/worksites/:id/sign-contacts', methods: { POST: 'worksite.signs.addContact' } },
  { path: '/worksites/:id/sign-rounds', methods: { POST: 'worksite.signs.addRound' } },
  { path: '/worksites/:id/sign-calls', methods: { POST: 'worksite.signs.addCall' } },
  { path: '/sign-contacts/:id', methods: { PUT: 'signContact.update' } },
  { path: '/sign-rounds/:id', methods: { PUT: 'signRound.update' } },
  { path: '/missing-sign-rounds', methods: { GET: 'signRounds.missing' } },
  { path: '/sign-calls/:id', methods: { PUT: 'signCall.update' } },
  {
    path: '/work-orders/:id/risks',
    methods: { GET: 'workOrder.risks.get', PUT: 'workOrder.risks.put' },
  },
  {
    path: '/worksites/:id/scaffold-inspections',
    methods: { GET: 'worksite.scaffolds.get', POST: 'worksite.scaffolds.add' },
  },
  {
    path: '/scaffold-inspections/:id',
    methods: { PUT: 'scaffoldInspection.update', DELETE: 'scaffoldInspection.remove' },
  },
  { path: '/sign-records/:id', methods: { DELETE: 'signRecord.remove' } },
  {
    path: '/sign-records/:id/photos/:photoId',
    methods: { GET: 'signPhoto.get', PUT: 'signPhoto.put', DELETE: 'signPhoto.remove' },
  },
  {
    path: '/worksites/:id/street',
    methods: { GET: 'worksite.street.get', DELETE: 'worksite.street.remove' },
  },
  { path: '/worksites/:id/neighbour-letters', methods: { POST: 'worksite.street.addLetter' } },
  { path: '/worksites/:id/parking-signs', methods: { POST: 'worksite.street.addParking' } },
  { path: '/neighbour-letters/:id', methods: { PUT: 'neighbourLetter.update' } },
  { path: '/parking-signs/:id', methods: { PUT: 'parkingSigns.update' } },
  { path: '/street-records/:id', methods: { DELETE: 'streetRecord.remove' } },
  {
    path: '/street-records/:id/photos/:photoId',
    methods: { GET: 'streetPhoto.get', PUT: 'streetPhoto.put', DELETE: 'streetPhoto.remove' },
  },
  { path: '/street-reminders', methods: { GET: 'streetReminders.get' } },
  { path: '/worksites/:id/power', methods: { GET: 'worksite.power.get' } },
  { path: '/worksites/:id/power-cards', methods: { POST: 'worksite.power.add' } },
  { path: '/power-cards/:id', methods: { PUT: 'sitePower.update', DELETE: 'sitePower.remove' } },
  { path: '/worksites/:id/pumping', methods: { GET: 'worksite.pumping.get' } },
  { path: '/worksites/:id/pumping-jobs', methods: { POST: 'worksite.pumping.add' } },
  {
    path: '/pumping-jobs/:id',
    methods: { PUT: 'pumpingJob.update', DELETE: 'pumpingJob.remove' },
  },
  { path: '/pumping-jobs/:id/readings', methods: { POST: 'pumpingJob.addReading' } },
  { path: '/pumping-readings/:id', methods: { DELETE: 'pumpingReading.remove' } },
  { path: '/pumping-years', methods: { GET: 'pumpingYear.get' } },
  { path: '/running-pumps', methods: { GET: 'runningPumps.list' } },
  { path: '/worksites/:id/condition', methods: { GET: 'worksite.condition.get' } },
  {
    path: '/worksites/:id/condition-rounds',
    methods: { POST: 'worksite.condition.addRound' },
  },
  {
    path: '/condition-rounds/:id',
    methods: { PUT: 'conditionRound.update', DELETE: 'conditionRound.remove' },
  },
  { path: '/condition-rounds/:id/places', methods: { POST: 'conditionRound.addPlace' } },
  { path: '/condition-places/:id', methods: { DELETE: 'conditionPlace.remove' } },
  {
    path: '/condition-places/:id/photos/:photoId',
    methods: {
      GET: 'conditionPhoto.get',
      PUT: 'conditionPhoto.put',
      DELETE: 'conditionPhoto.remove',
    },
  },
  { path: '/worksites/:id/access-notices', methods: { POST: 'worksite.accessNotices.add' } },
  {
    path: '/access-notices/:id',
    methods: { PUT: 'accessNotice.update', DELETE: 'accessNotice.remove' },
  },
  // Letters about a vehicle's traffic fines, a company choice (BC60, ADR 0128): alleged offences.
  {
    path: '/sick-pay-claims',
    methods: { GET: 'sickPayClaims.list', POST: 'sickPayClaims.add' },
  },
  { path: '/sick-pay-claims/due', methods: { GET: 'sickPayClaims.due' } },
  {
    path: '/sick-pay-claims/:id',
    methods: { PUT: 'sickPayClaim.update', DELETE: 'sickPayClaim.remove' },
  },
  {
    path: '/leave-allowances',
    methods: { GET: 'leaveYear.get', POST: 'leaveAllowances.add' },
  },
  {
    path: '/leave-allowances/:id',
    methods: { PUT: 'leaveAllowance.update', DELETE: 'leaveAllowance.remove' },
  },
  { path: '/trainings', methods: { GET: 'trainings.list', POST: 'trainings.add' } },
  {
    path: '/trainings/:id',
    methods: { PUT: 'training.update', DELETE: 'training.remove' },
  },
  { path: '/apprentices', methods: { GET: 'apprentices.list', POST: 'apprentices.add' } },
  {
    path: '/apprentices/:id',
    methods: { PUT: 'apprentice.update', DELETE: 'apprentice.remove' },
  },
  // Encrypted records about workers, each a company choice (ADRs 0153 to 0156).
  { path: '/flexi-jobs', methods: { GET: 'flexiJobs.list', POST: 'flexiJobs.add' } },
  { path: '/flexi-jobs/day', methods: { GET: 'flexiJobs.day' } },
  {
    path: '/flexi-jobs/:id',
    methods: { PUT: 'flexiJob.update', DELETE: 'flexiJob.remove' },
  },
  { path: '/flexi-jobs/:id/records', methods: { GET: 'flexiJob.records' } },
  {
    path: '/student-contracts',
    methods: { GET: 'studentContracts.list', POST: 'studentContracts.add' },
  },
  { path: '/student-contracts/plan', methods: { GET: 'studentContracts.plan' } },
  {
    path: '/student-contracts/:id',
    methods: { PUT: 'studentContract.update', DELETE: 'studentContract.remove' },
  },
  { path: '/student-contracts/:id/hours', methods: { GET: 'studentContract.hours' } },
  {
    path: '/dimona-references',
    methods: { GET: 'dimonaReferences.list', POST: 'dimonaReferences.add' },
  },
  {
    path: '/dimona-references/:id',
    methods: { PUT: 'dimonaReference.update', DELETE: 'dimonaReference.remove' },
  },
  {
    path: '/permit-renewals',
    methods: { GET: 'permitRenewals.list', POST: 'permitRenewals.add' },
  },
  {
    path: '/permit-renewals/:id',
    methods: { PUT: 'permitRenewal.update', DELETE: 'permitRenewal.remove' },
  },
  { path: '/nine-points', methods: { GET: 'ninePoints.list', POST: 'ninePoints.add' } },
  {
    path: '/nine-points/:id',
    methods: { PUT: 'ninePoint.update', DELETE: 'ninePoint.remove' },
  },
  {
    path: '/prevention-contacts',
    methods: { GET: 'preventionContacts.list', POST: 'preventionContacts.add' },
  },
  {
    path: '/prevention-contacts/:id',
    methods: { PUT: 'preventionContact.update', DELETE: 'preventionContact.remove' },
  },
  {
    path: '/competent-persons',
    methods: { GET: 'competentPersons.list', POST: 'competentPersons.add' },
  },
  {
    path: '/competent-persons/:id',
    methods: { PUT: 'competentPerson.update', DELETE: 'competentPerson.remove' },
  },
  { path: '/driver-cards', methods: { GET: 'driverCards.list', POST: 'driverCards.add' } },
  {
    path: '/driver-cards/:id',
    methods: { PUT: 'driverCard.update', DELETE: 'driverCard.remove' },
  },
  { path: '/wage-claims', methods: { GET: 'wageClaims.list', POST: 'wageClaims.add' } },
  {
    path: '/wage-claims/:id',
    methods: { PUT: 'wageClaim.update', DELETE: 'wageClaim.remove' },
  },
  { path: '/away-stays', methods: { GET: 'awayStays.list', POST: 'awayStays.add' } },
  {
    path: '/away-stays/:id',
    methods: { PUT: 'awayStay.update', DELETE: 'awayStay.remove' },
  },
  {
    path: '/contract-kinds',
    methods: { GET: 'contractKinds.list', POST: 'contractKinds.add' },
  },
  {
    path: '/contract-kinds/:id',
    methods: { PUT: 'contractKind.update', DELETE: 'contractKind.remove' },
  },
  { path: '/long-service', methods: { GET: 'longService.list', POST: 'longService.add' } },
  {
    path: '/long-service/:id',
    methods: { PUT: 'longServiceOne.update', DELETE: 'longServiceOne.remove' },
  },
  { path: '/long-service/:id/leave', methods: { POST: 'longServiceOne.addLeave' } },
  { path: '/contract-dates/due', methods: { GET: 'contractDates.due' } },
  {
    path: '/fitness-decisions',
    methods: { GET: 'fitnessDecisions.list', POST: 'fitnessDecisions.add' },
  },
  {
    path: '/fitness-decisions/:id',
    methods: { PUT: 'fitnessDecision.update', DELETE: 'fitnessDecision.remove' },
  },
  {
    path: '/working-partners',
    methods: { GET: 'workingPartners.list', POST: 'workingPartners.add' },
  },
  {
    path: '/working-partners/:id',
    methods: { PUT: 'workingPartner.update', DELETE: 'workingPartner.remove' },
  },
  {
    path: '/company-contacts',
    methods: { GET: 'companyContacts.list', POST: 'companyContacts.add' },
  },
  {
    path: '/company-contacts/:id',
    methods: { PUT: 'companyContact.update', DELETE: 'companyContact.remove' },
  },
  {
    path: '/worker-requests',
    methods: { GET: 'workerRequests.list', POST: 'workerRequests.add' },
  },
  { path: '/worker-requests/due', methods: { GET: 'workerRequests.due' } },
  {
    path: '/worker-requests/:id',
    methods: { PUT: 'workerRequest.update', DELETE: 'workerRequest.remove' },
  },
  {
    path: '/weather-notice-numbers',
    methods: { GET: 'noticeNumbers.list', POST: 'noticeNumbers.add' },
  },
  {
    path: '/weather-notice-numbers/:id',
    methods: { PUT: 'noticeNumber.update', DELETE: 'noticeNumber.remove' },
  },
  { path: '/vehicle-letters', methods: { GET: 'vehicleLetters.list', POST: 'vehicleLetters.add' } },
  { path: '/vehicle-letters/due', methods: { GET: 'vehicleLetters.due' } },
  {
    path: '/vehicle-letters/:id',
    methods: { PUT: 'vehicleLetter.update', DELETE: 'vehicleLetter.remove' },
  },
  // The log of accidents and first aid, a company choice (BC37, ADR 0112): health data.
  { path: '/accidents', methods: { GET: 'accidents.list', POST: 'accidents.add' } },
  // What supervisors enter from the site, company choices (BC37, BC73, ADR 0200).
  { path: '/site-reports', methods: { GET: 'siteReports.list' } },
  {
    path: '/worksites/:id/site-reports',
    methods: { GET: 'worksite.report.form', POST: 'worksite.report.add' },
  },
  // Hours with a supplement a supervisor records for the crew, a company choice (BC35, ADR 0118).
  {
    path: '/worksites/:id/supplement-hours',
    methods: { GET: 'worksite.supplements.form', POST: 'worksite.supplements.add' },
  },
  // The crew's daily travel, recorded by a supervisor, a company choice (BC35, ADR 0077).
  {
    path: '/worksites/:id/travel-days',
    methods: { GET: 'worksite.travel.form', POST: 'worksite.travel.add' },
  },
  { path: '/accidents/:id', methods: { PUT: 'accident.update', DELETE: 'accident.remove' } },
  { path: '/workers/:id/safety-profile', methods: { PUT: 'worker.safetyProfile.set' } },
  { path: '/me/safety-qualifications', methods: { GET: 'me.safety' } },
  { path: '/projects', methods: { GET: 'projects.list', POST: 'projects.create' } },
  { path: '/projects/:id', methods: { PATCH: 'project.update' } },
  {
    path: '/projects/:id/chain',
    methods: { GET: 'project.chain.list', POST: 'project.chain.add' },
  },
  { path: '/projects/:id/catena', methods: { POST: 'project.catena.read' } },
  {
    path: '/projects/:id/catena-submissions',
    methods: {
      GET: 'project.catenaSubmissions.list',
      POST: 'project.catenaSubmissions.declare',
    },
  },
  { path: '/catena-submissions/:id/look-up', methods: { POST: 'catenaSubmission.lookUp' } },
  { path: '/catena-codes', methods: { GET: 'catenaCodes.read' } },
  { path: '/chain-parties/:id', methods: { PATCH: 'chainParty.update' } },
  {
    path: '/projects/:id/certificates',
    methods: { GET: 'project.certificates.list', POST: 'project.certificates.add' },
  },
  { path: '/project-certificates/:id', methods: { DELETE: 'projectCertificate.remove' } },
  {
    path: '/projects/:id/public-contract',
    methods: {
      GET: 'project.publicContract.get',
      PUT: 'project.publicContract.save',
      DELETE: 'project.publicContract.remove',
    },
  },
  // The advance on a public contract (BC81, ADR 0157).
  {
    path: '/projects/:id/public-advance',
    methods: {
      GET: 'project.publicAdvance.get',
      PUT: 'project.publicAdvance.save',
      DELETE: 'project.publicAdvance.remove',
    },
  },
  { path: '/public-terms', methods: { GET: 'publicTerms.list' } },
  {
    path: '/projects/:id/term',
    methods: {
      GET: 'project.term.get',
      PUT: 'project.term.save',
      DELETE: 'project.term.remove',
    },
  },
  {
    path: '/projects/:id/public-term',
    methods: {
      GET: 'project.publicTerm.get',
      PUT: 'project.publicTerm.save',
      DELETE: 'project.publicTerm.remove',
    },
  },
  { path: '/worksites/:id/works-declarations', methods: { GET: 'worksite.worksDeclarations.get' } },
  { path: '/worksites/:id/public-contract', methods: { GET: 'worksite.publicContract.get' } },
  {
    path: '/worksites/:id/public-events',
    methods: { GET: 'worksite.publicEvents.get', POST: 'worksite.publicEvents.add' },
  },
  // Contractor recognitions (BC31, ADR 0083).
  { path: '/projects/:id/recognitions', methods: { GET: 'project.recognitions.list' } },
  {
    path: '/company-recognitions',
    methods: { GET: 'companyRecognitions.list', POST: 'companyRecognitions.add' },
  },
  {
    path: '/prevention-documents',
    methods: { GET: 'preventionDocuments.list', POST: 'preventionDocuments.add' },
  },
  { path: '/prevention-documents/:id', methods: { DELETE: 'preventionDocument.remove' } },
  // Collective agreements the company adds (BC30, ADR 0074).
  {
    path: '/company-agreements',
    methods: { GET: 'companyAgreements.list', POST: 'companyAgreements.add' },
  },
  { path: '/company-agreements/:id', methods: { DELETE: 'companyAgreement.remove' } },
  { path: '/company-recognitions/:id', methods: { DELETE: 'companyRecognition.remove' } },
  // What happened on a public contract (BC43, ADR 0097).
  { path: '/projects/:id/public-events', methods: { GET: 'project.publicEvents.list' } },
  {
    path: '/public-events/:id',
    methods: { PUT: 'publicEvent.save', DELETE: 'publicEvent.remove' },
  },
  {
    path: '/public-events/:id/photos/:photoId',
    methods: {
      GET: 'publicEventPhoto.get',
      PUT: 'publicEventPhoto.put',
      DELETE: 'publicEventPhoto.remove',
    },
  },
  {
    path: '/projects/:id/documents',
    methods: { GET: 'project.documents.list', POST: 'project.documents.announce' },
  },
  { path: '/project-documents/:id', methods: { DELETE: 'projectDocument.remove' } },
  { path: '/project-documents/:id/site-access', methods: { PUT: 'projectDocument.access' } },
  { path: '/worksites/:id/documents', methods: { GET: 'worksite.documents.list' } },
  { path: '/worksites/:id/documents/:documentId', methods: { GET: 'worksite.document.get' } },
  { path: '/me/site-documents', methods: { GET: 'me.siteDocuments.list' } },
  {
    path: '/project-documents/:id/file',
    methods: { GET: 'projectDocument.file.get', PUT: 'projectDocument.file.put' },
  },
  { path: '/projects/:id/claim-statements', methods: { GET: 'project.claimStatements.get' } },
  { path: '/public-claims/:id/statement', methods: { PUT: 'publicClaim.statement.save' } },
  {
    path: '/public-claims/:id',
    methods: { PUT: 'publicClaim.save', DELETE: 'publicClaim.remove' },
  },
  {
    path: '/projects/:id/visits',
    methods: { GET: 'project.visits.list', POST: 'project.visits.create' },
  },
  { path: '/visits/:id/actions', methods: { POST: 'visit.act' } },
  {
    path: '/projects/:id/links',
    methods: { GET: 'project.links.list', POST: 'project.links.create' },
  },
  { path: '/project-links/:id/revoke', methods: { POST: 'projectLink.revoke' } },
  { path: '/project-link/view', methods: { POST: 'projectLink.view' } },
  { path: '/project-link/photos/:photoId', methods: { POST: 'projectLink.photo' } },
  { path: '/visit-flags/:id/resolve', methods: { POST: 'visitFlag.resolve' } },
  {
    path: '/worksites/:id/crew-messages',
    methods: { GET: 'worksite.crewMessages.list', POST: 'worksite.crewMessages.create' },
  },
  // The crew a message would reach, with employers, for the art. 31 note (ADR 0047 amendment).
  { path: '/worksites/:id/crew-messages/crew', methods: { GET: 'worksite.crewMessages.crew' } },
  // The site diary (BC7 first slice, ADR 0051): one entry per site and day.
  {
    path: '/worksites/:id/diary',
    methods: { GET: 'worksite.diary.get', PUT: 'worksite.diary.write' },
  },
  { path: '/worksites/:id/diary-period', methods: { GET: 'worksite.diary.period' } },
  // Weather stops (BC6, ADR 0091): recorded on site, listed per month for the office.
  {
    path: '/worksites/:id/weather-stops',
    methods: { GET: 'worksite.weatherStops.list', POST: 'worksite.weatherStops.create' },
  },
  { path: '/weather-stops', methods: { GET: 'weatherStops.list' } },
  { path: '/weather-stops/:id/actions', methods: { POST: 'weatherStop.act' } },
  {
    path: '/worksites/:id/snags',
    methods: { GET: 'worksite.snags.list', POST: 'worksite.snags.create' },
  },
  { path: '/projects/:id/snags', methods: { GET: 'project.snags.list' } },
  { path: '/open-snags', methods: { GET: 'snags.open' } },
  { path: '/snags/:id/actions', methods: { POST: 'snag.act' } },
  {
    path: '/snags/:id/photos/:photoId',
    methods: { GET: 'snag.photo.get', PUT: 'snag.photo.put' },
  },
  // Installed devices and the installer's notices, a company choice (BC56, ADR 0122).
  {
    path: '/work-orders/:id/installed-devices',
    methods: { GET: 'workOrder.devices.list', POST: 'workOrder.devices.add' },
  },
  { path: '/installed-devices/:id', methods: { PUT: 'device.update', DELETE: 'device.remove' } },
  { path: '/installer-notices', methods: { GET: 'installerNotices.list' } },
  { path: '/installer-notices/sent', methods: { POST: 'installerNotices.markSent' } },
  // Fire permission in a customer's business (BC61, ADR 0121).
  {
    path: '/work-orders/:id/fire-permission',
    methods: { GET: 'workOrder.firePermission.get', PUT: 'workOrder.firePermission.put' },
  },
  {
    path: '/work-orders/:id/fire-permission/photos/:photoId',
    methods: {
      GET: 'signedCopyPhoto.get',
      PUT: 'signedCopyPhoto.put',
      DELETE: 'signedCopyPhoto.remove',
    },
  },
  // Ground works and utility plans (BC27, ADR 0066).
  {
    path: '/work-orders/:id/ground-works',
    methods: { GET: 'workOrder.groundWorks.get', PUT: 'workOrder.groundWorks.put' },
  },
  {
    path: '/work-orders/:id/ground-findings',
    methods: { POST: 'workOrder.groundFindings.create' },
  },
  { path: '/ground-findings/:id/report', methods: { POST: 'groundFinding.report' } },
  // The asbestos check (BC48, ADR 0096); telling the customer and photos use the finding's routes.
  {
    path: '/work-orders/:id/asbestos',
    methods: { GET: 'workOrder.asbestos.get', PUT: 'workOrder.asbestos.put' },
  },
  {
    path: '/work-orders/:id/asbestos-removal',
    methods: { PUT: 'workOrder.asbestosRemoval.put' },
  },
  {
    path: '/work-orders/:id/asbestos-finds',
    methods: { POST: 'workOrder.asbestosFinds.create' },
  },
  {
    path: '/ground-findings/:id/asbestos-outcome',
    methods: { PUT: 'groundFinding.asbestosOutcome' },
  },
  {
    path: '/ground-findings/:id/photos/:photoId',
    methods: { GET: 'groundFinding.photo.get', PUT: 'groundFinding.photo.put' },
  },
  {
    path: '/worksites/:id/snag-links',
    methods: { GET: 'worksite.snagLinks.list', POST: 'worksite.snagLinks.create' },
  },
  { path: '/snag-links/:id/revoke', methods: { POST: 'snagLink.revoke' } },
  { path: '/snag-link/view', methods: { POST: 'snagLink.view' } },
  { path: '/snag-link/photos/:photoId', methods: { POST: 'snagLink.photo' } },
  { path: '/me/crew-messages', methods: { GET: 'me.crewMessages' } },
  { path: '/me/crew-messages/:id/confirm', methods: { POST: 'me.crewMessage.confirm' } },
  { path: '/worksites', methods: { GET: 'worksites.list', POST: 'worksites.create' } },
  { path: '/worksites/:id', methods: { GET: 'worksite.get', PATCH: 'worksite.update' } },
  {
    path: '/worksites/:id/assignments',
    methods: { GET: 'worksite.assignments.list', POST: 'worksite.assignments.create' },
  },
  { path: '/assignments/:id/end', methods: { POST: 'assignment.end' } },
  { path: '/worksites/:id/official', methods: { GET: 'worksite.official.get' } },
  { path: '/worksites/:id/declarations', methods: { POST: 'worksite.declarations.create' } },
  { path: '/declarations/:id', methods: { DELETE: 'declaration.remove' } },
  { path: '/me/official', methods: { GET: 'me.official' } },
  { path: '/official-submissions', methods: { POST: 'officialSubmissions.create' } },
  { path: '/official-attendance', methods: { GET: 'officialDay.get' } },
  { path: '/official-identifiers', methods: { GET: 'officialIdentifiers.get' } },
  {
    path: '/workers/:id/national-number',
    methods: { PUT: 'worker.nationalNumber.set', DELETE: 'worker.nationalNumber.remove' },
  },
  {
    path: '/employers/:id/official-number',
    methods: { PUT: 'employer.officialNumber.set', DELETE: 'employer.officialNumber.remove' },
  },
  {
    path: '/worksites/:id/official-place',
    methods: { PUT: 'worksite.officialPlace.set', DELETE: 'worksite.officialPlace.remove' },
  },
  {
    path: '/official-submissions/:id/reconcile',
    methods: { POST: 'officialSubmission.reconcile' },
  },
  { path: '/vehicles', methods: { GET: 'vehicles.list', POST: 'vehicles.create' } },
  { path: '/vehicles/:id', methods: { PATCH: 'vehicle.update' } },
  { path: '/vehicles/:id/assignments', methods: { POST: 'vehicle.assignments.create' } },
  { path: '/vehicle-assignments/:id/end', methods: { POST: 'vehicleAssignment.end' } },
  { path: '/me/vehicles', methods: { GET: 'me.vehicles' } },
  // A new worker's welcome and an agency worker's workstation sheet (BC44, ADR 0065).
  { path: '/engagements/:id/welcome', methods: { GET: 'engagement.welcome.get' } },
  { path: '/welcome-records', methods: { POST: 'welcomeRecords.create' } },
  { path: '/welcome-records/:id', methods: { DELETE: 'welcomeRecord.remove' } },
  {
    path: '/workstation-sheets/:id',
    methods: { PUT: 'workstationSheet.save', DELETE: 'workstationSheet.remove' },
  },
  // Itemised quotations (B1, ADR 0067): administrators only.
  { path: '/tax-codes', methods: { GET: 'taxCodes.list', POST: 'taxCodes.create' } },
  { path: '/tax-codes/:id', methods: { PATCH: 'taxCode.update' } },
  { path: '/quotations', methods: { GET: 'quotations.list', POST: 'quotations.create' } },
  { path: '/quotations/:id', methods: { GET: 'quotation.get' } },
  { path: '/quotations/:id/revisions', methods: { POST: 'quotation.revisions.create' } },
  // The dates of a public tender (BC58, ADR 0126): administrators only.
  { path: '/tenders', methods: { GET: 'tenders.list' } },
  {
    path: '/quotations/:id/tender',
    methods: {
      GET: 'quotation.tender.get',
      PUT: 'quotation.tender.save',
      DELETE: 'quotation.tender.remove',
    },
  },
  {
    path: '/quotations/:id/extra',
    methods: {
      GET: 'quotation.extra.get',
      PUT: 'quotation.extra.save',
      DELETE: 'quotation.extra.remove',
    },
  },
  {
    path: '/quotation-revisions/:id/approval',
    methods: { PUT: 'quotationRevision.approveOnPaper' },
  },
  {
    path: '/projects/:id/handover-shares',
    methods: { GET: 'project.handoverShares.list', POST: 'project.handoverShares.create' },
  },
  { path: '/handover-shares/:id/withdraw', methods: { POST: 'handoverShare.withdraw' } },
  {
    path: '/quotations/:id/renovation-loan',
    methods: {
      GET: 'quotation.renovationLoan.get',
      PUT: 'quotation.renovationLoan.save',
      DELETE: 'quotation.renovationLoan.remove',
    },
  },
  { path: '/open-withdrawals', methods: { GET: 'openWithdrawals.list' } },
  {
    path: '/quotations/:id/contract-checks',
    methods: { GET: 'quotation.contractChecks.get', PUT: 'quotation.contractChecks.save' },
  },
  {
    path: '/liability-insurance',
    methods: { GET: 'liabilityInsurance.get', PUT: 'liabilityInsurance.save' },
  },
  { path: '/quotation-revisions/:id', methods: { PUT: 'quotationRevision.save' } },
  { path: '/quotation-revisions/:id/state', methods: { PUT: 'quotationRevision.move' } },
  // Following up a quotation without an answer (BC69, ADR 0134).
  { path: '/quotation-follow-ups', methods: { GET: 'quotationFollowUps.list' } },
  {
    path: '/quotation-revisions/:id/follow-up',
    methods: { GET: 'quotationRevision.followUp.get', PUT: 'quotationRevision.followUp' },
  },
  // Lending notes (BC26, ADR 0047 amendment): administrators only.
  { path: '/lending-notes', methods: { GET: 'lendingNotes.list', POST: 'lendingNotes.create' } },
  {
    path: '/lending-notes/:id',
    methods: { PATCH: 'lendingNote.update', DELETE: 'lendingNote.remove' },
  },
  // A vehicle's papers (BC45, ADR 0049): typed end dates, never copies.
  {
    path: '/vehicle-papers',
    methods: { GET: 'vehiclePapers.list', POST: 'vehiclePapers.create' },
  },
  {
    path: '/vehicle-papers/:id',
    methods: { PATCH: 'vehiclePaper.update', DELETE: 'vehiclePaper.remove' },
  },
  // Their e-mailed reminders (ADR 0049 amendment of 7 December 2026); administrators only.
  { path: '/vehicle-paper-reminders', methods: { GET: 'vehiclePaperReminders.list' } },
  { path: '/vehicle-paper-files', methods: { GET: 'vehiclePaperFiles.list' } },
  {
    path: '/vehicle-papers/:id/files/:fileId',
    methods: {
      GET: 'vehiclePaperFile.get',
      PUT: 'vehiclePaperFile.put',
      DELETE: 'vehiclePaperFile.remove',
    },
  },
  // The receipt itself with a waste removal (BC52, ADR 0115); administrators only.
  { path: '/waste-removal-files', methods: { GET: 'wasteRemovalFiles.list' } },
  {
    path: '/waste-removals/:id/files/:fileId',
    methods: {
      GET: 'wasteRemovalFile.get',
      PUT: 'wasteRemovalFile.put',
      DELETE: 'wasteRemovalFile.remove',
    },
  },
  // The invoice itself with a supplier invoice (BC38, ADR 0080); administrators only.
  { path: '/supplier-invoice-files', methods: { GET: 'supplierInvoiceFiles.list' } },
  {
    path: '/supplier-invoices/:id/files/:fileId',
    methods: {
      GET: 'supplierInvoiceFile.get',
      PUT: 'supplierInvoiceFile.put',
      DELETE: 'supplierInvoiceFile.remove',
    },
  },
  // The papers of a damage or theft file (BC73, ADR 0139); administrators only.
  { path: '/damage-papers', methods: { GET: 'damagePapers.list' } },
  {
    path: '/damage-files/:id/files/:fileId',
    methods: { GET: 'damagePaper.get', PUT: 'damagePaper.put', DELETE: 'damagePaper.remove' },
  },
  // The signed copy of a sent quotation (BC69, ADR 0067); administrators only.
  { path: '/quotation-revisions/:id/files', methods: { GET: 'signedQuotations.of' } },
  {
    path: '/quotation-revisions/:id/files/:fileId',
    methods: {
      GET: 'signedQuotation.get',
      PUT: 'signedQuotation.put',
      DELETE: 'signedQuotation.remove',
    },
  },
  { path: '/me/trips', methods: { POST: 'me.trips.create' } },
  { path: '/trips', methods: { GET: 'trips.list', POST: 'trips.create' } },
  { path: '/trips/:id', methods: { GET: 'trip.get' } },
  { path: '/trips/:id/corrections', methods: { POST: 'trip.corrections.create' } },
  {
    path: '/low-emission-zones',
    methods: { GET: 'lowEmissionZones.list', POST: 'lowEmissionZones.create' },
  },
  { path: '/low-emission-zones/:id', methods: { PATCH: 'lowEmissionZone.update' } },
  { path: '/low-emission-zones/:id/rules', methods: { POST: 'lowEmissionZone.rules.create' } },
  { path: '/worksites/:id/low-emission-zone', methods: { PUT: 'worksite.lowEmissionZone.set' } },
  {
    path: '/low-emission-exceptions',
    methods: { GET: 'lowEmissionExceptions.list', POST: 'lowEmissionExceptions.create' },
  },
  {
    path: '/low-emission-day-passes',
    methods: { GET: 'lowEmissionDayPasses.list', POST: 'lowEmissionDayPasses.create' },
  },
  // A pass recorded by mistake is withdrawn, never deleted (ADR 0035 note of 5 December 2026).
  { path: '/low-emission-day-passes/:id', methods: { PATCH: 'lowEmissionDayPass.withdraw' } },
  {
    path: '/low-emission-derogations',
    methods: { GET: 'lowEmissionDerogations.list', POST: 'lowEmissionDerogations.create' },
  },
  {
    path: '/low-emission-derogations/:id',
    methods: { PATCH: 'lowEmissionDerogation.withdraw' },
  },
  { path: '/me/day', methods: { GET: 'me.day' } },
  { path: '/site-labels', methods: { GET: 'siteLabels.list' } },
  { path: '/me/time', methods: { GET: 'me.time' } },
  { path: '/me/catch-up-rest', methods: { GET: 'me.catchUpRest' } },
  { path: '/me/hours-statement', methods: { GET: 'me.hoursStatement' } },
  { path: '/me/worker-items', methods: { GET: 'me.workerItems' } },
  { path: '/me/travel', methods: { GET: 'me.travel' } },
  { path: '/me/supplement-hours', methods: { GET: 'me.supplementHours' } },
  { path: '/me/sign-rounds', methods: { GET: 'me.signRounds' } },
  { path: '/me/weather-return', methods: { GET: 'me.weatherReturn' } },
  { path: '/me/time-events', methods: { POST: 'me.timeEvents.create' } },
  { path: '/me/time-events/:id/site', methods: { POST: 'me.timeEvent.linkSite' } },
  { path: '/timesheets', methods: { GET: 'timesheets.list' } },
  { path: '/timesheets/approve', methods: { POST: 'timesheets.approve' } },
  { path: '/timesheets/reopen', methods: { POST: 'timesheets.reopen' } },
  { path: '/timesheets/export', methods: { GET: 'timesheets.export' } },
  { path: '/me/timesheets/submit', methods: { POST: 'me.timesheets.submit' } },
  { path: '/timesheets/entries', methods: { GET: 'timesheets.entries' } },
  { path: '/timesheets/approvals', methods: { GET: 'timesheets.approvals' } },
  { path: '/privacy/export', methods: { GET: 'privacy.export' } },
  { path: '/privacy/erase', methods: { POST: 'privacy.erase' } },
  { path: '/timesheets/corrections', methods: { POST: 'timesheets.corrections' } },
  {
    path: '/worksites/:id/work-orders',
    methods: { GET: 'worksite.workOrders.list', POST: 'worksite.workOrders.create' },
  },
  { path: '/work-orders/:id', methods: { GET: 'workOrder.get', PATCH: 'workOrder.update' } },
  { path: '/work-orders/:id/actions', methods: { POST: 'workOrder.act' } },
  { path: '/me/work-orders', methods: { GET: 'me.workOrders' } },
  { path: '/dashboard', methods: { GET: 'dashboard.get' } },
  {
    path: '/legal-knowledge',
    methods: { GET: 'legalKnowledge.read', POST: 'legalKnowledge.read' },
  },
  { path: '/compliance', methods: { GET: 'compliance.get' } },
  { path: '/me/compliance', methods: { GET: 'me.compliance' } },
  { path: '/compliance/evidence', methods: { POST: 'complianceEvidence.create' } },
  { path: '/compliance/evidence/:id/status', methods: { POST: 'complianceEvidence.status' } },
  {
    path: '/compliance-policy',
    methods: { GET: 'compliancePolicy.get', PUT: 'compliancePolicy.update' },
  },
  { path: '/work-orders/:id/photos', methods: { GET: 'workOrder.photos.list' } },
  {
    path: '/work-orders/:id/deliveries',
    methods: { GET: 'workOrder.deliveries' },
  },
  {
    path: '/work-orders/:id/materials',
    methods: { GET: 'workOrder.materials.list', POST: 'workOrder.materials.book' },
  },
  {
    path: '/work-orders/:id/signatures',
    methods: { GET: 'workOrder.signatures.list', POST: 'workOrder.signatures.sign' },
  },
  {
    path: '/work-orders/:id/signatures/:signatureId/emails',
    methods: { POST: 'workOrder.signature.email' },
  },
  { path: '/plan', methods: { GET: 'plan.get' } },
  { path: '/plan/shifts', methods: { POST: 'plan.shifts.create' } },
  { path: '/plan/shifts/:id', methods: { DELETE: 'plan.shift.delete' } },
  { path: '/plan/absences', methods: { POST: 'plan.absences.create' } },
  { path: '/plan/absences/:id', methods: { DELETE: 'plan.absence.delete' } },
  { path: '/plan/publish', methods: { POST: 'plan.publish' } },
  { path: '/calendar', methods: { GET: 'calendar.list' } },
  { path: '/calendar/entries', methods: { POST: 'calendar.entries.add' } },
  { path: '/calendar/entries/:id', methods: { DELETE: 'calendar.entry.delete' } },
  {
    path: '/working-time/arrangements',
    methods: { GET: 'workingTimeArrangements.list', POST: 'workingTimeArrangements.add' },
  },
  {
    path: '/working-time/arrangements/:id',
    methods: { DELETE: 'workingTimeArrangement.remove' },
  },
  // Letters to the social inspector on weekend and public-holiday work (BC22, ADR 0044).
  {
    path: '/working-time/weekend-notices',
    methods: { GET: 'weekendNotices.list', POST: 'weekendNotices.add' },
  },
  { path: '/working-time/weekend-notices/:id', methods: { DELETE: 'weekendNotice.remove' } },
  // The hours the company's work rules state (BC41, ADR 0063).
  {
    path: '/working-time/work-rules',
    methods: { GET: 'workRulesHours.list', POST: 'workRulesHours.add' },
  },
  { path: '/working-time/work-rules/:id', methods: { DELETE: 'workRulesHours.remove' } },
  {
    path: '/joint-committees',
    methods: { GET: 'jointCommittees.list', POST: 'jointCommittees.add' },
  },
  { path: '/joint-committees/:id', methods: { DELETE: 'jointCommittee.remove' } },
  { path: '/me/schedule', methods: { GET: 'me.schedule' } },
  {
    path: '/me/absence-requests',
    methods: { GET: 'me.absenceRequests', POST: 'me.absenceRequests.create' },
  },
  { path: '/absence-requests', methods: { GET: 'absenceRequests.list' } },
  { path: '/absence-requests/:id', methods: { GET: 'absenceRequest.get' } },
  { path: '/absence-requests/:id/actions', methods: { POST: 'absenceRequest.act' } },
  {
    path: '/payroll/mappings',
    methods: { GET: 'payrollMappings.list', POST: 'payrollMappings.create' },
  },
  { path: '/payroll/week', methods: { GET: 'payrollWeek.get' } },
  // The mark that approved weeks were given to payroll (BC53, ADR 0199).
  { path: '/payroll/given', methods: { GET: 'payrollGiven.read', POST: 'payrollGiven.mark' } },
  { path: '/payroll/given/changes', methods: { GET: 'payrollGiven.changes' } },
  {
    path: '/payroll/wage-categories',
    methods: { GET: 'wageCategories.list', POST: 'wageCategories.add' },
  },
  { path: '/payroll/wage-categories/:id', methods: { DELETE: 'wageCategory.remove' } },
  {
    path: '/payroll/travel-days',
    methods: { GET: 'travelDays.list', POST: 'travelDays.add' },
  },
  { path: '/payroll/travel-year', methods: { GET: 'travelYear.read' } },
  { path: '/payroll/travel-days/:id', methods: { DELETE: 'travelDay.remove' } },
  // Hours with a sector supplement and own tools, company choices (BC35, ADR 0118).
  {
    path: '/payroll/supplement-hours',
    methods: { GET: 'supplementHours.list', POST: 'supplementHours.add' },
  },
  { path: '/payroll/supplement-hours/:id', methods: { DELETE: 'supplementHours.remove' } },
  { path: '/payroll/own-tools', methods: { GET: 'ownTools.list', POST: 'ownTools.add' } },
  { path: '/payroll/own-tools/:id', methods: { DELETE: 'ownTools.remove' } },
  // The company's privacy papers and its log of requests and incidents (BC63, ADR 0119).
  { path: '/privacy-papers', methods: { GET: 'privacyPapers.get', PUT: 'privacyPapers.save' } },
  { path: '/privacy-log', methods: { GET: 'privacyLog.list', POST: 'privacyLog.add' } },
  {
    path: '/privacy-log/:id',
    methods: { PUT: 'privacyLog.update', DELETE: 'privacyLog.remove' },
  },
  { path: '/wage-notices', methods: { GET: 'wageNotices.list' } },
  { path: '/wage-notices/hours', methods: { GET: 'wageNotices.hours' } },
  {
    path: '/wage-notices/:id',
    methods: { PUT: 'wageNotice.save', DELETE: 'wageNotice.remove' },
  },
  { path: '/payroll/worked-days', methods: { GET: 'workedDays.read' } },
  { path: '/payroll/hours-statement', methods: { GET: 'hoursStatement.read' } },
  { path: '/payroll/team-work', methods: { GET: 'teamWork.read', POST: 'teamWork.add' } },
  { path: '/payroll/team-work/:id', methods: { DELETE: 'teamWork.remove' } },
  { path: '/part-time', methods: { GET: 'partTime.read' } },
  { path: '/part-time/records', methods: { GET: 'partTime.records' } },
  {
    path: '/company-choices',
    methods: { GET: 'companyChoices.get', PUT: 'companyChoices.update' },
  },
  {
    path: '/first-aid-card',
    methods: { GET: 'firstAidCard.get', PUT: 'firstAidCard.update' },
  },
  {
    path: '/payroll-policy',
    methods: { GET: 'payrollPolicy.get', PUT: 'payrollPolicy.update' },
  },
  { path: '/photo-policy', methods: { GET: 'photoPolicy.get', PUT: 'photoPolicy.update' } },
  { path: '/rate-limit-alerts', methods: { GET: 'rateLimitAlerts.get' } },
  {
    path: '/retention-policy',
    methods: { GET: 'retentionPolicy.get', PUT: 'retentionPolicy.update' },
  },
  {
    path: '/work-orders/:id/photos/:photoId',
    methods: { GET: 'workOrder.photo.get', PUT: 'workOrder.photo.put' },
  },
  {
    path: '/work-orders/:id/photos/:photoId/share',
    methods: { PUT: 'workOrder.photo.share', DELETE: 'workOrder.photo.unshare' },
  },
  { path: '/site-permits', methods: { GET: 'sitePermits.list', POST: 'sitePermits.create' } },
  {
    path: '/site-permits/:id',
    methods: { PATCH: 'sitePermit.update', DELETE: 'sitePermit.remove' },
  },
  // The crew's view of today's sites' permits (ADR 0036 amendment of 5 December 2026).
  {
    path: '/site-permits/:id/file',
    methods: {
      GET: 'sitePermit.file.get',
      PUT: 'sitePermit.file.put',
      DELETE: 'sitePermit.file.remove',
    },
  },
  { path: '/me/site-permits', methods: { GET: 'me.sitePermits' } },
  {
    path: '/site-permit-settings',
    methods: { GET: 'sitePermitSettings.get', PUT: 'sitePermitSettings.update' },
  },
  // The permit reminders the nightly run e-mailed (BC16, ADR 0052), for administrators.
  { path: '/site-permit-reminders', methods: { GET: 'sitePermitReminders.list' } },
  // Counterparty withholding checks (BC3, ADR 0041): append-only, so no PATCH or DELETE.
  {
    path: '/withholding-checks',
    methods: { GET: 'withholdingChecks.list', POST: 'withholdingChecks.record' },
  },
  {
    path: '/withholding-consultations',
    methods: { POST: 'withholdingChecks.consult' },
  },
  // What the nightly run would delete with each number of years kept (ADR 0045): advice only.
  { path: '/withholding-check-retention', methods: { GET: 'withholdingCheckRetention.preview' } },
  {
    path: '/withholding-check-settings',
    methods: { GET: 'withholdingCheckSettings.get', PUT: 'withholdingCheckSettings.update' },
  },
  // Payments to counterparties recorded by hand (BC3, ADR 0053 amendment). Entries are never
  // changed; a deletion covers every payment to one company, whose number stays out of the URL.
  {
    path: '/counterparty-payments',
    methods: { GET: 'counterpartyPayments.list', POST: 'counterpartyPayments.record' },
  },
  {
    path: '/counterparty-payment-deletions',
    methods: { POST: 'counterpartyPayments.deleteCompany' },
  },
  {
    path: '/counterparty-payment-retention',
    methods: { GET: 'counterpartyPaymentRetention.preview' },
  },
  // Invoices received from suppliers (BC38, ADR 0080). Only the linked project ever changes.
  {
    path: '/supplier-invoices',
    methods: { GET: 'supplierInvoices.list', POST: 'supplierInvoices.record' },
  },
  { path: '/supplier-invoices/:id', methods: { DELETE: 'supplierInvoice.remove' } },
  { path: '/supplier-invoices/:id/project', methods: { PUT: 'supplierInvoice.link' } },
  {
    path: '/supplier-invoices/:id/order',
    methods: {
      GET: 'supplierInvoice.order',
      PUT: 'supplierInvoice.match',
      DELETE: 'supplierInvoice.unmatch',
    },
  },
  { path: '/supplier-invoices/:id/approval', methods: { POST: 'supplierInvoice.decide' } },
  // What is still to pay, and which payment settled which document (BC70, ADR 0135).
  {
    path: '/supplier-invoices/:id/answer',
    methods: {
      GET: 'supplierInvoice.answer.read',
      PUT: 'supplierInvoice.answer',
      DELETE: 'supplierInvoice.answer.remove',
    },
  },
  { path: '/supplier-invoice-answers', methods: { GET: 'supplierInvoiceAnswers.list' } },
  { path: '/supplier-invoices-to-pay', methods: { GET: 'supplierInvoices.toPay' } },
  { path: '/supplier-invoices/:id/settlements', methods: { POST: 'supplierInvoice.settle' } },
  {
    path: '/supplier-invoice-settlements/:id',
    methods: { DELETE: 'supplierInvoiceSettlement.remove' },
  },
  // Which of them went into a payment file made in the browser (ADR 0179).
  { path: '/supplier-payment-files', methods: { POST: 'supplierPaymentFiles.add' } },
  { path: '/supplier-payment-files/:id', methods: { DELETE: 'supplierPaymentFile.remove' } },
  // Expense receipts by photo (BC14, ADR 0037).
  {
    path: '/expense-receipts',
    methods: { GET: 'expenseReceipts.review', POST: 'expenseReceipts.submit' },
  },
  { path: '/expense-receipts/mine', methods: { GET: 'expenseReceipts.mine' } },
  { path: '/expense-receipts/sites', methods: { GET: 'expenseReceipts.sites' } },
  // The invoices Flie holds for a period, for an inspector's request (ADR 0045 amendment).
  {
    path: '/expense-receipts/repayment',
    methods: { GET: 'expenseReceipts.toRepay', POST: 'expenseReceipts.repay' },
  },
  { path: '/expense-receipts/invoices', methods: { GET: 'expenseReceipts.invoices' } },
  { path: '/expense-receipts/:id/image', methods: { GET: 'expenseReceipt.image' } },
  { path: '/expense-receipts/:id/decision', methods: { POST: 'expenseReceipt.decide' } },
  { path: '/expense-receipts/:id/withdrawal', methods: { POST: 'expenseReceipt.withdraw' } },
  {
    path: '/expense-receipts/:id/resubmission',
    methods: { POST: 'expenseReceipt.resubmit' },
  },
  // Purchase requests, orders and deliveries (BC13, ADR 0086).
  { path: '/purchases', methods: { GET: 'purchases.list' } },
  { path: '/purchase-requests', methods: { POST: 'purchaseRequests.create' } },
  { path: '/purchase-requests/:id/decision', methods: { POST: 'purchaseRequest.decide' } },
  { path: '/purchase-orders', methods: { POST: 'purchaseOrders.create' } },
  { path: '/purchase-orders/expected', methods: { GET: 'purchaseOrders.expected' } },
  { path: '/purchase-orders/:id/state', methods: { POST: 'purchaseOrder.change' } },
  { path: '/purchase-orders/:id/deliveries', methods: { POST: 'purchaseOrder.deliver' } },
  { path: '/purchase-deliveries/:id/withdrawal', methods: { POST: 'purchaseDelivery.withdraw' } },
  { path: '/purchase-deliveries/:id/image', methods: { GET: 'purchaseDelivery.image' } },
  {
    path: '/purchase-deliveries/:id/damage',
    methods: { POST: 'purchaseDelivery.damage.report', DELETE: 'purchaseDelivery.damage.remove' },
  },
  {
    path: '/purchase-deliveries/:id/damage-image',
    methods: { GET: 'purchaseDelivery.damageImage' },
  },
  {
    path: '/purchase-deliveries/:id/damage/photos/:photoId',
    methods: { GET: 'damagePhoto.get', PUT: 'damagePhoto.put', DELETE: 'damagePhoto.remove' },
  },
  { path: '/delivery-damages', methods: { GET: 'deliveryDamages.list' } },
  {
    path: '/delivery-damages/:id',
    methods: { PUT: 'deliveryDamage.update', DELETE: 'purchaseDelivery.damage.remove' },
  },
  // The ready-to-start check's reads for one day (BC11, ADR 0032 amendment).
  { path: '/ready-check', methods: { GET: 'readyCheck.get' } },
];

const PREFIX = `/api/${API_VERSION}`;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** Paths with at least one method, for contract drift checks (OpenAPI style). */
export const ROUTE_PATHS: readonly string[] = ROUTES.map(
  (route) => `${PREFIX}${route.path.replace(/:(\w+)/g, '{$1}')}`,
);

/** Every route with its method and path under /api/v1, for tests that must cover them all. */
export const ROUTE_TABLE: readonly {
  readonly route: RouteId;
  readonly method: HttpMethod;
  readonly path: string;
}[] = ROUTES.flatMap((definition) =>
  (Object.entries(definition.methods) as [HttpMethod, RouteId][]).map(([method, route]) => ({
    route,
    method,
    path: definition.path,
  })),
);

export function isApiPath(pathname: string): boolean {
  return pathname === '/api' || pathname.startsWith('/api/');
}

function matchPath(pattern: string, path: string): Record<string, string> | null {
  const patternParts = pattern.split('/');
  const pathParts = path.split('/');
  if (patternParts.length !== pathParts.length) return null;
  const params: Record<string, string> = {};
  for (let index = 0; index < patternParts.length; index += 1) {
    const expected = patternParts[index] ?? '';
    const actual = pathParts[index] ?? '';
    if (expected.startsWith(':')) {
      if (!UUID.test(actual)) return null;
      params[expected.slice(1)] = actual;
    } else if (expected !== actual) {
      return null;
    }
  }
  return params;
}

export function classifyRoute(method: string, pathname: string): RouteMatch {
  if (!isApiPath(pathname)) return { kind: 'not-api' };
  if (!pathname.startsWith(`${PREFIX}/`)) return { kind: 'api-not-found' };
  const path = pathname.slice(PREFIX.length);
  // Literal paths win over parameterised ones, e.g. /invitations/preview over /invitations/:id.
  const ordered = [...ROUTES].sort(
    (a, b) => Number(a.path.includes(':')) - Number(b.path.includes(':')),
  );
  for (const definition of ordered) {
    const params = matchPath(definition.path, path);
    if (params === null) continue;
    const route = definition.methods[method as HttpMethod];
    if (route === undefined) {
      return { kind: 'method-not-allowed', allow: Object.keys(definition.methods) as HttpMethod[] };
    }
    return { kind: 'api', route, params };
  }
  return { kind: 'api-not-found' };
}
