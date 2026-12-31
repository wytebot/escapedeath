# Milestone A
Audit: one index.html (Phaser scene, data-driven levels and traps, localStorage save). Fragile spots: minified one-file code, levels generated from shared parts, no playtesting.

Added: animated title screen, special moves page, setup page (difficulty, volume, reduced motion), pre-level loading screen, completion stats, coyote time, jump buffer, camera end bound, runner scarf.

Not done: new traps (B); new backgrounds, world select, tutorial, full legal pages (C); 500 levels (D); controller, remapping, device testing (E).

Death sounds: a child laugh clip now plays on each death type (burst, stab, burn, fall), cut from the supplied laugh recording. Respects sound effects and volume settings.
Death sounds: a balloon pop plays first, then the matching child laugh clip starts when the pop ends.
Background music loops (future bass track) and plays after the first tap or key press; menu and pause buttons play a click sound. Setup adds Music volume and Effects volume rows, and the old synthesized music loop is removed.
Glow special move (Y key, touch button): 6 seconds of golden aura during which traps cannot hurt the runner, 12 second cooldown.

PWA: custom app icon set (glowing sun and runner, including maskable and favicon), web manifest with shortcut, and a service worker for offline play. Installable from supported browsers.
Ads: vignette ad (zone 12608240) on menu pages, two menu slots and one above the loading bar. Shown at most once every 10 minutes, never on the death, pause or reset screens, and never during play. Empty slots collapse.
