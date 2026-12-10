# Custom Headless CMS

React 18 + TypeScript (Vite) frontend that renders pages from JSON blocks (`src/data/data.json`).

## Tests

```bash
npm install
npm test
```

## Docker

```bash
docker compose up --build
```

The app is available at http://localhost:3000.

## How `PageBuilder` handles unknown block types

`PageBuilder` looks up each block's `tipo` in the `COMPONENT_MAP` registry (`hero`, `features`, `pricing`).

- If the `tipo` is not registered (for example `slider`), it emits a `console.warn` and skips the block; in development (`import.meta.env.DEV`) it also shows a discreet notice. The rest of the page renders normally.
- Each block is wrapped in a `BlockErrorBoundary`, so if a component crashes because of invalid props, only that block is isolated and the others keep working.



https://github.com/user-attachments/assets/194e1d8a-b616-4bcd-90da-cedf190cbc77

