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
The vignette ad (zone 12608240) loads on menu and loading screens only, at most once every 10 minutes, and never on the death, pause or reset screens or during play. The first ad waits 10 minutes after the first visit. Change `AD_GAP` or `AD_OFF` near the top of the script to tune it, or remove the `adMaybe` call to turn ads off.
