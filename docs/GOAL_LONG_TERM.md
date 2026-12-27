# Long-term Goal

## Outcome

Provide a dependable code navigation tool that lets a user inspect Python file metadata and import relationships, then retrieve allowed file contents through the FastAPI backend and Next.js frontend. The repository purpose and current API surface are described in [README.md](../README.md), implemented by the backend file endpoints and service, and exercised by the backend endpoint tests.

## Dependencies

- The backend's file discovery and content service must remain the source of file data and path-safety decisions.
- The API response models and endpoint behavior must remain usable by the frontend.
- Docker Compose is the documented integrated development and backend test environment.

## Evidence and revision criteria

- Use `backend/tests/test_api_endpoints.py` and the corresponding service tests to verify API behavior and security boundaries.
- Use the repository CI workflow and Docker Compose configuration as the integration contract; update this plan when the product purpose or supported interfaces change.
- Current short-term work is tracked in [ORDER.md](../ORDER.md), with its executable item in [GOAL.md](../GOAL.md) and state in [MILESTONES.md](../MILESTONES.md).
