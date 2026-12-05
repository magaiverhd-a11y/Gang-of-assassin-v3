// v17 TEST: Frost Warden sound pack (audio v2, Magaiver's picks of Dec 4 2026).
// Music (own channel = sound.music bus): M01 floors 1-2, M02 floor 3, M03 floor 4, M04 floor 5 outside the fight, M05 boss fight. M06 is NOT used.
// Ambience (own channel = sound.ambience bus): A01-A04 on floors 1-4, A06 in the boss fight. A05 is skipped on purpose (no replacement).
// SFX: player / environment / enemy / boss clips are played through sound.frostSfx() (see audio.ts). B02 is NOT used (human voice).
import { sound } from '../audio';
import { audioUrl } from '../audioManifest';
import { frostSnd } from './frostSoundState';
import type { GameEngine } from '../engine';

type Want = { music: string | null; amb: string | null };

const MUSIC_VOL = 0.9;
const AMB_VOL = 1;

class FrostSound {
  /** True while this module owns music + ambience (the old director is silent). */
  tookOver = false;
  private musicEls = new Map<string, { el: HTMLAudioElement; gain: GainNode }>();
  private musicLoading = new Set<string>();
  private curMusic: string | null = null;
  private ambVoice: { id: string; src: AudioBufferSourceNode; gain: GainNode } | null = null;
  private ambWant: string | null = null;
  private ambTok = 0;
  private envTimers: Record<string, number> = {};
  private preloaded = false;
  private prevFloor = -1;
  /** Debug / test info. */
  debug = { music: null as string | null, amb: null as string | null, floor: 0, fight: false, active: false };

  private floorOf(engine: GameEngine): number {
    const st = engine.currentStage;
    if (engine.lakeBoss || st.isBigBossRoom) return 5;
    return Math.max(1, Math.min(4, st.roomNumber || engine.stageIndex + 1));
  }

  private lakeEngaged = false;
  private fightOn(engine: GameEngine): boolean {
    const lb = engine.lakeBoss;
    if (!lb) this.lakeEngaged = false;
    if (lb) {
      // the opening "red glow under the ice" stays on M04; the boss theme hits when she first rises, and ends with her defeat
      if (lb.phase !== 'submerged') this.lakeEngaged = true;
      return this.lakeEngaged && lb.phase !== 'defeated';
    }
    const p = engine.player;
    return engine.enemies.some((e) => e.isBoss && !e.dead && (e.alerted || (Math.abs(e.x - p.x) < 950 && Math.abs(e.y - p.y) < 700)));
  }

  private wantFor(floor: number, fight: boolean): Want {
    if (floor === 5) return fight ? { music: 'M05', amb: 'A06' } : { music: 'M04', amb: null };
    return { music: floor <= 2 ? 'M01' : floor === 3 ? 'M02' : 'M03', amb: 'A0' + floor };
  }

  /** Returns true when the new pack owns the soundtrack this frame (the old director must stay silent). */
  update(engine: GameEngine, dt: number): boolean {
    const ctx = sound.context;
    const status = engine.status;
    const inFrost = engine.activeRaidId === 'frost_wardens' && !engine.currentStage.isCamp;
    const playing = status === 'PLAYING' || status === 'CHOOSING_UPGRADE' || status === 'CRAFTING' || status === 'INVENTORY' || status === 'MAP';
    const end = status === 'VICTORY' || status === 'GAME_OVER';
    const eligible = frostSnd.newOn && inFrost && (playing || (end && this.tookOver));
    frostSnd.active = frostSnd.newOn && inFrost && playing;
    this.debug.active = frostSnd.active;
    if (!eligible) {
      if (this.tookOver) this.stopAll(1.2);
      this.tookOver = false;
      frostSnd.floor = 0;
      return false;
    }
    if (!ctx || ctx.state !== 'running' || !sound.isMixerReady) return this.tookOver;
    if (!this.tookOver) {
      this.tookOver = true;
      this.prevFloor = -1;
    }
    if (!this.preloaded) {
      this.preloaded = true;
      sound.preloadFrostSfx();
    }
    if (end) {
      this.stopAll(status === 'VICTORY' ? 1.5 : 2.6);
      return true;
    }
    const floor = this.floorOf(engine);
    const fight = this.fightOn(engine);
    frostSnd.floor = floor;
    this.debug.floor = floor;
    this.debug.fight = fight;
    const want = this.wantFor(floor, fight);
    this.setMusic(want.music);
    this.setAmb(want.amb);
    if (floor !== this.prevFloor) {
      this.prevFloor = floor;
      this.envTimers = {};
    }
    if (status === 'PLAYING') this.envSfx(floor, dt);
    return true;
  }

