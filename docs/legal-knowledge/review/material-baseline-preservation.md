# Pinned material finding baseline

The original baseline is Actions run 50473623266, artifact 17304136754, historical checkout 2d5e91e9bacfa7604660b2923654a1fdfed34e16. The exact ZIP digest is 6f91a71d005e01b7f1c28b1beb63b0feb6e895b504d841f0416c6c8e33c0888a and the canonical ledger digest is 031a7546661ace86a4584cf535715e8586e79cde3efd31c58c0110205acbb573.

The read-only quality workflow retrieves the pinned artifact by ID (not the latest run or an artifact name), authenticates the ZIP and ledger and passes the verified ledger to LR7-D. If Actions retention expires, the exact original ZIP can be read from the dedicated GitHub release. The main-only preservation workflow uploads the authenticated original without overwriting an existing release asset. Run it before 2027-01-18 if automatic preservation has not succeeded. An unavailable or altered archive fails closed; the legacy no-baseline CLI remains explicitly unknown.

Independent comparison against run 50530593451 (artifact 17326599270, SHA-256 6c8064f1753616621c04487285b0c126105b55b2ede8d0273a2f28aa83a03b1f) found 4,692 observations, 4,633 matched, 59 new, zero missing or changed origin identities, zero reopened or newly verified, 11 disputed (3 new observations, none newly disputed among matches). Historical observations are not distinct underlying legal defects. No closure or legal validity is granted by reconciliation. The earlier reported 4,686 total is not the latest examined hosted snapshot.

CI must execute on GitHub Actions only. The dedicated archive release is a preservation mechanism, not a software release or new legal baseline.
