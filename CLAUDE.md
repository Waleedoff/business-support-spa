# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start          # dev server
npm run build      # production build
npm test           # run tests (watch mode)
npm test -- --watchAll=false --testPathPattern=<file>  # run a single test file
npm run precommit  # prettier + eslint auto-fix (also runs via pre-commit hook)
```

Commits must follow [Conventional Commits](https://www.conventionalcommits.org/) — enforced by commitlint via the `commit-msg` hook.

## Architecture

### Layer pattern: Pages → Containers → Components

- **`src/pages/`** — Route-level components, named `<name>-page.tsx`. Thin wrappers that render a container.
- **`src/containers/`** — Business logic and state live here, named `<name>-container.tsx`. Pages own a single container.
- **`src/components/`** — Pure/presentational UI components shared across containers.

All three layers are split by role: `checker/`, `maker/`, and `common/`.

### Role separation: checker vs maker

The app has two user roles defined in `PermissionsEnum` (`src/core/enums/BusinessSupport.enum.ts`):

- **Checker** — regular user-facing pages (`src/pages/checker/`)
- **Maker** — admin pages (`src/pages/maker/`). Every maker page must be wrapped with an `<Admin>` component.

### Routing

Routes are defined in `src/app-routes.tsx` using React Router v6 with `React.lazy` + `Suspense` for code splitting. All route paths are centralized in `src/app.paths.tsx` via a singleton `AppRoutes` class — always use `appRoutesObj` methods for paths and URLs, never hardcode strings.

### HTTP / Data access

1. `src/core/configs/axios.config.tsx` — Axios instance with request/response interceptors (auth token attachment goes in the request interceptor).
2. `src/core/data-access/http.service.ts` — `makeRequest()` wraps all HTTP calls; base URLs come from env vars (`REACT_APP_BACKEND_URL`, `REACT_APP_BS_USERS_SERVICES_LINK`, `REACT_APP_CODUURHUB_BACKEND_URL`).
3. `src/services/` — Feature-level service functions that call `makeRequest()`.
4. `src/core/https/urls.ts` — All API endpoint constants live here.

### i18n

Configured in `src/core/configs/i18n.ts`. Defaults to **Arabic** (`lng: LanguagesEnum.AR`). Translation files are at `src/core/locales/ar/translation.json` and `src/core/locales/en/translation.json`.

### Design system

Tailwind is extended with a custom palette (`primary`, `secondary`, `danger`, `success`, `warning`, `accent`, `muted`) and custom breakpoints (`mobile`, `tablet`, `laptop`, `largeLaptop`, `desktop`). The safelist pattern in `tailwind.config.js` ensures dynamic color class names are not purged.

UI components accept `ColorsEnum`, `VariantsEnum`, and `SizesEnum` props (from `src/core/enums/BusinessSupport.enum.ts`). Always use these enums rather than raw strings.

### Import conventions

- Use absolute imports with the `src/` prefix (e.g., `import { Button } from "src/components/common/Button"`).
- ESLint enforces import grouping with blank lines between: builtins → external packages → internal (`src/`). Run `npm run precommit` to auto-fix ordering.
- `no-console` is an ESLint error — use proper error handling instead of `console.log/error`.
