# Escape Death (web slice)

Phaser 3.80.1. Open index.html in a browser (internet needed to load Phaser and the font), or run `python3 -m http.server`.

Keys: A/D move, Space jump (twice), S slide, Q E F G R T H Y special moves, Esc pause.

Included: 6 levels with checkpoints, solid stairs, stacked and crumbling decks, ramps, ceiling spikes, 8 trap types plus collapsing platforms, 7 special moves, landscape touch controls, local save.
Not included yet: wall run, remaining traps, levels and worlds, key remapping, controller support, full legal pages.
Levels have not been playtested.
Trick traps: random real/fake thorns, timed thorns, and floor plates (some coin-baited) for spears, blades and blocks.
Deaths: blocks, crushers, blades and the pendulum burst the runner; sharp points puncture; fire, laser and electricity burn. Resting blocks and crushers and the hanging bars are solid, not deadly.

## Installable app (PWA)
Serve the folder over HTTPS (or localhost), then use "Install app" or "Add to Home Screen" in your browser. Icons are in `icons/`, the manifest is `manifest.webmanifest`, and `sw.js` caches the game so it works offline after the first visit. Bump `VERSION` in `sw.js` when you change the game so players get the update.

## Ads
An Adsterra social banner (`AD_SRC`) runs on the menu pages, the loading screen and the Level complete screen. It never shows during play or on the pause, death or reset screens.
- Menu pages: one banner per visit, at most once every 3 minutes (`AD_GAP`).
- Loading screen and Level complete: the banner runs every 30 seconds (`AD_CYCLE`) while the screen is open.
- The loading screen lasts 8 seconds (`LOAD_MS`; 4 in calm mode, and the player can tap Skip). Level complete buttons are active straight away.
