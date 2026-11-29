import type { CharacterId, CoopGameMode, RaidId, WeaponId } from './types';
import type { RaidChallengeId } from './raidChallenges';

export interface RemoteRoomMember {
  id: string;
  slotIndex: number;
  name: string;
  characterId: CharacterId;
  weapon: WeaponId;
  skin: string;
  isBot: boolean;
  isHost: boolean;
  ready: boolean;
  alive: boolean;
  hp: number;
  maxHp: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: 1 | -1;
  attackState: string;
  arenaKills: number;
}

export interface RemoteCoopRoom {
  code: string;
  hostId: string;
  mode: CoopGameMode;
  phase: 'lobby' | 'raid' | 'arena' | 'arena_result';
  raidId: RaidId;
  challenges: RaidChallengeId[];
  members: RemoteRoomMember[];
  arenaWinnerId: string | null;
  arenaWinnerName: string | null;
}

export interface OpenRoomSummary {
  code: string;
  hostName: string;
  mode: CoopGameMode;
  playerCount: number;
  humanCount: number;
  botCount: number;
  phase: 'lobby' | 'raid' | 'arena' | 'arena_result';
}

export interface RemotePlayerSync {
  playerId: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: 1 | -1;
  hp: number;
  maxHp: number;
  alive: boolean;
  attackState: string;
  characterId: CharacterId;
  weapon: WeaponId;
  stageIndex: number;
}

export interface ArenaHitPacket {
  attackerId: string;
  targetId: string;
  damage: number;
  sourceX: number;
}

export interface MultiplayerSnapshot {
  connected: boolean;
  clientId: string | null;
  room: RemoteCoopRoom | null;
  openRooms: OpenRoomSummary[];
  error: string | null;
}

type Listener = (snap: MultiplayerSnapshot) => void;

export class MultiplayerClient {
  private ws: WebSocket | null = null;
  private reconnectTimer: number | null = null;
  private listeners = new Set<Listener>();
  private state: MultiplayerSnapshot = {
    connected: false,
    clientId: null,
    room: null,
    openRooms: [],
    error: null,
  };

  public onRaidStart: ((raidId: RaidId, challenges: RaidChallengeId[], room: RemoteCoopRoom) => void) | null = null;
  public onArenaStart: ((room: RemoteCoopRoom) => void) | null = null;
  public onArenaHit: ((pkt: ArenaHitPacket) => void) | null = null;
  public onArenaWinner: ((winnerId: string, winnerName: string, room: RemoteCoopRoom) => void) | null = null;
  public onRemotePlayerState: ((pkt: RemotePlayerSync) => void) | null = null;

