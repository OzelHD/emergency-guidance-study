# Validation / Prüfung

Checked 01.12.2026 on Windows with Node.js 22.17.0. Earlier dated sections below describe prior revisions; Erdrutsch currently has five steps and Hochwasser has six, including clothing as step two in both.

## Automated

- `npm run build`: passed strict TypeScript compilation and Vite production build. Approximately 79 kB gzipped application JavaScript and 4.3 kB gzipped CSS. No runtime dependencies besides React and React DOM.
- `npm test`: all **10 tests passed**. Four rendered-component tests cover both scenarios in DE and EN, setup navigation, theme persistence, dynamic progress, completion, final-step review, reset defaults and study information. Every active step is checked for Back/Next buttons, correct segment counts/fill, and absence of the header, footer, dialog and extra notices. Back is checked from each step. Each map step is checked for the translated classroom map and accessible route description. Additional tests cover bilingual content invariants, exact German action wording/order from the supplied scripts, invalid navigation transitions, offline release updates, and refreshing new releases at selection without resetting an active session or first-time installation.
- The test renderer emits its upstream deprecation notice; tests pass. These component tests do not replace browser, assistive-technology or participant evaluation.

## Browser checks

### Prototype 02 clothing revision, 01.12.2026

Both scenarios now have shoes and jacket as step two. Erdrutsch retains five steps; Hochwasser adds clothing before the basement action and now has six. All 10 tests pass, including both complete flows in DE/EN with dynamic segment counts. The release label is PROTOTYP 02 / PROTOTYPE 02 and is visible on mobile as well as desktop outside the active guide.

### Upstairs destination and lift source, 01.12.2026

Subsequent warning-screen simplification removes all description, expandable scenario/alert details, warning badge text and exercise notes from both scenarios in both languages. Each warning card is tested to contain exactly its title as text, with no details element or pacing note. All four scenario/language combinations were also verified in the production browser preview; only the illustration and title remain in each card. The scenario source scripts remain available to the facilitator in configuration.

Both five-step scenarios were checked in German and English at 320 × 568, 390 × 844 and 568 × 320: **60 layout checks passed**. There was no document overflow or clipped instruction copy; both navigation buttons stayed visible, Next stayed at least 1.8 times as wide as Back, and the five progress segments filled correctly. Both warning screens were checked for removal of the entire “Vor dem Start / Before you start” box. Portrait and landscape map screenshots were reviewed in light and dark themes. Small house and hazard labels were refined and visually rechecked. Both routes now follow the annotated room plan to the stairs with an explicit upstairs instruction; only Erdrutsch highlights the lift as the simulated landslide source. Accessible route descriptions were checked in both languages. The mobile preview image shows the revised Erdrutsch map. The production build and all 8 automated tests passed again for this revision.

### Five-step scripts and classroom map, 30.11.2026

Both complete five-step scenarios were checked in German and English at 320 × 568, 390 × 844 and 568 × 320: **60 layout checks passed**. No document overflow or clipped instruction copy was found, both navigation buttons remained visible, Next stayed at least 1.8 times as wide as Back, and progress used five segments. The room map was visually checked in light and dark mode. The English hallway label was adjusted to stay clear of the stairs. The map shows the lower-right room exit and right turn away from the stairs to the confirmed meeting-point side. The German flood context and all sample warning recommendations were expanded and checked in the browser. No siren or other sound plays. The mobile preview image now shows step four's map.

### Earlier browser checks

- Checked desktop selection and phone layouts at 390 × 844 and 320 × 740. At 320 px the document width remained within the viewport; all three header controls measured 44 × 44 CSS px after the final adjustment.
- Visually checked light and dark instruction screens. Local SVGs render and the primary instruction remains prominent.
- Completed the English landslide flow in the browser through all four actions and the completion screen.
- Completed the German flood flow through all three actions and completion while the local production server was stopped.
- Language and theme are chosen before starting; the active guide hides those controls to keep only the step count/bar, instruction card and Back/Next buttons. Document language/title match the selected language.
- Keyboard Enter activates scenario cards and the start button. After navigation, focus is on `main`. Escape closes the native information dialog and returns focus to its opener.
- Saved `docs/preview-mobile.png` as a visual reference of the German flood step screen.

