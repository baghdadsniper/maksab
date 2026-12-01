# Analysis

Read-only comparison of `spec.md`, `plan.md`, and `tasks.md` against the code on 1 December 2026. The `specify` CLI is not installed, so this file is the analyze step.

## Verdict against the spec

The site is not ready for a production launch. The build is healthy. The public claims and the legal identity are not.

## Conflicts

- **Spec: real email and social profiles.** Code: `hello@your-domain.com` in `src/config/whatsapp.ts`, and Instagram, X, LinkedIn, TikTok, and Snapchat homepage URLs in `src/components/FooterSection.tsx`.
- **Spec: real case studies and KPIs, or those sections removed.** Code: four sample projects and three placeholder KPIs in `src/i18n/dictionary.ts`, including the words Placeholder and Sample in the English UI.
- **Spec: legal name, address, register, and a privacy notice.** Code: none of those pages or footer lines exist. City names are not an address.
- **Spec: headline and logo do not overlap.** Browser pass: Arabic desktop hero places the headline and buttons on the yellow mark. English desktop and both phone languages passed.
- **Spec: sitemap, robots, canonical, hreflang, Open Graph image.** Code: `index.html` has a title, description, and `og:title` / `og:description` only. No `og:image`, no `robots.txt`, no `sitemap.xml`.

## Consistent

- Typecheck, eight logic tests, and `npm run build` pass. `dist/` is static. No API key is in the bundle.
- Language toggle sets `lang` and `dir` in both directions. WhatsApp links use `https://wa.me/201090711831` and open a new tab.
- English and Arabic dictionary keys match. The gap is hardcoded English in `src/components/ServicePreviews.tsx`, not a missing dictionary side.
- Tasks do not claim this work is done. The plan's GitHub Pages URL matches the signed-in account `baghdadsniper`.

## Unresolved

The licence country is unknown, so the exact register line (Saudi commercial register versus a UAE licensing authority) cannot be chosen here. Qatar, Kuwait, Bahrain, and Oman were not checked. This is not a legal opinion.
