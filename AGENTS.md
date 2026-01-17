# AGENTS.md

## Scope
- This file applies to the entire repository.
- Follow instructions in this file for all code changes.

## Project Summary
- Next.js 16 app router project written in TypeScript.
- Uses React 19, Supabase (SSR + client), Zod for validation.
- Styling uses Tailwind CSS v4 via `@import "tailwindcss"`.

## Package Manager
- Prefer `pnpm` (repo includes `pnpm-lock.yaml`).
- If you must use another tool, keep lockfiles unchanged.

## Core Commands
- Install: `pnpm install`
- Dev server: `pnpm dev` (Next.js on `http://localhost:3000`).
- Build: `pnpm build`
- Start: `pnpm start`
- Lint: `pnpm lint`

## Tests
- No test runner is configured yet.
- Do not invent test commands; call out that tests are missing.
- If adding tests in the future, update this file.

## Single Test Guidance
- Not available yet (no test framework configured).
- If a test framework is added, document the exact single-test command.

## Linting & Formatting
- ESLint config: `eslint.config.mjs` (Next.js core-web-vitals + TS rules).
- Prettier config: `.prettierrc` with `singleQuote: true`.
- Formatting is Prettier-default otherwise (2-space indent, semicolons).
- Keep formatting consistent with existing files when Prettier isn’t applied.

## TypeScript & Module Resolution
- `tsconfig.json` uses `strict: true`.
- Module resolution is `bundler` with `esnext` modules.
- Use path alias `@/*` for root imports (preferred over long relative paths).
- Prefer `import type` for type-only imports.
- Avoid `any`; keep types explicit and narrow.

## React & Next.js Conventions
- App router under `app/` with route groups like `(auth)` and `(landing)`.
- Mark client components with `'use client';` at the top.
- Server actions are marked `'use server';` and live in `app/actions`.
- Avoid client hooks in server components; keep boundaries clear.
- Use `next/navigation` for router actions in client components.

## Imports
- Group imports logically: external, then internal (`@/`), then relative.
- Keep import lists concise; avoid unused imports.
- Prefer named imports for components and utilities.

## Naming Conventions
- Components: `PascalCase` (e.g., `FormInput`, `SignOutButton`).
- Files: `PascalCase` for components, `kebab-case` for route folders.
- Functions/variables: `camelCase`.
- Types/interfaces: `PascalCase`.
- Constants: `camelCase` unless truly constant (`UPPER_SNAKE_CASE`).

## Error Handling & Responses
- Server actions return structured responses (see `ActionResponse`).
- Use Zod schemas for form validation and `z.treeifyError` for errors.
- Prefer explicit error messages for user-facing validation issues.
- On server errors, return `{ success: false, message, errors }`.
- Avoid throwing raw errors from server actions to UI.

## Supabase Patterns
- Server: `lib/supabase/server.ts` with `createServerClient`.
- Client: `lib/supabase/client.ts` with `createBrowserClient`.
- Keep auth/session logic centralized; avoid global server clients.
- Respect comments in `lib/supabase/proxy.ts` about session handling.

## Styling & Tailwind
- Tailwind is configured via `@import "tailwindcss"` in `app/globals.css`.
- Use design tokens from `@theme` for colors and typography.
- Favor utility classes over custom CSS unless necessary.
- Keep className strings readable; wrap long lines as needed.

## Accessibility & UX
- Ensure form inputs are labeled or have clear placeholders.
- Provide error messages near fields; use semantic elements when possible.
- Buttons should have `type` set explicitly (`button` vs `submit`).

## Environment & Secrets
- Supabase keys are read from `process.env.NEXT_PUBLIC_*`.
- Never hardcode secrets or add `.env` files to git.
- `.env*` is ignored by default in `.gitignore`.

## File Organization
- `app/` contains routes and UI.
- `app/components/` contains reusable UI pieces.
- `app/actions/` contains server actions.
- `lib/` contains shared utilities (Supabase clients).

## Documentation & Comments
- Avoid adding comments unless they clarify non-obvious logic.
- Keep README changes minimal unless requested.

## Cursor/Copilot Rules
- No `.cursor/rules/`, `.cursorrules`, or `.github/copilot-instructions.md` found.
- If added in the future, update this file with their guidance.

## When Updating This File
- Keep it concise and task-focused.
- Ensure build/lint/test commands are accurate.
- Update the “Single Test Guidance” section if tests are introduced.
