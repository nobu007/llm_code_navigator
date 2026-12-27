# Milestones

### Work api-error-envelope
Status: ready
Task: Align `/api/files/files_info` and `/api/files/file_content/{full_path}` error responses with the existing endpoint tests' `{"error": ...}` envelope while preserving the current HTTP status codes and safe path-denial behavior.
Acceptance: Focused backend endpoint tests pass for service failure, missing file, denied path, traversal, invalid extension, and decoding failure; each response retains its expected status and exposes an `error` field with the asserted message.
