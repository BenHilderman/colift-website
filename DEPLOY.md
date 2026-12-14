# CoLift website deployment

This is a static HTML/CSS/JS site. It has no dependency install or application build step.

## Production

- Public domain: `https://colift.fit/`.
- Source: `BenHilderman/colift-website`, branch `main`.
- Cloudflare Workers Builds is connected to the repository. Preserve the service name and assets configuration in `wrangler.jsonc`.
- GitHub Pages also builds `main` at the repository root. Preserve `CNAME`, `.nojekyll`, the universal-link files and existing invite paths.
- Commit and push validated changes to `main`. Inspect the `Workers Builds: colift-website` check, then verify the live domain and its referenced assets. A successful GitHub Pages mirror alone does not verify the custom-domain deployment.

## Local review

Run `python3 -m http.server 8802 --bind 127.0.0.1` from the repository root.

Review the homepage at phone and desktop widths, screenshot enlargement, FAQ controls and download links. Check `/i/` with a valid replay payload and with untrusted display text; input must remain text, not HTML. Check support and legal links. No waitlist submission, account creation or purchase is needed for QA.

## Content and assets

- `index.html`, `waitlist.css` and `waitlist.js`: current January campaign homepage, signup flow and screenshot enlargement.
- `styles.css`: shared styling retained for support, legal and invite pages.
- `app.js`: App Store/campaign links, existing invite-page compatibility and auth-return cleanup; homepage screenshot dialog.
- `assets/screens/2026-12-14/`: unchanged fresh local app captures. Local preview and sample content are labelled; these do not verify the distributed app.
- `_handoff/screenshot-provenance-20261214.json`: current screenshot and authentic founder-photo provenance and asset hashes.
- `_handoff/website-preview-20261214.html`: source layout for the current social preview.
- `assets/website-preview-20261214.jpg`: versioned Open Graph image.

## Availability and data

The public App Store app is already available for iPhone. The homepage email form collects January movement campaign updates, not early access to an unavailable app. January 1 is a campaign kickoff, not a claimed app or feature release date. The existing signup endpoint and data fields are preserved.

Current distributed video-import availability and eligibility are not established by local previews. Copy leads with workout instructions and the required review step, and makes no promise of a particular platform import, future release or new subscription purchase. This site update does not publish the app, enable backend flags or change subscription products.

Keep privacy, terms, deletion and safety links intact. The marketing update adds no advertising SDK, visitor tracking or email collection.
