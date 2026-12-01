# TASK

Merge the following branches into the current branch:

{{BRANCHES}}

For each branch:

1. Run `git merge <branch> --no-edit`
2. If there are merge conflicts, resolve them intelligently by reading both sides and choosing the correct resolution
3. After resolving conflicts, run `npm run typecheck` and `npm run test` to verify everything works
4. If tests fail, fix the issues before proceeding to the next branch

After all branches are merged, make a single commit summarizing the merge.

# CLOSE ISSUES

For each branch that was merged, close its issue using the following command:

`curl -sS --max-time 20 https://api.linear.app/graphql -H "Authorization: $LINEAR_API_KEY" -H 'Content-Type: application/json' --data '{"query":"mutation { issueUpdate(id: \"<ID>\", input: { stateId: \"2316c29b-cfb8-4fed-9e3f-c3a36a41c82c\" }) { success issue { identifier state { name } } } }"}' | jq -e 'if .errors then error(.errors[0].message) else .data.issueUpdate | if .success then . else error("close failed") end end'`

Here are all the issues:

{{ISSUES}}

Once you've merged everything you can, output <promise>COMPLETE</promise>.
