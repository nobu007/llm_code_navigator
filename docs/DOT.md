# Worker Guidance

## Refactoring procedure

Start with the one ready item in [GOAL.md](../GOAL.md) and [MILESTONES.md](../MILESTONES.md), and use [EVAL.md](../EVAL.md) for acceptance. Preserve the repository's purpose in [PURPOSE.md](../PURPOSE.md), the existing bounded-work and stop rules in [LOOP.md](../LOOP.md), and the actual trigger description in [AUTOMATION.md](../AUTOMATION.md).

### Current example: file API error response

- Change site: `backend/app/api/endpoints/files.py` and `backend/tests/test_api_endpoints.py`.
- Concrete edit: return the existing tests' `error` JSON field consistently for service failures and file-content exceptions.
- Invariant: retain each current HTTP status and keep `get_file_content` path validation authoritative; do not expose contents outside the configured backend directory.
- Consumer: callers of `/api/files/files_info` and `/api/files/file_content/{full_path}`, including the frontend.
- Focused verification: `docker compose run --rm --entrypoint python backend -m unittest discover -s tests -p test_api_endpoints.py`.
- Expected result: endpoint tests pass with the asserted status, `error` field, and message for service, missing-file, access-denied, traversal, extension, and decoding cases.

Keep a change scoped to its milestone. Verify links and affected behavior, then report evidence and remaining limits. Use the configured TAS route for code or document changes; do not treat a local commit as the handoff.
