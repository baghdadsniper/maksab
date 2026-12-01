# Tasks

These tasks are the gap between the spec and the code. They are not done. This audit does not implement them.

## Launch blockers

- [ ] Replace `hello@your-domain.com` with the live inbox, or remove the mailto until it exists.
- [ ] Replace the five social homepage URLs with real profiles, or remove them.
- [ ] Replace the four sample case studies and the placeholder partner names, or remove those sections.
- [ ] Replace the sample ROAS, lead-lift, and sprint figures, or remove the benchmarks section.
- [ ] Add the legal name, registered address, and commercial-register or licence details to the footer.
- [ ] Add a bilingual privacy notice and link it before WhatsApp and email collection.
- [ ] Fix the Arabic desktop hero so the headline and buttons do not sit on the yellow mark.

## Quality

- [ ] Add `robots.txt`, `sitemap.xml`, canonical URLs, and `hreflang` for `ar` and `en` once the public URL is final.
- [ ] Add `og:image` and `og:url`. The Twitter card is already `summary_large_image` and has no image.
- [ ] Stop shipping the four unreferenced PNGs (about 6 MB) and lazy-load the 2.1 MB work photo.
- [ ] Remove unused `@google/genai`, `express`, and `dotenv`, and the Gemini notes in the README and `.env.example`.

## Later

- [ ] Trim the seven Google font families and load Three.js only when the 3D mark is needed.
- [ ] Add a `test` script and CI for lint, test, and build.
- [ ] Move the site to `maksab.github.io` only if a GitHub account or organization with that name exists.
