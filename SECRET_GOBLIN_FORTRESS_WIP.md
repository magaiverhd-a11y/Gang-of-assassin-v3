# WIP: Secret Goblin Fortress

Work was stopped before any game code or assets were added. This note is the only commit so the draft PR can exist.

## Done
- Read how raids, stages, rooms, platforms, and exit doors work (linear `exit_door` advances `stageIndex + 1`).
- Read the Blob bundle README, world-map connections, and room layouts (28 rooms, 2560×1600, Y-down).
- Confirmed there is no ladder type today. Climbables must not be turned into platforms.
- Confirmed stage select lists raids from `RAID_ORDER` / `STANDARD_RAID_ORDER`, and `RaidId` is a closed union (`RAIDS`, `RAIDS_BY_ID`, `RAID_BOSS_CHARM`, `RAID_BTN_BG`, `BIOME_ROSTERS`, raid emblem switch).

## Unfinished
- No branch implementation, no new raid id, no stage select entry.
- Layouts and WebP backgrounds were not copied into the repo.
- No collision conversion, exits, ladders, chests, or markers.
- No build, headless walk, or in-game screenshots.

## Next steps
1. Add raid id `secret_goblin_fortress` and environment `secret_goblin` without changing other raids' offer pool (`STANDARD_RAID_ORDER` stays as-is; show the stage on the All list via `RAID_ORDER`).
2. Copy the 28 WebP backgrounds into `public/secret-goblin-fortress/` and the layout JSON into `src/game/secretGoblinFortress/`. Do not overwrite existing assets.
3. Convert each room to a `StageDef`: shell solids and decks as platforms, stairs as stepped one-way platforms, ladders as climb volumes (never platforms). No enemies. Puzzle locks, the father, and the daughter's cage stay non-functional markers. Exits stay unlocked so every room is reachable.
4. Extend `exit_door` with an optional target room and arrival point so the world-map graph works. Existing doors keep linear behavior.
5. Draw each room's WebP in world space and keep exit doors on the existing interactable sprite.
6. Map Blob loot indexes onto existing chests / secret caches, or leave them as labeled placeholders, and record which.
7. Build, run a headless walk through all 28 rooms, screenshot several rooms, then mark the PR ready. Do not merge.
