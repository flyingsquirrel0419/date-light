# Development

## Setup

Use a current Node.js 20 (20.19+) or 22 (22.12+) release for development and CI. The built dependency-free package retains its Node.js 18 runtime minimum; CI verifies its packed ESM and CommonJS entrypoints separately on Node.js 18.

```bash
git clone https://github.com/flyingsquirrel0419/date-light.git
cd date-light
npm install
```

## Scripts

```bash
npm run build          # library build: ESM + CJS + .d.ts via tsup
npm test               # vitest run
npm run test:coverage  # coverage report
npm run test:package   # verify CJS and ESM package entrypoints
npm run bench          # vitest bench
npm run typecheck      # tsc --noEmit
npm run lint           # eslint
npm run format:check   # prettier check
npm run check          # full local validation
```

## Docs Site

The docs site is built separately from the package output:

```bash
npm run docs:build
npm run docs:preview
```

Library artifacts are written to `dist/`. Site artifacts are written to `dist-docs/`.

## Release Checks

The version shown by the docs site is the source build's package version, not a statement that npm has published it. Install commands still resolve the published npm release.

Before tagging, finalize the Unreleased changelog for the version actually shipped, confirm all intended fixes are merged, and verify that the package version matches the tag.

Before publishing, CI runs:

```bash
npm run check
```

That includes package entrypoint verification so both of these work from the built package:

```typescript
require("date-light");
await import("date-light");
```
