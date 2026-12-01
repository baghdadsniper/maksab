# Plan: how this site is built

## Stack

Vite 8, React 19, TypeScript, and Tailwind. There is no router. Sections are one page with hash links. Copy lives in `src/i18n/dictionary.ts`. Contact lives in `src/config/whatsapp.ts`.

## Hosting

`npm run build` writes static files to `dist/`. No Node server is required. The preview host is GitHub Pages for `baghdadsniper/maksab`, at `https://baghdadsniper.github.io/maksab/`. The production build sets Vite `base` to `/maksab/` only when `GITHUB_PAGES=true`. Local dev stays at `/`.

`maksab.github.io` needs a GitHub user or organization named `maksab`. The signed-in account is `baghdadsniper`, so that hostname is not this launch.

## Not in this plan

Replacing placeholder clients, writing the privacy notice, and fixing the Arabic desktop hero are owner and follow-up work. This plan records them. It does not implement them.
