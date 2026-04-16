# [TICKET] Add CI Pipeline for Backend — Linter and Tests

**Project:** MMS Workshop
**Issue Type:** Task
**Priority:** High
**Component:** Backend, CI/CD
**Labels:** `ci`, `linting`, `testing`, `devops`, `backend`

---

## Summary

Set up a GitHub Actions CI pipeline for the NestJS backend that runs ESLint (linter) and Jest (unit + e2e tests) on every push and pull request targeting `main`. This ensures code quality is enforced automatically and regressions are caught before merging.

---

## Background

The frontend already has a CI workflow at `my-project/.github/workflows/ci.yml` that runs typecheck, lint, and build on every PR. The backend has no equivalent — no linter is configured and no CI pipeline exists. This ticket establishes the same quality gate for the backend.

**Dependencies — this ticket should be completed after:**
1. **TypeScript migration ticket** — ESLint TypeScript rules require `.ts` source files and `tsconfig.json`
2. **Backend tests ticket** — test scripts and Jest config must exist before CI can run them

---

## Goals

- Add ESLint with TypeScript-aware rules to the backend
- Create a GitHub Actions workflow at the repo root that runs on `api/**` changes
- Run lint and tests as separate parallel jobs so failures are reported independently
- Cache `node_modules` to keep CI fast

---

## Scope

### 1. ESLint Setup

**Install dependencies:**

```bash
npm install --save-dev eslint @eslint/js @typescript-eslint/eslint-plugin @typescript-eslint/parser eslint-plugin-prettier prettier
```

**`api/eslint.config.mjs`:**

```js
import eslint from '@eslint/js';
import tseslint from '@typescript-eslint/eslint-plugin';
import tsparser from '@typescript-eslint/parser';

export default [
  eslint.configs.recommended,
  {
    files: ['src/**/*.ts'],
    languageOptions: {
      parser: tsparser,
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: { '@typescript-eslint': tseslint },
    rules: {
      ...tseslint.configs.recommended.rules,
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/explicit-function-return-type': 'warn',
      'no-console': 'warn',
    },
  },
  {
    ignores: ['dist/**', 'coverage/**', 'node_modules/**'],
  },
];
```

**`api/.prettierrc`:**

```json
{
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 100
}
```

**Add scripts to `api/package.json`:**

```json
"lint": "eslint .",
"lint:fix": "eslint . --fix",
"format": "prettier --write \"src/**/*.ts\""
```

---

### 2. GitHub Actions Workflow

**File:** `.github/workflows/api-ci.yml` (at the repository root, not inside `api/`)

```yaml
name: API CI

on:
  push:
    branches: [main]
    paths:
      - 'api/**'
      - '.github/workflows/api-ci.yml'
  pull_request:
    branches: [main]
    paths:
      - 'api/**'
      - '.github/workflows/api-ci.yml'

defaults:
  run:
    working-directory: api

jobs:
  lint:
    name: Lint
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: 'npm'
          cache-dependency-path: api/package-lock.json

      - name: Install dependencies
        run: npm ci

      - name: Run linter
        run: npm run lint

  test:
    name: Unit Tests
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: 'npm'
          cache-dependency-path: api/package-lock.json

      - name: Install dependencies
        run: npm ci

      - name: Run unit tests
        run: npm test

      - name: Upload coverage report
        uses: actions/upload-artifact@v4
        if: always()
        with:
          name: coverage-report
          path: api/coverage/
          retention-days: 7

  e2e:
    name: E2E Tests
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: 'npm'
          cache-dependency-path: api/package-lock.json

      - name: Install dependencies
        run: npm ci

      - name: Run e2e tests
        run: npm run test:e2e
```

**Why three separate jobs:**
- `lint`, `test`, and `e2e` run in parallel — a lint failure does not block test results from appearing
- Coverage is uploaded as an artifact on every run (even failures) for inspection
- Path filtering (`paths: api/**`) ensures the workflow only triggers on backend changes, avoiding unnecessary runs when only the frontend changes

---

## Out of Scope

- Enforcing a minimum coverage threshold (can be added as a follow-up once a baseline is established)
- Deploying the backend from CI
- Frontend CI changes (already handled by `my-project/.github/workflows/ci.yml`)
- Docker or containerized test environments

---

## Acceptance Criteria

- [ ] `npm run lint` passes locally on the `api/` codebase with no errors
- [ ] `eslint.config.mjs` and `.prettierrc` are present in `api/`
- [ ] `lint`, `format`, and `lint:fix` scripts are in `api/package.json`
- [ ] `.github/workflows/api-ci.yml` exists at the repo root
- [ ] The workflow triggers on push and PR to `main` when files under `api/` change
- [ ] The workflow does **not** trigger when only frontend files change
- [ ] `lint`, `test`, and `e2e` jobs run in parallel and report independently
- [ ] A failed lint job does not prevent test results from being reported
- [ ] Coverage artifact is uploaded after the unit test job
- [ ] All three jobs pass on a clean branch

---

## Notes for Implementer

- Use `npm ci` (not `npm install`) in CI — it installs from `package-lock.json` exactly and is faster
- The `working-directory: api` default at the top of the workflow avoids repeating `working-directory` on every step
- Node 22 matches the version already used in the frontend CI workflow
- If the linter finds many pre-existing violations after setup, run `npm run lint:fix` to auto-fix what it can, then manually fix the rest before opening the PR for this ticket — do not disable rules to pass CI
- The `paths` filter uses `api/**` — make sure the workflow file path is also included in the filter (`'.github/workflows/api-ci.yml'`) so changes to the workflow itself also trigger a run
