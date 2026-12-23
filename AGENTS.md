# Visit Home Frontend Guidelines

## Tech Stack & Runtime Info

- **Framework / Language:** Next.js `15.2.0` (App Router), React `19`, **plain JavaScript** (no TypeScript syntax, no Nuxt `#app` / `import.meta.client`, no `humps`).
- **Styling / Forms / HTTP:** Tailwind CSS `v4`, DaisyUI `v5`, Formik + Yup, Axios, Firebase Web SDK `v11`.
- **Dev Port:** `3001` (`npm run dev` runs `next dev -p 3001`).
- **Path Aliases (`jsconfig.json`):** `baseUrl: "src"` (`services/...`, `contexts/...`, `utils/...`, `configs/...`, `@/*`, `@components*`).

## Architecture & Directory Conventions

- `src/utils/Auth.js` — In-memory Access Token store (`getAccessToken`, `setAccessToken`, `clearAccessToken`). **Never** store JWT access tokens in `localStorage` or `sessionStorage`.
- `src/services/api.js` — Shared Axios instance configured with `API_BASE_URL` (`NEXT_PUBLIC_BASE_URL`, fallback `http://localhost:2003/api/v1`) and `withCredentials: true`.
- `src/services/Interceptors.js` — Request/response interceptors:
  - Attaches `Authorization: Bearer <accessToken>` automatically when present.
  - Uses single-flight `refreshSession(baseURL)` on `401` so concurrent requests share one `POST /api/v1/auth/refresh` call (preventing backend refresh-token family revocation).
  - Never auto-retries `/auth/google`, `/auth/refresh`, `/auth/login`, or `/auth/register` on `401`.
  - Normalizes errors into `{ status, message, raw }`, reading Thai messages from backend `ErrorResponse` (`error.response.data.error`).
- `src/services/provider/*.service.js` — Domain API service modules importing `../api`.
- `src/configs/firebase.config.js` — Initialize Firebase with `getApps().length ? getApp() : initializeApp(firebaseConfig)` to avoid duplicate-app errors on Fast Refresh.
- `src/contexts/auth.context.jsx` — Auth state (`user`, `isLoading`, `isLoggingIn`, `authError`, `clearAuthError`, `GoogleLogin`, `register`, `logout`, `refreshProfile`).
  - Session source of truth is the backend (`HttpOnly` `refresh_token` cookie + in-memory `access_token`), not Firebase `onAuthStateChanged`.
  - On mount: restore session via `AuthService.refreshToken()` -> `AuthService.getMe()`.
- `src/assets/css/fonts.css` — Font imports (`Noto Sans Thai`); must remain the first `@import` in `src/app/globals.css`.
- `src/assets/css/main.css` — Tailwind CSS v4 `@theme` Deep Navy tokens (`navy-950`–`navy-600`), synchronized DaisyUI v5 custom themes (`visithome-light` default, `visithome-dark` with `prefersdark: true`, built-in themes disabled via `themes: false`), and dark-aware shared classes (`.btn-scc`, `.btn-warn`, `.btn-danger`, `.btn-prev-next`, `.btn-login`).
- `src/app/globals.css` — Entry stylesheet with strict `@import` order (`fonts.css` -> `tailwindcss` -> `main.css`); never place `@plugin` before `@import`.
- `src/themes/VisitHomeRework.theme.js` — Central palette registry (`VISIT_HOME_THEME`) and static Tailwind class presets (`THEME_CLASSES`).

## Backend API & UI Guardrails

- Backend response envelopes: Success `{ success: true, message, data }`; Error `{ success: false, error }`.
- Backend `user.role` is a **lowercase string** (`"admin"`, `"teacher"`, `"student"`) directly on `user.role` (normalize with `.toLowerCase()`).
- Always keep client providers (`<AuthProvider>`) inside `<body>` in `src/app/layout.js` to avoid React 19 / Next.js 15 hydration issues.
- User-facing validation and error messages must be in Thai.
- Never commit `.env` or Firebase secrets; update `ProjectVisitHome/.env.example` whenever adding new `NEXT_PUBLIC_*` environment variables.
- Keep `http://localhost:3001` listed in `backend/.env` (`CORS_ALLOWED_ORIGINS`) so credentialed requests (`withCredentials: true`) and `HttpOnly` cookies work in local dev.
- **System Dark/Light Theme (Deep Navy):** Style all new pages, cards, tables, forms, and modals using Tailwind `dark:` utilities paired with the Deep Navy scale (`dark:bg-navy-950` canvas, `dark:bg-navy-900` chrome/table head, `dark:bg-navy-850` cards/modals, `dark:bg-navy-800` inputs/hover rows, `dark:border-navy-700` borders, `dark:text-slate-100`/`300`/`400` text). Never use pitch black (`#000`), flat gray dark surfaces (`gray-*`/`neutral-*`), or re-enable DaisyUI's default gray `dark` theme.
- **No Unpaired Light Colors:** Never add hardcoded light-only classes (`bg-white`, `bg-gray-*`, `bg-amber-100`, `text-gray-*`, `border-gray-*`, `bg-neutral_content`, `bg-red-400`, `bg-green-400`, `text-red-600`) without an explicit `dark:` counterpart (e.g., required `*` uses `text-red-600 dark:text-rose-400`).