### Focused guide update, 09.11.2026

All 7 steps in both languages were checked at 320 × 568, 390 × 844 and 568 × 320: **42 layout checks passed**. The document's scroll width/height never exceeded the viewport, the instruction text stayed within its card, and exactly one Next button remained fully visible at the bottom in that version. German and English flows both reached completion; dark mode persisted through the English landslide guide. A Page Down key press in the active guide left `scrollY` at zero. Short landscape viewports use a side-by-side illustration/text card.

### Step bar and Back button update, 10.11.2026

Added pill-shaped segments beside the step count, using one segment per scenario step. Filled segments include all steps through the current one and decrease when going back. Restored Back beside a wider Next button, using approximately a one-third/two-thirds split. At 320 × 568, Back measured 96 px and Next 180 px; at larger tested widths Next measured twice Back's width. German flood steps were checked at all three sizes (9 layout checks), as was an English landslide step. These checks verified the segment count/fill, button size ratio, visible controls and absence of page or card overflow. Browser Back-button interaction changed the displayed step and fill correctly; all four scenario/language flows are also covered by the updated component tests. The mobile preview image shows the new bar and buttons.

## Offline regression found and fixed

On 01.12.2026, user screenshots showed an obsolete four-step release despite newer deployments. The former worker waited until every controlled tab closed before activation. The updated worker activates after caching the complete release; the app refreshes on controller changes only at scenario selection, deferring during warning, steps and completion until a restart. Registration bypasses the HTTP cache for update checks. Regression tests exercise activation, matched offline HTML/assets, first installation, immediate selection refresh, deferred session refresh and single-reload behavior. The rendered flows also verify that screen transitions reach the updater callback. Users on pre-updater releases may need a second reload after the new worker installs, since that older JavaScript has no controller-change listener.

The initial cache served the HTML shell but missed module assets when a host varied responses by `Origin`. The production service worker now matches exact app asset URLs with `ignoreVary: true` within its own revisioned cache. There is no personalized content in that cache. A fresh production origin reloaded the complete application successfully after the server was stopped; flood navigation and completion then worked without that server. Both language dictionaries are in the cached JavaScript bundle.

The final production rebuild also includes a revision derived from JS/CSS filenames, the HTML source and the favicon. App updates do not force a reload during an existing participant session.

A later hosted update revealed that a browser could cache stale HTML while installing the new release's assets, then remove the old assets and show an empty page. The worker is now written after the complete build and embeds that build's compiled HTML directly. Its assets are fetched with `cache: 'reload'`. This keeps the cached document and hashed assets in the same release even when HTTP-cached HTML is stale. A regression test verifies the transition with an old cache present and the network unavailable after activation.

## Deployment status

GitHub Pages workflow is configured at `.github/workflows/deploy.yml` for `OzelHD/emergency-guidance-study`. Publication was requested on 09.11.2026. The workflow runs all tests and the production build before deployment; its run status is available in the repository's Actions tab. Only `dist/` is configured as the deployment artifact; the supplied PDF, reference screenshot and temporary extracted text are not part of that artifact. The page is served under the repository subdirectory, using relative asset paths and a service worker scoped to that directory.

Publication verified on 09.11.2026: https://ozelhd.github.io/emergency-guidance-study/ loads the application, the current German AI disclosure and the scenario selection without em dashes. All six tests, the production build and deployment passed in [workflow run 42674025597](https://github.com/OzelHD/emergency-guidance-study/actions/runs/42674025597), for application commit `37f97c34e259c0c4f0adbcf52c2f32d28fe3b475`. GitHub's original automatically created environment repeatedly produced internal server errors before deployment jobs could start. With the user's express approval, publication uses `pages-production` with the same restriction to the `main` branch. No credentials or additional users were added.

## Remaining evaluation limits

No physical-device, iOS/Safari, full screen-reader, formal WCAG audit, professional emergency-content approval or participant usability study was performed. Check the study prerequisites and unresolved safety questions in `SCENARIO_REVIEW.md` before using the scripts with participants. The prototype is a facilitated simulation, not a live emergency service.
