# Secret Goblin Fortress — bundle v1

Phase 1 pack of **all Blob Platformer maps** from the latest build, **v7-test3**, so that work is not lost. This is layout and background data only for a new Gang of Assassin v3 stage named **Secret Goblin Fortress**.

- Source build: `/workspace/blobplatformer/v7-test3/blob-platformer-v7-test3.html` (28 rooms, 2026-11-20).
- World map: `world-map/world-map-v3-v7-test3.jpg`, from `/workspace/blobplatformer/world-map/world-map-v3-v7-test3-2026-11-20-03-30.png` (the approved world map v2 / v3 sheet).
- **Copies only.** No Blob files were modified, moved, or deleted.
- **Enemies are omitted** on purpose. Magaiver asked that no new enemies be built until the Castlevania Feel work is done. v7-test3 still has enemy placements in its source; they are not in these JSON files.
- Nothing here is approved for the GoA v3 stage until Magaiver says so. Several backgrounds were already test art (not approved) in Blob.

## Coordinate system

Every layout uses **room-local pixels**, origin at the **top-left** of the room, **Y down**, same as Blob v7-test3:

| Constant | Value | Meaning |
|---|---:|---|
| `size.w` / `size.h` | 2560 × 1600 | One room (CELLW × CELLH) |
| `floorY` | 1408 | Top of the floor / walkable ground |
| `ceilingY` | 64 | Bottom of the ceiling slab (CEILT = 64) |
| `tile` | 64 | One tile |
| wall thickness | 64 | Left / right walls |
| floor thickness | 192 | Floor slab, y 1408–1600 |
| side door | 64 × 256 | Opening in a side wall; default floor door sits on y=1408 (opening y=1152) |
| high side door | y = 704 (`HD7`) | Wall-walk / rooftop route between neighbouring rooms |
| hatch | 256 wide | Ceiling hatch height 64; floor hatch height 192, plus a one-way hatch platform |

The hero in Blob is 100 px tall (60 crouched). Decks are one-way platforms. Ladders are 160-wide one-way rungs every 128 px; jump up through them, S+Space to drop. Stairs are a line from `(xBottom, yBottom)` to `(xTop, yTop)`. Hook rings are aim points for the grappling hook.

Shell solids (floor, ceiling, walls with door/hatch cuts) are in each room file under `shell`. Offsets in the JSON are local; add `grid.col * 2560` and `grid.row * 1600` if you need the old Blob world positions.

## File layout

```
bundle-v1/
  README.md                 this file
  contact-sheet.png         all 28 rooms
  layouts/                  one JSON per room, plus _index.json
  backgrounds/              in-game crops, 1600×1000 WebP (8:5, matches 2560×1600)
  world-map/
    connections.json        exits, passages, locks
    world-map-v3-v7-test3.jpg
    world-map-v3-v7-test3-small.jpg
```

## JSON format (each `layouts/<id>-<slug>.json`)

Top-level fields: `id`, `name`, `stage` (`Secret Goblin Fortress`), `sourceBuild`, `background`, `backgroundSource`, `grid`, `size`, `floorY`, `ceilingY`, `tile`, `theme`, `style`, `ambient`, `dark`, `bossArena` (name only, or null), `notes`.

- `exits[]` — side doors and hatches: `side` L/R/T/B, `to`, optional local `x` or `y`, `kind`, `opening` box.
- `passages[]` — W/0 passage doors that are not wall openings (Rooftops ↔ Cage Hall, Root Tunnel ↔ Cage Hall).
- `shell` — generated walls / floor / ceiling / hatch platforms after cutting openings.
- `platforms[]` — one-way decks `{x,y,w,kind:"deck",oneWay:true}`.
- `ladders[]` — `{xCenter,yTop,yBottom,width,rungSpacing,rungs[]}`.
- `stairs[]` — `{xBottom,yBottom,xTop,yTop,material}` (`wood` or `stone`).
- `hookRings[]` — `{x,y,why,tutorial}`.
- `hideSpots` — `shadows`, `alcoves` (dark nooks), `grass` (tall grass). Crouch-walking stays hidden; shadows and alcoves hide you.
- `traps[]` — `bear_trap`, `spikes`, `swinging_log`, `acid`, plus room-specific `flooded_channel`, `sluice_gate`, `vault_blade`, `vault_ceiling_spikes`, `portcullis`, `key_grate`, `cabin_gate`.
- `chests[]` — `{x,y,loot?,appears}`. `appears` is `always` or a puzzle/secret condition. Loot arrays are copied from Blob (`0` and `STONE_I` are Blob item indexes; meaning was not re-documented here).
- `campfires[]` — checkpoints.
- `solids[]` — crates, counters (72 px crawl gap under them), masses, generic blocks, `cracked_panel` (3 hits to break).
- `interactables[]` — signs, levers (winch, valve, vault bolts), keys, pickups, ritual braziers, the girl's cage, skill books.
- `lights[]` / `barrels[]` / `decor[]` — torches, braziers, breakable barrels, banners, decorative cages.
- `locks[]` — conditions that close an exit until a puzzle is done.

