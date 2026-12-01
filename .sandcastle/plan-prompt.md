# ISSUES

Here are the open issues in the repo:

<issues-json>

!`curl -sS --max-time 20 https://api.linear.app/graphql -H "Authorization: $LINEAR_API_KEY" -H 'Content-Type: application/json' --data '{"query":"{ issues(first: 100, filter: { team: { key: { eq: \"BAZ\" } }, labels: { name: { eq: \"Sandcastle\" } }, state: { type: { nin: [\"completed\", \"canceled\", \"duplicate\"] } } }) { nodes { identifier title description labels(first: 10) { nodes { name } } comments(first: 20) { nodes { body } } } } }"}' | jq -e 'if .errors then error(.errors[0].message) else [.data.issues.nodes[] | {id: .identifier, title, body: .description, labels: [.labels.nodes[].name], comments: [.comments.nodes[].body]}] end'`

</issues-json>

The list above has already been filtered to issues ready for work.

# TASK

Analyze the open issues and build a dependency graph. For each issue, determine whether it **blocks** or **is blocked by** any other open issue.

An issue B is **blocked by** issue A if:

- B requires code or infrastructure that A introduces
- B and A modify overlapping files or modules, making concurrent work likely to produce merge conflicts
- B's requirements depend on a decision or API shape that A will establish

An issue is **unblocked** if it has zero blocking dependencies on other open issues.

For each unblocked issue, assign a branch name using the exact format `sandcastle/issue-{id}` (no slug or other suffix). This must be deterministic so that re-planning the same issue always produces the same branch name and accumulated progress is preserved.

# OUTPUT

Output your plan as a JSON object wrapped in `<plan>` tags:

<plan>
{"issues": [{"id": "42", "title": "Fix auth bug", "branch": "sandcastle/issue-42"}]}
</plan>

Include only unblocked issues. If every issue is blocked, include the single highest-priority candidate (the one with the fewest or weakest dependencies).

Always emit the `<plan>` tags, even when there is nothing to do. If there are no issues to work on at all, output `<plan>{"issues": []}</plan>` so the run can exit cleanly.
