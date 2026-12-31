# Changelog

## 2026-12-31 — False floors and spike pits

- Added randomized hidden false-floor sections across the 500-level campaign. They resemble ordinary platforms, then crack and drop shortly after the player walks or lands on them.
- Added visible sharp spike pits beneath collapsing sections and distinct warning cracks.
- False-floor placement avoids nearby traps and checkpoints.

## 2026-12-31 — Layers, sounds and unpredictable traps

- Raised decks and stairs with a different layout on each level; wall blades; top blocks with random delay or bluff.
- Owner-supplied music, click, balloon burst and laugh sounds.

## 2026-12-31 — Difficulty tiers, biomes and fixes

- Keyboard menu navigation, Esc resume, R retry, Auto/Keyboard/Touch controls, skippable 1.8s loading screen.
- Fixed: standing up under low bars, pillar exit direction, teleport into solids, grapple alignment and sticking, super jump grace period, flight using up double jump.
- Five difficulty tiers, safe-placement check, new trap patterns and adaptive traps, eight biomes.
- Layouts for levels 7-500 changed, so saved best times for them refer to the old layouts.

## 2026-12-31 — 500-level PC and mobile update

- Expanded the campaign from 6 to 500 stages. The original six handcrafted stages remain; stages 7–500 are generated deterministically from the existing platform, trap, ramp and obstacle modules.
- Added paginated level selection with 25 stages per page (20 pages total) to keep the menu usable on phones and desktop.
- Fixed level-background selection so levels beyond the original six continue to render a valid theme.
- Corrected the PC special-move key instructions: Q, E, F, G, T, H and Y.
- Removed references to PWA manifest, icon and service-worker files that were not present in the supplied archive, avoiding broken local resource requests.
- Preserved the no-ad build, local progress/settings storage, checkpoints, mobile landscape controls and background-music visibility handling.

## Verification

- `node --check` passed for the inline game JavaScript.
- Level data check: 500 levels, 500 unique names, and no missing level end/platform/trap data.
- Not yet verified by live browser gameplay, real PC keyboard/controller hardware, or physical mobile devices. Phaser and the font are still loaded from public CDNs; the supplied archive did not contain the referenced audio assets.

## Layer and wall-trap refinement

- Wall-blade slots are now distributed across available raised decks at their actual deck heights, rather than relying on a single mid-height deck ambush. Players can choose another layer or move underneath the raised route to evade the blade lane.
- Stair tread tops now align with the ramp's interpolated collision height, making the climb read more clearly and consistently.
- Existing per-level deterministic layer generation and randomized falling-block bluff behavior are preserved.
- Verification: `node tools/verify.js` passes for all 500 levels (500 unique raised-layer layouts, 500 unique names, zero failures). `node tools/solve.js 1 20` passes (levels 2–20; the solver's range is inclusive in its report).