Enemy spawn lists from v7-test3 were **not** copied.

## Room order (28 rooms)

Start in **S Forest Cabin**, then Forest Road into the fortress. Grid rows: 0 rooftops, 1 upper fortress, 2 ground, 3 underground, 4 deep.

| # | Id | Name | Grid | Background master | In-game crop |
|--:|---|---|---|---|---|
| 1 | S | Forest Cabin | col 0, row 2 (ground) | `/workspace/blobplatformer/assets/backgrounds/forest-cabin-v1/S_forest-cabin-v1.png` | 1600×1000 webp, 101912 bytes |
| 2 | D | Forest Approach | col 1, row 2 (ground) | `/workspace/fortress-bgs/D-forest-approach.png` | 1600×1000 webp, 197596 bytes |
| 3 | A | Outer Camp | col 2, row 2 (ground) | `/workspace/fortress-bgs/A-outer-camp.png` | 1600×1000 webp, 201028 bytes |
| 4 | B | Inner Yard | col 3, row 2 (ground) | `/workspace/fortress-bgs/B-inner-yard.png` | 1600×1000 webp, 208892 bytes |
| 5 | F | Market | col 4, row 2 (ground) | `/workspace/fortress-bgs/F-market.png` | 1600×1000 webp, 201346 bytes |
| 6 | G | Slave Pens | col 5, row 2 (ground) | `/workspace/fortress-bgs/G-slave-pens.png` | 1600×1000 webp, 161830 bytes |
| 7 | H | Forge | col 6, row 2 (ground) | `/workspace/fortress-bgs/H-forge.png` | 1600×1000 webp, 214344 bytes |
| 8 | I | Kennels | col 7, row 2 (ground) | `/workspace/fortress-bgs/I-kennels.png` | 1600×1000 webp, 224750 bytes |
| 9 | K | Barracks | col 8, row 2 (ground) | `/workspace/blobplatformer/assets/backgrounds/fortress-bg-v4-K-barracks/fortress-bg-v4-K-barracks-3840x2160.png` | 1600×1000 webp, 134642 bytes |
| 10 | U | Armory | col 9, row 2 (ground) | `/workspace/blobplatformer/assets/backgrounds/fortress-bg-v4-U-armory/fortress-bg-v4-U-armory-3840x2160.png` | 1600×1000 webp, 103774 bytes |
| 11 | J | Ritual Grove | col 10, row 2 (ground) | `/workspace/fortress-bgs/J-ritual-grove.png` | 1600×1000 webp, 234774 bytes |
| 12 | W | Gate Tower | col 3, row 1 (upper fortress) | `/workspace/blobplatformer/assets/backgrounds/fortress-bg-v4-W-gate-tower/fortress-bg-v4-W-gate-tower-3840x2160.png` | 1600×1000 webp, 93384 bytes |
| 13 | E | Wall Walk | col 4, row 1 (upper fortress) | `/workspace/fortress-bgs/E-wall-walk.png` | 1600×1000 webp, 174430 bytes |
| 14 | X | Mess Hall | col 5, row 1 (upper fortress) | `/workspace/blobplatformer/assets/backgrounds/fortress-bg-v4-X-mess-hall/fortress-bg-v4-X-mess-hall-3840x2160.png` | 1600×1000 webp, 150072 bytes |
| 15 | Y | Watchtower | col 7, row 1 (upper fortress) | `/workspace/blobplatformer/assets/backgrounds/fortress-bg-v4-Y-watchtower/fortress-bg-v4-Y-watchtower-3840x2160.png` | 1600×1000 webp, 87486 bytes |
| 16 | M | Cage Hall | col 8, row 1 (upper fortress) | `/workspace/fortress-bgs/M-cage-hall.png` | 1600×1000 webp, 179088 bytes |
| 17 | N | Cage Upper | col 9, row 1 (upper fortress) | `/workspace/fortress-bgs/N-cage-upper.png` | 1600×1000 webp, 164528 bytes |
| 18 | CQ | Chieftain Quarters | col 10, row 1 (upper fortress) | `/workspace/blobplatformer/assets/backgrounds/fortress-bg-v4-CQ-chieftain-quarters/fortress-bg-v4-CQ-chieftain-quarters-3840x2160.png` | 1600×1000 webp, 106694 bytes |
| 19 | RT | Rooftops | col 4, row 0 (rooftops) | `/workspace/blobplatformer/assets/backgrounds/fortress-bg-v4-RT-rooftops/fortress-bg-v4-RT-rooftops-3840x2160.png` | 1600×1000 webp, 98238 bytes |
| 20 | R | Mine Tunnels | col 5, row 3 (underground) | `/workspace/fortress-bgs/R-mine-tunnels.png` | 1600×1000 webp, 234834 bytes |
| 21 | Q | Bone Shrine | col 6, row 3 (underground) | `/workspace/fortress-bgs/Q-bone-shrine.png` | 1600×1000 webp, 265814 bytes |
| 22 | C | Warrens | col 7, row 3 (underground) | `/workspace/fortress-bgs/C-warrens.png` | 1600×1000 webp, 243530 bytes |
| 23 | O | Root Tunnel | col 8, row 3 (underground) | `/workspace/fortress-bgs/O-root-tunnel.png` | 1600×1000 webp, 259578 bytes |
| 24 | P | Cistern | col 9, row 3 (underground) | `/workspace/fortress-bgs/P-cistern.png` | 1600×1000 webp, 223764 bytes |
| 25 | Z | Flooded Sewer | col 10, row 3 (underground) | `/workspace/blobplatformer/assets/backgrounds/fortress-bg-v4-Z-flooded-sewer/fortress-bg-v4-Z-flooded-sewer-3840x2160.png` | 1600×1000 webp, 170698 bytes |
| 26 | T | Spider Lair | col 5, row 4 (deep) | `/workspace/blobplatformer/assets/backgrounds/fortress-bg-v3-T-spider-queen-lair/fortress-bg-v3-T-spider-queen-lair-3840x2160.png` | 1600×1000 webp, 199096 bytes |
| 27 | L | Great Hall | col 6, row 4 (deep) | `/workspace/fortress-bgs/L-great-hall.png` | 1600×1000 webp, 217210 bytes |
| 28 | V | Treasury Vault | col 7, row 4 (deep) | `/workspace/blobplatformer/assets/backgrounds/fortress-bg-v4-V-treasury-vault/fortress-bg-v4-V-treasury-vault-3840x2160.png` | 1600×1000 webp, 133488 bytes |

