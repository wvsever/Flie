# Merge queue cancellation prevention

CI completion and enqueue events go through the lightweight wake router. It keeps an existing pending
worker instead of cancelling and replacing it, but never suppresses a wake merely because a worker is
active: the active worker could exit before noticing the event. The worker's explicit continuation also
coalesces an existing successor. Scheduled and manual runs remain recovery paths. GitHub API read failure
falls back to dispatch; the serialized worker and its existing checks still protect main.

Rapid synchronize events for unready same-repository PRs have a 30-second settling window before checkout
and expensive validation in CI and LR7. Ready PRs and other events do not incur that delay. Superseded
runs remain cancelled, never green. The worker gives recent CI on a behind head up to 180 seconds from
run creation before updating its branch, and refuses to retry failed jobs if the PR head or main moved.
This may deliberately defer some synchronization; it does not relax exact-head validation.

The read-only cancellation diagnostics workflow runs daily or manually. It samples up to 500 runs over
24 hours and up to 60 cancelled-run job lists (CI/LR7 first). It records no-job cancellations, inferred
supersession, unknown reasons and observed elapsed job-minutes, explicitly marking incomplete samples.
These are not billing minutes or authoritative GitHub cancellation reasons. Compare queue throughput and
the diagnostic series before changing debounce or grace periods. Agent pushes outside the queue can still
supersede CI, and pending cancellations cannot be eliminated entirely.