  private async setMusic(id: string | null): Promise<void> {
    if (id === this.curMusic) {
      const cur = id ? this.musicEls.get(id) : null;
      if (cur && cur.el.paused) cur.el.play().catch(() => {});
      return;
    }
    const ctx = sound.context;
    const bus = sound.music;
    if (!ctx || !bus) return;
    const old = this.curMusic ? this.musicEls.get(this.curMusic) : null;
    if (old) {
      old.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.5);
      const oe = old.el;
      setTimeout(() => {
        if (this.curMusic !== [...this.musicEls.entries()].find(([, v]) => v.el === oe)?.[0]) oe.pause();
      }, 3000);
    }
    this.curMusic = id;
    this.debug.music = id;
    if (!id) return;
    let m = this.musicEls.get(id);
    if (!m) {
      if (this.musicLoading.has(id)) return;
      this.musicLoading.add(id);
      try {
        const url = await audioUrl(`frost/music/${id}.mp3`);
        const el = new Audio(url);
        el.loop = true;
        el.preload = 'auto';
        const src = ctx.createMediaElementSource(el);
        const gain = ctx.createGain();
        gain.gain.value = 0;
        src.connect(gain).connect(bus);
        m = { el, gain };
        this.musicEls.set(id, m);
        sound.log.push({ t: Math.round(performance.now()), kind: 'music', event: 'frost_music', clip: id });
      } catch (err) {
        console.warn('[frostSound] music failed', id, err);
        this.musicLoading.delete(id);
        return;
      }
      this.musicLoading.delete(id);
    }
    if (this.curMusic !== id) return; // changed while loading
    m.el.play().catch(() => {});
    m.gain.gain.setTargetAtTime(MUSIC_VOL, ctx.currentTime, 0.7);
  }

  private async setAmb(id: string | null): Promise<void> {
    if (id === this.ambWant) return;
    this.ambWant = id;
    this.debug.amb = id;
    const my = ++this.ambTok;
    const ctx = sound.context;
    const bus = sound.ambience;
    if (!ctx || !bus) return;
    const old = this.ambVoice;
    if (old) {
      old.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.7);
      try { old.src.stop(ctx.currentTime + 3); } catch { /* stopped */ }
      this.ambVoice = null;
      const file = `frost/amb/${old.id}.mp3`;
      setTimeout(() => { if (this.ambWant !== old.id) sound.releaseBuffers((f) => f === file); }, 3500);
    }
    if (!id) return;
    const buf = await sound.loadBuffer(`frost/amb/${id}.mp3`);
    if (!buf || my !== this.ambTok) return;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(bus);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.connect(gain);
    src.start();
    gain.gain.setTargetAtTime(AMB_VOL, ctx.currentTime, 0.9);
    this.ambVoice = { id, src, gain };
    sound.log.push({ t: Math.round(performance.now()), kind: 'amb', event: 'frost_amb', clip: id });
  }

  private stopAll(sec: number): void {
    const ctx = sound.context;
    if (ctx) {
      for (const m of this.musicEls.values()) {
        m.gain.gain.setTargetAtTime(0, ctx.currentTime, sec / 3);
        const el = m.el;
        setTimeout(() => { if (!this.tookOver || this.curMusic === null) el.pause(); }, sec * 1000 + 300);
      }
      if (this.ambVoice) {
        this.ambVoice.gain.gain.setTargetAtTime(0, ctx.currentTime, sec / 3);
        try { this.ambVoice.src.stop(ctx.currentTime + sec + 0.3); } catch { /* stopped */ }
        this.ambVoice = null;
      }
    }
    this.curMusic = null;
    this.ambWant = null;
    this.ambTok++;
    this.debug.music = null;
    this.debug.amb = null;
  }

  /** Quiet environment one-shots (wind gusts, ice creaks, far cracks, icicles) on a random timer per floor. */
  private envSfx(floor: number, dt: number): void {
    const plan: Record<string, { floors: number[]; min: number; max: number; clips: string[]; gain: number }> = {
      wind: { floors: [1, 2, 5], min: 13, max: 26, clips: ['E01A', 'E01B', 'E01C'], gain: 0.55 },
      creak: { floors: [3, 4, 5], min: 17, max: 30, clips: ['E05'], gain: 0.6 },
      crack: { floors: [4, 5], min: 24, max: 40, clips: ['E03A', 'E03B', 'E03C'], gain: 0.5 },
      icicle: { floors: [3, 4], min: 20, max: 36, clips: ['E02A', 'E02B'], gain: 0.45 },
    };
    for (const k of Object.keys(plan)) {
      const p = plan[k];
      if (!p.floors.includes(floor)) continue;
      if (this.envTimers[k] === undefined) this.envTimers[k] = 3 + Math.random() * (p.min - 3);
      this.envTimers[k] -= dt;
      if (this.envTimers[k] <= 0) {
        this.envTimers[k] = p.min + Math.random() * (p.max - p.min);
        sound.frostSfx(p.clips, p.gain);
      }
    }
  }
}

export const frostSound = new FrostSound();
