# Queue API efficiency and priority aging

Priority receives a two-hour advantage in effective creation time instead of permanent precedence.
Within the existing in-flight ordering class, an ordinary PR older than a newly arriving priority PR
by more than two hours is selected first. Already invested CI/Factory synchronization still takes
precedence; this is a fairness policy within each class, not an absolute wall-clock SLA.
No labels are changed. The priority offset is an initial policy choice.

The worker uses a bounded per-process LRU for successful immutable Git object responses and comparisons
of two complete commit IDs. It reuses their exact bytes across selection, batch planning, polling and
final reconciliation. Cache bounds are 128 entries and 16 MiB. Responses are decoded into independent
objects for callers. Errors, truncated trees, explicit alternate-token requests and mutable API paths
are not cached. PR membership, branches, main, reviews, protection rules, source checks and CI remain
live reads. This is not a cache of merge authorization.

The job summary reports immutable read hits and misses. Compare these with API usage, wall time and
queue aging distributions before changing the limits. No change to merge protection or Factory fencing.
