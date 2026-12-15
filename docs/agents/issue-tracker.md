# Issue tracker: Local Markdown

Specs and issues for this repo live as markdown files under `docs/`. Do not use GitHub Issues or the `gh` CLI.

## Locations

- **PRD / spec**: `docs/PRD.md`, the single product requirements document for StudySprint.
- **Tickets**: `docs/tickets/`, one file per ticket at `docs/tickets/<NN>-<slug>.md`, numbered from `01` in creation order. Never put several tickets in one combined file.

## Conventions

- Each ticket starts with a `# <title>` heading, followed by a `Status:` line holding one of the triage label strings from `triage-labels.md` (e.g. `Status: needs-triage`).
- A ticket that depends on others carries a `Blocked by: NN, NN` line under `Status:`.
- Each ticket links back to the PRD section it implements (e.g. `Spec: docs/PRD.md#<section>`).
- Comments and conversation history append to the bottom of the file under a `## Comments` heading.
- **Close** a ticket by setting `Status: done` (or `Status: wontfix`) and appending a closing note under `## Comments`. Do not delete ticket files.

## When a skill says "publish to the issue tracker"

- For a spec or PRD: write or update `docs/PRD.md`.
- For a ticket: create a new file in `docs/tickets/` using the next free number.

## When a skill says "fetch the relevant ticket"

Read the file in `docs/tickets/`. The user will normally pass the path or the ticket number (`NN`) directly.

## Wayfinding operations

Used by `/wayfinder`. The **map** is a file with one **child** file per ticket.

- **Map**: `docs/tickets/<effort>/map.md` (the Notes / Decisions-so-far / Fog body).
- **Child ticket**: `docs/tickets/<effort>/<NN>-<slug>.md`, numbered from `01`, with the question in the body. A `Type:` line records the ticket type (`research`/`prototype`/`grilling`/`task`); a `Status:` line records `claimed`/`resolved`.
- **Blocking**: a `Blocked by: NN, NN` line near the top. A ticket is unblocked when every file it lists is `resolved`.
- **Frontier**: scan `docs/tickets/<effort>/` for files that are open, unblocked, and unclaimed; first by number wins.
- **Claim**: set `Status: claimed` and save before any work.
- **Resolve**: append the answer under an `## Answer` heading, set `Status: resolved`, then append a context pointer (gist + link) to the map's Decisions-so-far in `map.md`.
