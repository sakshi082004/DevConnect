# Test report and checklist
Status: NOT EXECUTED. npm offline installation failed because concurrently was not in cache. There is no verified build, database integration run, or production deployment. Included Vitest pagination unit tests and Jest static source contract checks are not substitutes for API integration tests.

| Manual case | Expected outcome | Status |
|---|---|---|
| Register and log in | Session and dashboard | Pending |
| Wrong password | 401 | Pending |
| Duplicate email | 409 | Pending |
| Update profile and projects | Persist after refresh | Pending |
| Search with filters | Matching paginated users | Pending |
| Two accounts connect | Incoming request, accept | Pending |
| Endorse before acceptance | 403 | Pending |
| Endorse after acceptance | Count and notification | Pending |
| Duplicate endorsement | 409 | Pending |
| Other user edits project | No unauthorized update | Pending |
| Markdown article | Render and syntax highlight | Pending |
| Avatar upload | Optimized image, URL saved | Pending credentials |
| GitHub login | OAuth callback and session | Pending credentials |
| Mobile view | Responsive layout | Pending |
| Production cookies/socket | Session and real-time alerts | Pending deployment |
