# Launch the existing MAKSAB site

## What this is

A public, bilingual page for MAKSAB Digital Services. Visitors in the Gulf can read the offer in English or Arabic, see real work, and start a conversation on WhatsApp or email. It is the site already in this repository, not a new product.

## What must be true at launch

- The page builds to static files and loads without a console error.
- English and Arabic both render, and the direction switches with the language.
- The headline, the call to action, and the logo do not cover each other.
- WhatsApp opens the agency number. Email opens a real inbox on the agency domain.
- Social links go to MAKSAB profiles, or those links are absent.
- Case studies and KPI figures are audited client results, or those sections are removed.
- The footer states the legal name, address, and register or licence details supplied by the owner.
- A privacy notice is reachable before a visitor sends a name or phone number through WhatsApp or email.
- `robots.txt`, a sitemap, a canonical URL, `hreflang` for `ar` and `en`, and an Open Graph image exist once a domain exists.
- The client bundle contains no API key.

## What is already true

- The offer, manifesto, services, and process copy are agency-authored in both languages.
- A WhatsApp number is wired through `wa.me`.
- `npm run lint`, the eight logic tests, and `npm run build` pass. `dist/` is static and contains no Gemini or Express code.
