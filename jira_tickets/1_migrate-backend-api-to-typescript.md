# [TICKET] Migrate Backend API from JavaScript to TypeScript

**Project:** MMS Workshop
**Issue Type:** Task
**Priority:** Medium
**Component:** Backend / API
**Labels:** `typescript`, `migration`, `tech-debt`

---

## Summary

Migrate the NestJS backend API (`/api`) from JavaScript (Babel-compiled) to TypeScript, aligning it with the frontend which already uses TypeScript.

---

## Background

The frontend (`/my-project`) is a Next.js 16 app written entirely in TypeScript. The backend (`/api`) is a NestJS 10 app written in **JavaScript**, using Babel for transpilation and decorator support. This inconsistency introduces friction for developers working across both layers — type contracts cannot be shared, IDE support is weaker, and bugs that TypeScript would catch at compile time are only discovered at runtime.

NestJS is designed and documented as a TypeScript-first framework. Running it on JavaScript is a non-standard setup that trades away most of the framework's core value proposition.

---

## Goals

- Replace the Babel build toolchain with the TypeScript compiler (`tsc`)
- Convert all 5 source files from `.js` to `.ts` with proper type annotations
- Add a `tsconfig.json` appropriate for NestJS
- Introduce DTOs and interfaces to type API contracts (product shape, request/response)
- Ensure `start:dev`, `build`, and `start:prod` scripts continue to work after migration
- Maintain 100% feature parity — no endpoints, behaviors, or error handling should change

---

## Scope

### Files to migrate (5 files in `api/src/`):

| File | Notes |
|---|---|
| `main.js` | Bootstrap — straightforward |
| `app.module.js` | Root module — straightforward |
| `products/products.module.js` | Module wiring — straightforward |
| `products/products.controller.js` | Add return types and param types |
| `products/products.service.js` | Define `Product` interface/class; type the mock data array |

### New files to add:

- `tsconfig.json` — NestJS-standard TypeScript config
- `src/products/dto/product.dto.ts` — typed product shape (optional but recommended)

### Toolchain changes:

**Remove:**
- `@babel/cli`
- `@babel/core`
- `@babel/node`
- `@babel/plugin-proposal-decorators`
- `@babel/plugin-transform-class-properties`
- `@babel/preset-env`
- `.babelrc`

**Add:**
- `typescript`
- `@nestjs/cli`
- `ts-node`
- `@types/node`
- `@types/express`

Update `package.json` scripts to use `nest build` / `ts-node`.

---

## Out of Scope

- Introducing a database or replacing mock data
- Adding new endpoints or business logic
- Authentication, validation pipes, or other new features

---

## Acceptance Criteria

- [ ] All source files are `.ts` with no implicit `any`
- [ ] `npm run build` compiles successfully with `tsc` (no Babel)
- [ ] `npm run start:dev` runs the server without errors
- [ ] `GET /products` and `GET /products/:id` return the same responses as before
- [ ] A `Product` type/interface is defined and used consistently in the service and controller
- [ ] `.babelrc` and all Babel devDependencies are removed
- [ ] `tsconfig.json` is present and valid

---

## Notes for Implementer

The existing `.cursor/rules/typescript.mdc` file contains TypeScript conventions — follow those rules when writing the migrated code. NestJS decorators require `"experimentalDecorators": true` and `"emitDecoratorMetadata": true` in `tsconfig.json`.
