<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

## Project rules (NDH Agency site)

- **Agency-only surfaces.** The header and the footer carry NDH Agency's own
  destinations only. Do not add an ecosystem switcher, sibling/parent-gateway
  promotion, or an Academy cross-promotion block — these were deliberately
  removed at the client's request.
- **Agency-only header nav.** Services, Case Studies, How It Works, Talent
  Network, Insights, Contact + the "Start a Project" CTA. Nothing else.
- **PWA boundary.** Use one guarded registrar and vite-plugin-pwa generateSW with dist/client output; never register in preview, dev or iframes, so saved files cannot break the editor.
- **Offline privacy.** Cache only allowlisted public HTML and static files; never account, API, payment or project responses, so private data stays out of offline storage.
- **Offline game.** Keep the color game as precached static source under public/pwa, with one shared score engine, so it opens without account access or internet.
- **Design system.** Follow the Precision Gateway system documented in
  README ("Design system"). Alternate the navy/porcelain/white band rhythm —
  this project is intentionally _not_ an all-dark theme.
- **No fabricated data.** Case studies, clients, testimonials and metrics must
  stay real and verifiable.
- **Page share imagery.** Use small branded JPEGs stored as asset pointers through the browser-safe shareImages helper on leaf routes only; the homepage background and its share card use the same photo so unrelated pages never inherit its preview.
- **Keep it green.** `npm run typecheck`, `npm run lint`, `npm run test` and
  `npm run build` must pass before pushing; CI runs the same pipeline.

- **Page identity metadata.** Keep canonical and `og:url` on leaf content routes only, each pointing to its own public URL, because root canonical links are inherited without deduplication.

- **Case study source.** Keep case study project links and cover assets in the browser-safe caseStudyProjects data module; cards and details share it so destinations and images cannot drift.
