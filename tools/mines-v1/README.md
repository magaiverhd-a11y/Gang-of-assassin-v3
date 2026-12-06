# Khaz-Vaelor (Stage 9) background v1 · art source

`src/game/minesV1/minesV1Art.js` is generated. Edit the files in `src/` here, then run:

    python3 tools/mines-v1/gen.py

- `src/01-util.js`, `02-art.js`, `03-defs.js`, `10-play.js`, `11-map1.js`: the v4 standalone art source (room 1 = map 1).
- `src/90-engine-game.js`: the in-game engine (pre-bake at room load, 12 layers, front layers at parallax 1.0).

Only room 1 (Ironspine Foothills & Mine Mouth) uses this art. `?minesBg=0` in the URL shows the legacy art for comparison.
