// v17 TEST: shared flags for the Frost Warden sound pack (audio v2). No imports, so audio.ts / engine.ts can read it safely.
export const frostSnd = {
  /** Locked on: Frost Warden sound pack (audio v2). The old/new switch is not wired. */
  newOn: true,
  /** True only while the new pack is really playing (Frost Warden raid, not camp, switch on). */
  active: false,
  /** 1-4 = floors, 5 = lake arena. */
  floor: 0,
};
