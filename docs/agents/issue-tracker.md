# Issue tracker: Linear (team BAZ)

Issues and specs for this repo live in Linear team `BAZ`, workspace `baz-studio`. Use the GraphQL API. Do not use the Linear MCP: it may be connected to a different workspace. Never print `LINEAR_API_KEY`.

BAZ is shared with other repos. Label every issue created for this repo `repo:sandcastle-dummy`, and filter by that label when listing. Never modify an issue carrying another `repo:*` label.

## Access

Define this in the same shell call that uses it:

```bash
linear() { # linear '<query>' ['<variables JSON>']
  local key="$LINEAR_API_KEY" vars="$2"
  [ -n "$key" ] || key=$(grep '^LINEAR_API_KEY=' "$(git rev-parse --path-format=absolute --git-common-dir)/../.sandcastle/.env" | head -1 | cut -d= -f2- | tr -d "\"'\r")
  [ -n "$vars" ] || vars='{}'
  jq -n --arg q "$1" --argjson v "$vars" '{query: $q, variables: $v}' |
    curl -sS --max-time 20 https://api.linear.app/graphql -H @<(printf 'Authorization: %s\n' "$key") -H 'Content-Type: application/json' --data @- |
    jq -e 'if .errors then error(.errors[0].message) else .data end'
}
```

Team ID: `a42a06d8-6623-4c80-b519-f8091c73b965`. State IDs: Triage `69046ccd-7d35-42ea-9f9c-c6ff03707dc6`, Backlog `49bec5be-8d82-4d30-8a9e-86c44966b70b`, Todo `a54e3493-a903-4174-a071-59f53b86e1ff`, Done `2316c29b-cfb8-4fed-9e3f-c3a36a41c82c`, Canceled `01e00e74-8857-4db9-be35-3563ccb63c13`.

## Conventions

`BAZ-<n>` works wherever an issue `id` is expected. Pass text through variables built with `jq -n --arg`.

- **Create**: `issueCreate(input: {teamId, stateId, title, description, labelIds, parentId})`. Always pass `stateId`: Todo, or Triage if the issue needs triage.
- **Read**: `issue(id: "BAZ-<n>")` with `identifier title description url state { name type } assignee { name } labels { nodes { name } } parent { identifier } children { nodes { identifier } } comments { nodes { body } } inverseRelations { nodes { type issue { identifier state { type } } } }`
- **List**: `issues(first: 100, filter: {team: {key: {eq: "BAZ"}}, labels: {name: {eq: "repo:sandcastle-dummy"}}, state: {type: {nin: ["completed", "canceled", "duplicate"]}}})`
- **Comment**: `commentCreate(input: {issueId, body})`
- **Label**: `issueAddLabel(id, labelId)` / `issueRemoveLabel(id, labelId)`. Find IDs with `issueLabels(filter: {name: {eq: "..."}}) { nodes { id } }`. If a label is missing, confirm with the user, then `issueLabelCreate(input: {name, teamId})`. Create `repo:sandcastle-dummy` under the workspace-level `Repo` group (`parentId`, no `teamId`).
- **Move state**: `issueUpdate(id, input: {stateId})`. Being in Triage means `needs-triage`; see `triage-labels.md` for where each role goes.
- **Close**: comment, then `issueUpdate(id, input: {stateId})` with Done, or Canceled for `wontfix`.

## Pull requests as a triage surface

**PRs as a request surface: no.**

## When a skill says "publish to the issue tracker"

Create a BAZ issue labelled `repo:sandcastle-dummy`.

- **Spec**: label it `spec`, not `Sandcastle`, even where a skill says to apply `ready-for-agent`. Sandcastle would implement the whole spec as one ticket.
- **Ticket**: set `parentId` to its spec. Apply `Sandcastle` only when it is ready to run unattended: the next `npm run sandcastle` picks it up.
- **Blocking**: publish blockers first and add a native relation with `issueRelationCreate(input: {issueId: <blocker>, relatedIssueId: <blocked>, type: blocks})`. Also put `Blocked by: BAZ-<n>` at the top of the blocked issue's description, because Sandcastle's planner doesn't read relations.

## When a skill says "fetch the relevant ticket"

Run the **Read** query, and read the parent if there is one.

## Wayfinding operations

Used by `/wayfinder`. The **map** is one issue with **child** issues as tickets. Never label either `Sandcastle`.

- **Map**: an issue labelled `wayfinder:map`.
- **Child ticket**: a sub-issue of the map labelled `wayfinder:<type>` (`research`/`prototype`/`grilling`/`task`).
- **Blocking**: native `blocks` relations, as above. Unblocked means every blocker is completed or canceled.
- **Frontier**: the map's open children with no open blocker and no assignee; first in map order wins.
- **Claim**: `issueUpdate(id, input: {assigneeId})` with `viewer { id }`, the session's first write.
- **Resolve**: comment the answer, set Done, then append a context pointer (gist + link) to the map's Decisions-so-far.
