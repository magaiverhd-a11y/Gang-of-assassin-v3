# Khaz-Vaelor (Stage 9) background v1 · art source

`src/game/minesV1/minesV1Art.js` is generated. Edit the files in `src/` here, then run:

    python3 tools/mines-v1/gen.py

- `src/01-util.js`, `02-art.js`, `03-defs.js`, `10-play.js`, `11-map1.js`: the v4 standalone art source (room 1 = map 1).
- `src/90-engine-game.js`: the in-game engine (pre-bake at room load, 12 layers, front layers at parallax 1.0).

Only room 1 (Ironspine Foothills & Mine Mouth) uses this art. `?minesBg=0` in the URL shows the legacy art for comparison.

## v2 (2026-12-06)
- Next-area cue in the mid ridge layer (`11-map1.js`, `smelteryCue`/`smelteryCueAnim`): Great Smeltery chimneys, furnace hall and lift headframe on the mountain flank ahead of the exit. It's placed so the dwarf-king face stays visible. The v1 portal frame and signs are unchanged.
- Background NEW/OLD choice: `src/game/bgVersionChoice.ts` (localStorage `goa.bgVersion.<raidId>`, default `new`; `?minesBg=0|1` overrides for the session). There's a toggle on the raid select screen (`RaidSelectModal`) and an in-game HUD button (`src/components/BgVersionHudButton.tsx`). Both use the same get/set and stay in sync.
- Live flip: switching to NEW mid-room bakes the layers about 6 ms per frame (`prepare`/`queueBake`/`bakeStep`) while the old art keeps drawing, so play never pauses.
- The DPR>1 upscale blit of the 1x layer buffer now runs with smoothing off.