### Counts

| Room | Platforms | Ladders | Stairs | Exits+passages | Hook rings | Hide spots | Traps | Chests |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| S Forest Cabin | 5 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| D Forest Approach | 7 | 0 | 1 | 3 | 2 | 7 | 1 | 1 |
| A Outer Camp | 7 | 2 | 1 | 4 | 2 | 8 | 1 | 0 |
| B Inner Yard | 14 | 2 | 1 | 5 | 1 | 6 | 0 | 1 |
| F Market | 6 | 1 | 0 | 4 | 1 | 5 | 0 | 0 |
| G Slave Pens | 8 | 2 | 1 | 4 | 1 | 6 | 2 | 0 |
| H Forge | 10 | 0 | 1 | 2 | 1 | 4 | 1 | 0 |
| I Kennels | 14 | 1 | 1 | 4 | 1 | 6 | 2 | 1 |
| K Barracks | 4 | 2 | 0 | 2 | 1 | 3 | 0 | 2 |
| U Armory | 6 | 2 | 0 | 2 | 1 | 4 | 0 | 0 |
| J Ritual Grove | 16 | 1 | 1 | 2 | 1 | 6 | 0 | 1 |
| W Gate Tower | 6 | 2 | 0 | 2 | 2 | 4 | 1 | 1 |
| E Wall Walk | 5 | 2 | 1 | 4 | 1 | 5 | 1 | 0 |
| X Mess Hall | 9 | 2 | 0 | 2 | 1 | 3 | 0 | 1 |
| Y Watchtower | 9 | 4 | 0 | 2 | 2 | 3 | 0 | 1 |
| M Cage Hall | 4 | 2 | 1 | 5 | 2 | 4 | 0 | 0 |
| N Cage Upper | 8 | 1 | 1 | 3 | 1 | 4 | 0 | 0 |
| CQ Chieftain Quarters | 4 | 2 | 0 | 2 | 2 | 4 | 0 | 1 |
| RT Rooftops | 11 | 0 | 0 | 2 | 4 | 3 | 0 | 1 |
| R Mine Tunnels | 6 | 3 | 1 | 3 | 1 | 3 | 1 | 1 |
| Q Bone Shrine | 10 | 1 | 1 | 3 | 1 | 4 | 2 | 1 |
| C Warrens | 6 | 1 | 1 | 3 | 1 | 5 | 1 | 0 |
| O Root Tunnel | 10 | 2 | 0 | 3 | 1 | 4 | 0 | 1 |
| P Cistern | 10 | 2 | 0 | 2 | 2 | 4 | 1 | 0 |
| Z Flooded Sewer | 9 | 0 | 1 | 1 | 1 | 3 | 2 | 2 |
| T Spider Lair | 9 | 1 | 0 | 1 | 2 | 0 | 0 | 1 |
| L Great Hall | 11 | 1 | 0 | 2 | 0 | 0 | 0 | 0 |
| V Treasury Vault | 5 | 2 | 0 | 1 | 1 | 1 | 3 | 5 |
| **Total** | **229** | **42** | **15** | **74** | **38** | **110** | **20** | **23** |

