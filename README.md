# Escape Death

A browser-based Phaser 3 platform survival game with a 500-stage campaign.

## Play

Serve this folder from a web server (for example, `python3 -m http.server 8000`) and open `http://localhost:8000` in a modern browser. The current build loads Phaser 3.80.1 and the Barlow Condensed font from their public CDNs, so the first load requires an internet connection.

## Trap behaviour

Some platform sections are false floors. They look like ordinary ground until stepped on or landed on, then crack and collapse, dropping the player toward a spike pit. Their placement varies by level.

## PC keyboard controls

| Key | Action |
| --- | --- |
| A / D or Left / Right | Move |
| Space / W / Up | Jump (press twice to double-jump) |
| S / Down | Slide |
| Q | Teleport |
| E | Super jump |
| F | Flight |
| G | Dash |
| T | Time freeze |
| H | Grapple |
| Y | Glow |
| Esc | Pause / resume / back / leave replay |
| R | Retry checkpoint (pause or death) |
| Up / Down or W / S, Enter / Space | Move through menus and select |

## Mobile controls

Play in landscape orientation. Use the on-screen left/right movement, jump, slide and special-move buttons. Touch controls can be resized in Setup. Fullscreen is requested where the browser permits it; the game remains playable if fullscreen or orientation locking is unavailable.

## Campaign

- 500 stages: the first six retain their handcrafted layouts; stages 7–500 are assembled from deterministic chunks.
- Controls default to Auto (follows keyboard or touch); Setup can force either.
- Stages unlock in order. Level selection is paginated (25 stages per page).
- Checkpoints, best times, deaths and settings are saved locally in browser storage.
- Existing traps, special moves, checkpoints and the no-ad implementation are retained.

## Audio

`bg-music.mp3` loops and stops when the app is hidden. `click.mp3` plays on buttons. Every death plays `death-pop.mp3` (balloon burst) then `death-laugh.mp3`. Files were supplied by the project owner and trimmed; keep their source and licence details for release. No advertising code is included.

## Difficulty, traps and biomes

Levels 1-6 are handcrafted; 7-500 are built deterministically from chunks in five tiers (see `TIERS` in `index.html`). Eight biomes rotate every five levels. Every level also has its own layout of raised decks and stairs (jump on to climb, or walk underneath). Wall slots can fire blades from ground or raised-deck heights, so players can switch layers or pass below a raised route to evade a blade lane. Top blocks may shake and bluff instead of dropping; whether a block is real is randomized on each attempt.

## Checks

- `node tools/verify.js`: names, ends, start ground, checkpoint and pillar safety for all 500 levels.
- `node tools/solve.js [from] [to]`: a bot with the real movement code, no special moves, every bluff thorn, top block and wall blade real. All 500 cleared, also with `RAND=0.99` (they bluff). It knows trap timing in advance, so it shows a route exists, not that a person will find it fair.
- Not tested with real Phaser, on a phone or by a human player.
- Put Phaser 3.80.1's `phaser.min.js` in `vendor/` to run without the CDN.

### Special move charges
Each special move starts each level with 3 charges. When a charge is spent, one charge returns every 15 seconds until the move is back at 3. The on-screen move buttons and desktop HUD show remaining charges and the next recharge countdown. Moves that cannot execute do not consume a charge.
