# Change notes

## Unreleased

### Chat response handling

- Only exact, standalone text requests matching a bundled example and its model may receive a shared answer. Search requests, attachments and conversation history go to the adapter.
- The chat route no longer stores generated answers for reuse across conversations. Repeated requests may therefore increase provider usage. Example answers retain `cached: true` and add `source: "example"`.
- Removed query logging from example lookup and raw error messages from the chat route.

### Developer tools

- Added a provider-free routing demo and regression tests including Hindi and Marathi variants.
- Added contributor instructions and a review checklist.

### Open work

- Make example and fallback provenance visible in the chat UI.
- Evaluate source attribution against a reviewed set of public judgments before making accuracy claims.
