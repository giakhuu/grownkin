# Web companion assets and preview

The web companion feature has four original round smooth game characters and four stages per character. `/pet` presents the selected companion; `/pet/preview` adds clearly labelled local sample tasks, stage controls and a family gallery. The rest of the approved UI stays in its existing Lavish prototype.

## Asset source and regeneration

`grownkin-web/pets/source/build-assets.mjs` authors continuous sculpted bodies, a two-bone skin, shaped ears and tails, materials and expression keyframes, then exports 16 GLBs through Three.js GLTFExporter. sculpt.mjs extracts smooth implicit surfaces and computes gradient normals. albedo.mjs bakes and embeds body markings in each GLB. clips.mjs authors head movement, blinks, happy eyes, an open smile and species-specific gestures. The generator also writes an asset manifest. No purchased or borrowed character models are used. The original Imagegen concept and exact prompt remain in `.lavish/pet-assets/` as the earlier plush experiment. The user subsequently selected smooth game surfaces. Current review cards show live models and a recording from the running renderer.

From the repository root:

```sh
npm ci
npm run pets:build --workspace=grownkin-web
npm run dev:web
```

With the web server running, use another terminal:

```sh
npm run pets:portraits --workspace=grownkin-web
```

Portrait rendering uses an already-installed Google Chrome via Playwright. It does not install browser or system tooling. Override `PET_PREVIEW_URL` when the web server runs elsewhere. The validated capture parameters on `/pet/preview?capture=green&stage=1` render a single transparent still frame. `/pet/preview?showcase=green&stage=3` is an interactive animated view used by the review cards. `pets/source/record-preview.mjs` records a short WebM directly from the renderer. The renderer writes the canvas's actual PNG data, excluding page background and development tools. All 16 PNGs are generated from their corresponding GLBs with the same material setup and lighting as the live scene.

Generated assets live under `grownkin-web/public/pets/`. Each GLB must remain below 2 MiB and contain `idle`, `react`, `celebrate`, `rest` and `evolve` clips. The local Manrope variable font includes its SIL Open Font License alongside the font file.

## State and events

`PetDisplay` consumes `PetViewState` and an optional `PetEvent`. Theme maps to species; the caller supplies the name, stage, XP, stage starting XP and next-stage threshold. Neither the display nor the scene awards XP. A future backend adapter must supply confirmed state and stable completion event IDs. No backend endpoint or database is added here.

Initial events are treated as historical. Events received while mounted are consumed once across model changes; evolution overrides celebration and hello. An unavailable or offscreen scene does not queue old celebrations. Studio controls can also send a presentation-only preview event containing an ID and motion name. This never changes XP. The model canvas has button semantics for click, touch, Enter and Space. No audio is played.

The demo helper alone uses thresholds 0, 350, 1000 and 2500. Three fixed sample tasks award 50, 75 and 150 demo XP once each. Appearance is stored under `grownkin.pet-appearance.v1`; demo progress is stored separately under `grownkin.pet-preview.v1`. Invalid stored data is normalized. These values are editable, browser-local demonstration data, never authoritative account progress. Reset and manually selecting earlier stages are studio preview operations only.

## Lifecycle and accessibility

Three.js is dynamically loaded in a client component. Only the active full-size pet uses a WebGL canvas; journey cards, family cards and the reusable `PetPortrait` use static PNGs. Initial loading, the 15-second asset timeout, asset errors and WebGL failures retain a still portrait. Reduced motion from either the OS or the local setting avoids constructing a WebGL scene and retains keyboard interaction and live text feedback.

The render loop pauses when the document is hidden or the canvas is outside the viewport. Cleanup aborts fetches, cancels animation frames, disconnects observers, removes listeners and disposes models, textures, image bitmaps, environment maps and the renderer. Each effect owns its own canvas, including during React development remounts. Embedded textures, their image bitmaps and skeleton textures are disposed with the model. Initial viewport visibility is measured before loading, then maintained by the observer.

## Validation

```sh
npm run test:web
npm run test:web:e2e
npm run check
```

Node tests exercise threshold boundaries, duplicate completions, restoration, theme independence, animation priority and all 16 loadable assets. Playwright builds and serves the production app on port 3100 by default, since Next.js development resources cannot load inside an opaque sandbox frame. Set `PET_PREVIEW_URL` to test an existing production server instead. Playwright uses installed Chrome to cover task-to-evolution, reload without replay, rendered frame changes, keyboard hello, rename and theme changes, reduced motion, asset/WebGL failures and 320/390/768/1440px layouts with a 12px text floor. Run real Android browser QA before claiming the 30 FPS device target; software-rendered desktop Chrome is not a substitute for that measurement.
