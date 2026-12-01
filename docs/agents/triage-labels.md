# Triage Labels

The skills speak in terms of five canonical triage roles. This file maps them to Linear team BAZ. Four are labels; `needs-triage` is a workflow state.

| Role in mattpocock/skills | Label in our tracker | Linear state | Meaning                                  |
| ------------------------- | -------------------- | ------------ | ---------------------------------------- |
| `needs-triage`            | none                 | Triage       | Maintainer needs to evaluate this issue  |
| `needs-info`              | `needs-info`         | Backlog      | Waiting on reporter for more information |
| `ready-for-agent`         | `Sandcastle`         | Todo         | Fully specified, ready for an AFK agent  |
| `ready-for-human`         | `ready-for-human`    | Todo         | Requires human implementation            |
| `wontfix`                 | `wontfix`            | Canceled     | Will not be actioned                     |

When a skill applies a role, set both the label and the state from this table. Never create a `needs-triage` label. Specs are the exception: they get `spec` (see `issue-tracker.md`).

An issue has one triage role at a time: remove the old role's label before adding the new one. Moving to Triage means removing every role label, above all `Sandcastle`, because Sandcastle would still run an issue in Triage. When a skill looks for unlabeled (never triaged) issues, skip any in Triage: those are `needs-triage`. Do not apply BAZ's own `ready-for-agent` label here; Sandcastle ignores it.

Category roles: `bug` is `Bug`; `enhancement` is `Feature` for new behaviour or `Improvement` for a change to existing behaviour.
