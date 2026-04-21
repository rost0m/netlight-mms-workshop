---
name: updating-documentation
description: "Use when documentation needs synchronization with codebase changes, verifying documentation accuracy, or performing documentation maintenance. Use for: syncing README, updating API docs, fixing outdated config tables, checking docs after months of development, selective doc updates by scope (api, config, architecture, ops, qa, dev)."
argument-hint: "--scope=api | --scope=config | --scope=architecture | --scope=ops | --scope=qa | --scope=dev | --since='3 months ago'"
---

# Updating Documentation

Keep documentation synchronized with code through systematic analysis, verification, and concise updates.

## When to Use

- Documentation is out of sync after months of development
- API endpoints, config variables, or schemas have changed
- Selective update needed for one area (`--scope=api`, etc.)
- Verifying docs are accurate before a release

## Arguments

| Argument | Description | Default |
|----------|-------------|---------|
| `--scope=<category>` | Limit to one category: `api`, `config`, `architecture`, `data`, `ops`, `qa`, `dev` | all |
| `--since=<date>` | Git history window for priority scoring | `3 months ago` |

## Procedure

### Phase 1 — Initialize

1. Parse scope from arguments (full update or selective)
2. Analyze git history to prioritize:
   ```bash
   git log --since="3 months ago" --name-only --pretty=format:""
   ```
   - **HIGH** (>10 changes): Full review required
   - **MEDIUM** (5–10 changes): Quick verification
   - **LOW** (<5 changes): Spot check
3. Create a working branch: `docs/update-YYYY-MM-DD`
4. Scan `docs/` for markdown files; categorize as code-derived or manual/strategic

### Phase 2 — Discover Current Code State

Run targeted searches based on scope. Extract the ground truth from code, not assumptions.

| Scope | Search Patterns | Extract |
|-------|----------------|---------|
| `api` | `**/routes/**`, `**/controllers/**`, `**/*router*` | HTTP methods, paths, params, response types |
| `config` | `**/.env*`, `**/config.*`, `**/settings.*` | Variable names, defaults, types, required vs optional |
| `architecture` | Module/folder structure, service classes | Module names, responsibilities, dependencies |
| `data` | `**/models.*`, `**/schema.*`, `**/entities/**` | Tables, columns, relationships, indexes |
| `ops` | `**/*.yml` (CI/CD), `**/*.tf`, `**/docker-compose*` | Resources, endpoints, deployment steps |

Compile a **code state snapshot** — structured data representing current truth.

### Phase 3 — Review Documentation

For each in-scope documentation file:

1. **Identify section types:**
   - *Code-derived* (safe to update): endpoint listings, config tables, schema definitions, module descriptions
   - *Manual/strategic* (never modify): roadmaps, ADRs, team processes, meeting notes, design rationale

2. **Detect discrepancies** against the code state snapshot:
   - Missing items (new endpoints, new env vars not documented)
   - Outdated values (parameter names, types, defaults changed)
   - Deprecated entries (removed from code but still documented)

3. **Generate updates:**
   - Maintain existing section structure and style
   - Use active voice and imperative mood
   - Fence code blocks with language identifiers
   - Update `Last Updated: YYYY-MM-DD` in frontmatter

### Phase 4 — Verify Accuracy (Cross-Reference Check)

Re-read the relevant code files independently and validate every technical claim:

- [ ] Every discovered endpoint is documented with correct path, method, and params
- [ ] Config variable names and defaults match code exactly
- [ ] Schema tables/columns match ORM models
- [ ] Module names reflect actual folder structure
- [ ] No references to deleted/renamed things

If discrepancies found: fix and re-verify (max 2 retries). If unresolvable, add `<!-- TODO: Verify - [details] -->` and flag in summary.

### Phase 5 — Conciseness Review

Check each updated section:

- [ ] No section over 100 lines without subsections
- [ ] No repeated information from other docs
- [ ] Max 3 examples per concept
- [ ] No obvious/self-explanatory content
- [ ] Tables used for structured data instead of prose paragraphs

Target: Verbosity ≥ 3/5, Clarity ≥ 3/5. Condense and retry if below threshold.

### Phase 6 — Apply and Summarize

1. Write all verified changes to files
2. Update `Last Updated` timestamps
3. Commit with message:
   ```
   docs: update documentation [YYYY-MM-DD]

   Scope: [full | selective: <categories>]
   Git analysis: last [N months]

   - Updated [what] in [file]
   - Added [what] in [file]
   - Corrected [what] in [file]
   ```
4. Report to user:
   - Files updated and key changes
   - Sections flagged for human review
   - Verification results

## What to Preserve (Never Touch)

- `product/` — roadmaps and strategy
- `process/` — team agreements and definitions of done
- Architecture rationale in ADRs
- `team/` — who-is-who, org docs
- Meeting notes

## Common Pitfalls

- **Don't guess** — always re-read the source file before updating its docs
- **Don't over-document** — no implementation details that change frequently
- **Don't skip verification** — catching one factual error justifies the extra step
- **Don't modify strategic content** — even if it seems outdated, flag it instead
