# Issue tracker: local Markdown

- One feature per directory: `doc/issues/<feature-slug>/`, with the spec at `spec.md`.
- Tickets are one file each: `doc/issues/<feature-slug>/issues/<NN>-<slug>.md`, numbered from `01`.
- State is a `Status:` line near the top (labels in `triage-labels.md`).
- Comments append to the bottom under `## Comments`.
- "Publish to the tracker" means create a file under `doc/issues/<feature-slug>/`. "Fetch a ticket" means read the file at the given path or number.

## Wayfinding (`/wayfinder`)
- Map: `doc/issues/<effort>/map.md` (Notes, Decisions-so-far, Fog).
- Child tickets: `doc/issues/<effort>/issues/NN-<slug>.md`, with a `Type:` line (`research`, `prototype`, `grilling`, `task`) and a `Status:` of `claimed` or `resolved`.
- `Blocked by: NN, NN` lists prerequisites. A ticket is unblocked when all are `resolved`.
- Frontier: the first open, unblocked, unclaimed ticket by number. Claim it (`Status: claimed`) before working.
- Resolve: append the answer under `## Answer`, set `Status: resolved`, and add a gist and link to the map's Decisions-so-far.
