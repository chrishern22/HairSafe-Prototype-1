# HairSafe — Workspace Rules

## 1. Naming conventions

### Files and folders
| Item | Convention | Example |
| --- | --- | --- |
| React components | `PascalCase.jsx`, one component per file | `StylistCard.jsx` |
| Hooks | `camelCase`, prefixed `use` | `useStylists.js` |
| Other JS modules | `camelCase.js` | `formatPrice.js` |
| Folders | `kebab-case` | `filter-bar/` |
| Tests | same name + `.test.js(x)` next to source | `StylistCard.test.jsx` |
| Express routes | plural resource nouns | `routes/stylists.js` |
| SQL migrations | `YYYYMMDDHHMMSS_snake_description.sql` | `20261117000000_initial_schema.sql` |
| Docs | `UPPER_SNAKE.md` | `SITE_MAP.md` |

### Code
- Variables/functions: `camelCase`. Components/classes: `PascalCase`. Constants: `UPPER_SNAKE_CASE`.
- Database: `snake_case` tables/columns; plural table names; FKs are `<singular>_id`.
- API: lowercase plural paths (`/api/stylists/:id`); query params and JSON fields `camelCase`. API maps `snake_case` columns → `camelCase` JSON.
- Environment variables: `UPPER_SNAKE_CASE`; client-exposed vars must start with `VITE_`.

## 2. Commit messages

[Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <short imperative summary>

Refs: T-20, US-01
```

- **type:** `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `build`, `ci`
- **scope:** `client`, `api`, `db`, `docs`, `ci` (or a feature area)
- One logical change per commit. **Never** commit `.env` files, secrets, or build output.

## 3. Branching

Lightweight GitHub Flow with a `develop` integration branch:

| Branch | Purpose |
| --- | --- |
| `main` | Production-ready; changes only via PR from `develop` or `hotfix/*` |
| `develop` | Integration of completed features; PRs only, CI must pass |
| `feature/T-<id>-<desc>` | New work, branched from `develop` |
| `fix/T-<id>-<desc>` | Bug fix, branched from `develop` |
| `docs/<desc>` | Documentation only |

Keep branches short-lived; delete after merge; tag releases `vX.Y.Z` on `main`.

## 4. Pull request and review process

1. **Open a PR** from your branch into `develop` (or `main` for hotfixes/releases).
2. **Title** follows the commit format: `feat(client): add price filter (T-31)`.
3. **Description** includes what changed and why, the task/story refs (`Refs: T-31, US-03`), screenshots for UI changes, and a checklist confirming acceptance criteria from TASKS.md are met.
4. **Review:** at least one teammate reviews before merge. Reviewers check acceptance criteria, the privacy guardrails in §5, and that no `.env`/secrets/build output is committed.
5. **Merge:** squash-merge after approval and green CI; delete the branch.
6. Small doc-only changes may be committed directly to `develop` if no reviewer is available; everything else goes through a PR.

## 5. Privacy guardrails (project-specific)

- **Never** add payment fields, card data, or financial info to any table or API.
- New user-data fields need a reason tied to a user story (US-08 spirit).
- Booking always links out to the stylist's own platform — do not build checkout.
