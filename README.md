# Schritt für Schritt / Step by step

Mobile-first React + TypeScript + Vite research prototype for **simulated** landslides and floods. German is the default; DE/EN switches all visible interface text, scenario text, accessible labels and study information on setup and completion screens. The chosen language and theme apply throughout the focused guide. Light and dark themes are fully implemented. No account, analytics, GPS, sound, real alerts or emergency calls.

GitHub Pages: https://ozelhd.github.io/emergency-guidance-study/

Source: https://github.com/OzelHD/emergency-guidance-study

## Lokal starten / Run locally

Requires Node.js 22.12+ and npm.

```sh
npm install
npm run dev
```

Open the Local URL printed by Vite (normally `http://127.0.0.1:5173`).

```sh
npm test
npm run build
npm run preview
```

The production preview is normally `http://127.0.0.1:4173`. Offline support is enabled in production builds only, to avoid development cache conflicts.

## Inhalte bearbeiten / Edit content

- `src/content/scenarios.ts`: all German/English scenario names, descriptions, warnings, prerequisites, actions and explanations. Step counts come from each scenario array.
- `src/content/studyMap.ts`: bilingual classroom-map labels and scenario-specific screen-reader route descriptions. Both scenarios lead upstairs; the landslide map marks the lift as the simulated hazard source.
- `src/content/interface.ts`: all German/English interface text and accessibility labels.
- `src/components/Illustration.tsx`: local, code-native SVG illustrations. No external images/fonts/CDNs.
- `src/components/StudyMap.tsx`: schematic room, exit, hallway, stairs and meeting-point map, shown at Erdrutsch step four and Hochwasser step five.
- `src/styles.css`: responsive design, light/dark colors, reduced motion and focus indicators.
- `src/state.ts`: deterministic state machine for selection, warning, step advancement, completion, last-step review and restart. Back from the warning returns to selection.

**Read `docs/SCENARIO_REVIEW.md` before any participant study.** Both scenarios use the author's scripts supplied on 30.11.2026 with the subsequently confirmed upstairs destination and clothing as step two. Erdrutsch has five steps; Hochwasser has six. The flood street is about to flood; the basement is already flooded. The map step follows the annotated room plan out of the marked house, along the hallway and onto the stairs to the upstairs meeting point. In the landslide scenario the simulated slide comes from the lift. The review records remaining tensions between the sample alert recommendations and the fixed study scripts. The facilitator must physically mark the schematic meeting point before the exercise. The supplied PDF and reference screenshots are not uploaded with this app.

## Studienablauf / Study use

Prepare the physical route and destination and explain them before opening the warning. Choose language and theme before starting the guide. During the guide, the step count and a segmented step bar sit above the instruction card. The bar has one segment per step and fills up through the current step. Below the card, **Zurück / Back** takes approximately one third of the navigation width and **Weiter / Next** takes approximately two thirds. Back from the first step returns to the warning. The card contains an illustration, the primary action and its relevant explanation. The guide fills the viewport without scrolling, with both buttons always at the bottom. There is no header, footer, repeated step number or study information during a step. On short landscape screens the illustration and text sit side by side. Participants move forward explicitly; the last **Weiter / Next** opens the completion screen. No timers, automatic advances or tracking are implemented. Outside the active guide, the information dialog explains data behavior and can be closed with Escape. Semantic controls, visible focus and focus movement to the main content support keyboard/screen-reader use.

The first-page scenario cards show only their titles, without scenario descriptions, illustrations, step counts or extra link text. Scenario context first appears after a participant selects a title.

The warning cards contain only the illustration and warning title. There is no description, expandable scenario/alert section, pre-start box or exercise note. The complete source scripts and route setup remain recorded in the scenario configuration and this documentation for the facilitator.

After completion, **Neuen Durchgang starten / Start a new session** returns to selection and resets language to German and theme to light for a consistent initial state. A page reload also resets flow and preferences. Language and theme controls are available on selection, warning and completion screens. The completion screen allows reviewing the last step. Native browser Back is not used as step navigation.

## Statisch bereitstellen / Static deployment

### GitHub Pages (deployment target)

The repository includes `.github/workflows/deploy.yml`. GitHub Pages is configured to use GitHub Actions. The workflow installs locked dependencies with `npm ci`, runs tests and the production build, uploads only `dist/`, and deploys it to Pages. Later pushes to `main` repeat the verified deployment. The resulting URL appears in the workflow's `pages-production` environment, which permits deployments only from `main`.

Both `https://OWNER.github.io/REPOSITORY/` and a custom domain are supported: Vite uses relative URLs, and the service worker registers within the current repository directory. No repository name needs to be hard-coded. GitHub Pages availability depends on the repository's visibility and the account's plan. GitHub Pages visitor access is managed by GitHub, separately from the app; the application itself never asks for an account.

Official workflow reference: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

### Other static hosts

Run `npm run build`, then upload the contents of `dist/` to any HTTPS static host. No server application, environment variables or API credentials are needed. Relative asset URLs support subdirectory hosting. Serve `.js` as JavaScript and `index.html` as HTML. Do not use `file://`.

The production build generates `dist/sw.js` with a revisioned cache containing the complete app shell and all generated assets. **Wait until the footer says “Offline verfügbar / Available offline” after the first online load** before disconnecting. Subsequent reloads and both languages/scenarios work from this cache. HTTPS (or localhost) and a browser supporting service workers are required.

For updates: publish the complete new `dist/` together. The new worker installs its complete asset cache and activates automatically. Once the app detects a new controlling worker, it refreshes at scenario selection. If a participant has already selected a scenario, the current session remains intact and the refresh waits until they return to selection. First-time offline installation does not reload the page. Browsers still running a release from before this updater was added may need to reload once, wait a few seconds for the new worker to install, then reload again. Unregister the worker and clear this site's cache in browser developer tools when intentionally removing offline data.

The only persistent client storage is the browser's offline app-file cache. Participant progress and theme/language preferences are held in memory and are not saved or sent. Static hosting may retain ordinary server access logs; this app does not control the host's logging policy.

## Validation

`npm test` checks both scenario flows and both languages through selection, warning, every focused step, back navigation, completion, review, theme persistence, restart defaults, and content/config invariants. It checks the two navigation buttons, the segment count and fill state in both directions, and the absence of a header, footer or extra notices. `npm run build` runs strict TypeScript checks and produces the static release. Browser/manual QA results are in `docs/VALIDATION.md`.
