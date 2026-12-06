# Secret Goblin Fortress

Playable raid on the All stage list. Not in the offer pool. Each room is one still screen.

## Done
- Raid id `secret_goblin_fortress` and environment `secret_goblin`.
- Shown on the All list through `RAID_ORDER`. `STANDARD_RAID_ORDER` is unchanged.
- 28 WebP backgrounds in `public/secret-goblin-fortress/`. Layout JSON in `src/game/secretGoblinFortress/`.
- Each room is one still screen. The camera is locked and the whole painting fits the play view. Collision is scaled so a hunter at playerScale 1.35 matches the Blob hero-to-door ratio (Blob hero 100px, doorway 256px).
- Shell solids and decks are platforms. Stairs are stepped one-way platforms. Ladders are climb volumes. Exits are wooden doors on the openings.
- The bundle has no enemy spawn list and no tile or enemy sprite sheets. Rooms use the closest Gang of Assassin goblins as stand-ins.
- Exit doors name a target room and an arrival point. Older raids still advance `stageIndex + 1`.
- Blob loot indexes are inert chest / secret-cache placeholders. See `SECRET_GOBLIN_LOOT_PLACEHOLDERS`.
- Standalone build: `builds/test-pr13-secret-goblin-fortress.html`.
- Headless walk of all 28 rooms. The player stands on the floor in every room. Climbing a cabin ladder moves the hero up the climb volume.

## Still unfinished
- Puzzle locks, the father, the daughter's cage, levers, keys, braziers, and books are markers only. They do not run.
- Traps do not damage or block. Hook rings are not wired. Signs are not drawn.
- The Market counter solid has `x` set to the string `"x"` in the Blob JSON, so it was not placed. One Market shadow with `x` `"x-40"` was skipped.
- Ceiling doors sit on the nearest ladder or deck the player can reach.