Hide spots = shadows + alcoves + tall grass. Exits+passages = wall/hatch exits plus W/0 passage doors.

## Backgrounds

v7-test3 already stored one background per room as a **1600×1000 WebP** (exactly 8:5, the same ratio as the 2560×1600 room). Those are the crops the layouts were built against, so this bundle ships **those exact images**, extracted from the v7-test3 HTML. They are already downscaled to fit the game.

The painted masters are **3840×2160** (16:9). They are **not** a letterbox of the same frame: Blob scaled each painting so the art feet-line lands on floor y=1408, then cropped to 8:5. Use the bundled WebP with the JSON, not a raw 16:9 master, or platforms will not line up.

Masters, for reference only (left in place, not copied into the zip beyond the cropped WebPs):

- Rooms A–J and L–R: `/workspace/fortress-bgs/`
- S Forest Cabin: `/workspace/blobplatformer/assets/backgrounds/forest-cabin-v1/S_forest-cabin-v1.png` (also `/workspace/forest-cabin-work/`)
- T Spider Lair: `/workspace/blobplatformer/assets/backgrounds/fortress-bg-v3-T-spider-queen-lair/`
- U, K, Z, Y, X, CQ, W, RT, V: `/workspace/blobplatformer/assets/backgrounds/fortress-bg-v4-*/` (work files also in `/workspace/fortress-bg-v4-work/`)

## Connections and locks

See `world-map/connections.json`. Notable locks and puzzles (layout only):

1. **S cabin gate** (`GATE7` at x=2400) — the right exit to D stays closed until the father has been talked to.
2. **Armory key → Bone Shrine grate** — key on the high shelf in U (x=2040, y=661). The grate `GATE9` sits over the Q hatch down to L (Great Hall).
3. **Z sluice valve** — the east channel is a drowning trap until the valve on the back plinth is turned; then the sluice under the plinth lifts and a stash is reachable.
4. **W winch / portcullis** — the hatch between W and B (Inner Yard) is closed until the winch on the left walkway is turned.
5. **V vault bolts** — draw I → II → III (bolt x = 1284, 1510, 1060). A wrong bolt drops ceiling spikes. Opening spawns three chests. A swinging blade covers the left shelf.
6. **J ritual braziers** — light west stone (300,1100), then east stone (2110,1070), then high altar (1230,860). Wrong order resets. A chest appears at (1280, 1408).
7. **Passages** — RT rooftops door ↔ M Cage Hall top beam; O shaft top ↔ M floor trapdoor.

There are 12 secrets in v7-test3 (cracked panels, fireplace nook, hanging keys, sluice stash, spider-lair offerings). They are listed per room under `secrets` / pickups.

## What this bundle does not include

- Enemy and boss sprites, placements, and AI.
- Hero, NPC, tile, torch, and prop sprite sheets (only positions for torches / banners / cages).
- Father / daughter quest logic (the father is in S; the daughter's cage is in N at x=2150).
- Engine hooks: Blob exits are markers. They do not by themselves load a Gang of Assassin v3 map.

## Totals for the cloud agent

- 28 rooms, layouts + backgrounds + world-map connections.
- Contact sheet: `contact-sheet.png` (2784×1264).
- Platforms 229, ladders 42, stairs 15, exits+passages 74, hook rings 38, hide spots 110, traps 20, chests 23.