  public connect(): void {
    if (typeof window === 'undefined') return;
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
      return;
    }
    const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const url = `${proto}//${window.location.host}/ws`;
    try {
      const ws = new WebSocket(url);
      this.ws = ws;

      ws.onopen = () => {
        this.state = { ...this.state, connected: true, error: null };
        this.emit();
        this.send({ type: 'room:list' });
      };

      ws.onmessage = (ev) => {
        let msg: Record<string, unknown>;
        try {
          msg = JSON.parse(String(ev.data)) as Record<string, unknown>;
        } catch {
          return;
        }
        const type = String(msg.type ?? '');
        if (type === 'welcome') {
          this.state = {
            ...this.state,
            connected: true,
            clientId: String(msg.clientId ?? ''),
            openRooms: Array.isArray(msg.rooms) ? (msg.rooms as OpenRoomSummary[]) : [],
            error: null,
          };
          this.emit();
        } else if (type === 'room:list') {
          this.state = {
            ...this.state,
            openRooms: Array.isArray(msg.rooms) ? (msg.rooms as OpenRoomSummary[]) : [],
          };
          this.emit();
        } else if (type === 'room:state') {
          this.state = {
            ...this.state,
            room: msg.room as RemoteCoopRoom,
            error: null,
          };
          this.emit();
        } else if (type === 'room:left') {
          this.state = { ...this.state, room: null, error: null };
          this.emit();
        } else if (type === 'room:error') {
          this.state = { ...this.state, error: String(msg.message ?? 'Multiplayer error') };
          this.emit();
        } else if (type === 'raid:start') {
          const room = msg.room as RemoteCoopRoom;
          this.state = { ...this.state, room, error: null };
          this.emit();
          this.onRaidStart?.(
            (msg.raidId as RaidId) ?? room.raidId,
            (msg.challenges as RaidChallengeId[]) ?? room.challenges ?? [],
            room
          );
        } else if (type === 'arena:start') {
          const room = msg.room as RemoteCoopRoom;
          this.state = { ...this.state, room, error: null };
          this.emit();
          this.onArenaStart?.(room);
        } else if (type === 'arena:hit') {
          this.onArenaHit?.({
            attackerId: String(msg.attackerId ?? ''),
            targetId: String(msg.targetId ?? ''),
            damage: Number(msg.damage ?? 1),
            sourceX: Number(msg.sourceX ?? 0),
          });
        } else if (type === 'arena:winner') {
          const room = msg.room as RemoteCoopRoom;
          this.state = { ...this.state, room };
          this.emit();
          this.onArenaWinner?.(String(msg.winnerId ?? ''), String(msg.winnerName ?? 'Champion'), room);
        } else if (type === 'player:state') {
          this.onRemotePlayerState?.(msg as unknown as RemotePlayerSync);
        }
      };

      ws.onclose = () => {
        this.ws = null;
        this.state = { ...this.state, connected: false };
        this.emit();
        if (this.reconnectTimer !== null) window.clearTimeout(this.reconnectTimer);
        this.reconnectTimer = window.setTimeout(() => this.connect(), 2200);
      };

      ws.onerror = () => {
        // Handled on close
      };
    } catch {
      this.state = { ...this.state, connected: false };
      this.emit();
    }
  }

  public disconnect(): void {
    if (this.reconnectTimer !== null) {
      window.clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.ws?.close();
    this.ws = null;
  }

  public subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    fn(this.state);
    return () => this.listeners.delete(fn);
  }

  public getSnapshot(): MultiplayerSnapshot {
    return this.state;
  }

  private emit(): void {
    for (const fn of this.listeners) fn(this.state);
  }

  private send(payload: Record<string, unknown>): boolean {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return false;
    this.ws.send(JSON.stringify(payload));
    return true;
  }

  public clearError(): void {
    if (this.state.error) {
      this.state = { ...this.state, error: null };
      this.emit();
    }
  }

  public refreshRooms(): void {
    this.send({ type: 'room:list' });
  }

  public createRoom(
    name: string,
    characterId: CharacterId,
    weapon: WeaponId,
    skin: string,
    mode: CoopGameMode = 'standard'
  ): void {
    this.send({ type: 'room:create', name, characterId, weapon, skin, mode });
  }

  public setMode(mode: CoopGameMode): void {
    this.send({ type: 'room:set_mode', mode });
  }

  public joinRoom(code: string, name: string, characterId: CharacterId, weapon: WeaponId, skin: string): void {
    this.send({ type: 'room:join', code, name, characterId, weapon, skin });
  }

  public leaveRoom(): void {
    this.send({ type: 'room:leave' });
    this.state = { ...this.state, room: null, error: null };
    this.emit();
  }

  public updateHero(name: string, characterId: CharacterId, weapon: WeaponId, skin: string): void {
    this.send({ type: 'room:update_hero', name, characterId, weapon, skin });
  }

  public addBot(characterId?: CharacterId): void {
    this.send({ type: 'room:add_bot', characterId });
  }

  public updateBot(botId: string, characterId: CharacterId): void {
    this.send({ type: 'room:update_bot', botId, characterId });
  }

  public removeBot(botId: string): void {
    this.send({ type: 'room:remove_bot', botId });
  }

  public startRaid(raidId: RaidId, challenges: RaidChallengeId[], mode?: CoopGameMode): void {
    this.send({ type: 'room:start_raid', raidId, challenges, mode });
  }

  public sendPlayerState(pkt: Omit<RemotePlayerSync, 'playerId'>): void {
    this.send({ type: 'player:state', ...pkt });
  }

  public notifyBossDefeated(): void {
    this.send({ type: 'raid:boss_defeated' });
  }

  public sendArenaHit(targetId: string, damage: number, sourceX: number): void {
    this.send({ type: 'arena:hit', targetId, damage, sourceX });
  }

  public declareArenaWinner(winnerId: string, winnerName: string): void {
    this.send({ type: 'arena:winner', winnerId, winnerName });
  }

  public returnToLobby(): void {
    this.send({ type: 'room:return_lobby' });
  }
}
