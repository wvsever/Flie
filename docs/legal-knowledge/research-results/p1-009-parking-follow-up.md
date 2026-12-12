# P1-009 parking fire-safety follow-up

Batch `rb-9144f3dff5a7e36a69ffab5d`. Status: unvalidated research notes, not legal propositions or executable rules.

The archived [Royal Decree of 7 July 1994](../../../legal-sources/fire-safety-royal-decree-1994.html) includes parking provisions in sections 3.3.1–3.3.4. The official quotation validator rejected the first proposed passage reference. Three parking proposals have therefore been withdrawn from the JSON collection pending exact re-extraction. Do not rely on these notes for compliance decisions.

- Section 3.3.1: investigate the general 250 m² protection-type threshold and the conditional 625 m² threshold (no car lift and maximum 45 m distance to the designated fire brigade entrance). Consult the original table.
- Section 3.3.2: investigate automatic fire detection and alarm, including the small-parking exception and the combined conditions for ventilation-opening/open parking.
- Section 3.3.4.1: investigate sprinkler design standards (NBN EN 12845, NFPA 13 or comparable good practice) and the restriction on mixing specifications.

Use the authoritative extraction implementation to establish exact passage identifiers, verify the authentic consolidated text, consult omitted figures and standards, and submit new proposed JSON only after evidence validation. The batch remains partial.

## Additional disputed industrial-building reference

The second CI run rejected the quotation for fire-brigade staging positions in section 8.1.1 (`p-27d6753db17f3229c5b9ca96`), despite its appearance in the archived HTML. The proposed JSON has been withdrawn until the official extractor's exact output can be verified. Investigate the requirement for safe, suitable and continuously accessible staging positions near industrial buildings. This is not a validated proposition.

## Re-extraction diagnostic follow-up

PR #120 re-extracted the archived source using the official Python validator. The diagnostic confirmed the original parking passage IDs for the protection threshold, threshold exception, automatic detection and sprinkler design. The four withdrawn propositions are resubmitted for validation, with shorter contiguous quotation fragments where earlier exact matching failed. The staging reference is also resubmitted, but its original full quotation was not found by the diagnostic. Do not treat the resubmitted propositions as reviewed or the notes as executable legal rules. The temporary diagnostics have been removed from the proposed changes; successful unmodified CI remains a prerequisite to merge.
