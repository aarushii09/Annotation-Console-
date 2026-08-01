# Technical Decisions

## State Management
Used Redux Toolkit with createEntityAdapter for normalized task storage and efficient updates.

## Search, Filter & Sort
Implemented with memoized selectors using createSelector to reduce unnecessary recalculations.

## WebSocket
Integrated WebSocket updates to keep task data synchronized in real time.

## Streaming
Used Server-Sent Events for incremental markdown summaries and rendered them safely with react-markdown and rehype-sanitize.

## Offline Support
Cached task data using localforage (IndexedDB) so the application can display previously fetched data if the API is unavailable.

## Performance
Normalized Redux state, memoized selectors, immutable updates, and component-level optimization reduce unnecessary re-renders.