import express from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { WebSocketServer, WebSocket } from 'ws';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

interface RoomMember {
  id: string;
  slotIndex: number;
  name: string;
  characterId: string;
  weapon: string;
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

interface CoopRoom {
  code: string;
  hostId: string;
  mode: 'standard' | 'assassination';
  phase: 'lobby' | 'raid' | 'arena' | 'arena_result';
  raidId: string;
  challenges: string[];
  members: RoomMember[];
  arenaWinnerId: string | null;
  arenaWinnerName: string | null;
  createdAt: number;
}

interface ClientInfo {
  id: string;
  name: string;
  roomCode: string | null;
  ws: WebSocket;
}

const rooms = new Map<string, CoopRoom>();
const clients = new Map<WebSocket, ClientInfo>();

const BOT_NAMES = [
  'Ser Alaric [BOT]',
  'Vespera [BOT]',
  'Kaelen [BOT]',
  'Nyx [BOT]',
  'Rowan [BOT]',
  'Isolde [BOT]',
];

const BOT_CHARACTERS = ['hunter', 'monk', 'wizard', 'assassin', 'minstrel', 'vanguard', 'bouncer', 'thief'];
const DEFAULT_WEAPON_FOR_CHAR: Record<string, string> = {
  hunter: 'whip',
  monk: 'ash_wraps',
  wizard: 'spire_staff',
  assassin: 'shadow_daggers',
  minstrel: 'ribbon_whip',
  vanguard: 'tower_shield',
  bouncer: 'kinetic_gauntlets',
  thief: 'junk_sling',
};

function makeId(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

function makeRoomCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  for (let tries = 0; tries < 40; tries++) {
    let code = '';
    for (let i = 0; i < 4; i++) {
      code += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    if (!rooms.has(code)) return code;
  }
  return `R${Math.floor(100 + Math.random() * 899)}`;
}

function safeSend(ws: WebSocket, payload: unknown): void {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

function broadcastRoom(room: CoopRoom, payload: unknown, exceptWs?: WebSocket): void {
  const raw = JSON.stringify(payload);
  for (const [ws, info] of clients.entries()) {
    if (info.roomCode === room.code && ws !== exceptWs && ws.readyState === WebSocket.OPEN) {
      ws.send(raw);
    }
  }
}

function serializeRoom(room: CoopRoom) {
  return {
    code: room.code,
    hostId: room.hostId,
    mode: room.mode,
    phase: room.phase,
    raidId: room.raidId,
    challenges: room.challenges,
    members: room.members,
    arenaWinnerId: room.arenaWinnerId,
    arenaWinnerName: room.arenaWinnerName,
  };
}

function listOpenRooms() {
  const list: Array<{
    code: string;
    hostName: string;
    mode: CoopRoom['mode'];
    playerCount: number;
    humanCount: number;
    botCount: number;
    phase: CoopRoom['phase'];
  }> = [];
  for (const room of rooms.values()) {
    const host = room.members.find((m) => m.id === room.hostId) ?? room.members[0];
    list.push({
      code: room.code,
      hostName: host?.name ?? 'Hunter',
      mode: room.mode,
      playerCount: room.members.length,
      humanCount: room.members.filter((m) => !m.isBot).length,
      botCount: room.members.filter((m) => m.isBot).length,
      phase: room.phase,
    });
  }
  return list;
}

function broadcastRoomList(): void {
  const payload = JSON.stringify({ type: 'room:list', rooms: listOpenRooms() });
  for (const [ws] of clients.entries()) {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(payload);
    }
  }
}

function reindexSlots(room: CoopRoom): void {
  room.members.forEach((m, idx) => {
    m.slotIndex = idx;
  });
}

function leaveCurrentRoom(info: ClientInfo): void {
  if (!info.roomCode) return;
  const room = rooms.get(info.roomCode);
  info.roomCode = null;
  if (!room) return;

  room.members = room.members.filter((m) => m.id !== info.id);
  const remainingHumans = room.members.filter((m) => !m.isBot);
  if (remainingHumans.length === 0) {
    rooms.delete(room.code);
  } else {
    if (room.hostId === info.id) {
      room.hostId = remainingHumans[0].id;
      room.members.forEach((m) => {
        m.isHost = m.id === room.hostId;
      });
    }
    reindexSlots(room);
    broadcastRoom(room, { type: 'room:state', room: serializeRoom(room) });
  }
  broadcastRoomList();
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, rooms: rooms.size, players: clients.size });
  });

  app.get('/api/rooms', (_req, res) => {
    res.json({ rooms: listOpenRooms() });
  });

  const exportHtmlPath = path.join(__dirname, 'dist', 'index.html');
  app.head('/api/export-html', (_req, res) => {
    if (fs.existsSync(exportHtmlPath)) {
      res.status(200).end();
    } else {
      res.status(404).end();
    }
  });

  app.get('/api/export-html', (_req, res) => {
    if (!fs.existsSync(exportHtmlPath)) {
      res.status(404).json({ error: 'Standalone HTML build not found yet.' });
      return;
    }
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="index.html"');
    res.sendFile(exportHtmlPath);
  });

  const server = http.createServer(app);
  const wss = new WebSocketServer({ server, path: '/ws' });

  wss.on('connection', (ws) => {
    const clientId = makeId('p');
    const info: ClientInfo = {
      id: clientId,
      name: `Hunter ${clientId.slice(-3).toUpperCase()}`,
      roomCode: null,
      ws,
    };
    clients.set(ws, info);

    safeSend(ws, {
      type: 'welcome',
      clientId,
      rooms: listOpenRooms(),
    });

    ws.on('message', (raw) => {
      let msg: Record<string, unknown>;
      try {
        msg = JSON.parse(String(raw)) as Record<string, unknown>;
      } catch {
        return;
      }

      const type = String(msg.type ?? '');

      if (type === 'room:list') {
        safeSend(ws, { type: 'room:list', rooms: listOpenRooms() });
        return;
      }

      if (type === 'room:create') {
        leaveCurrentRoom(info);
        const name = String(msg.name ?? info.name).trim().slice(0, 18) || info.name;
        const characterId = String(msg.characterId ?? 'hunter');
        const weapon = String(msg.weapon ?? DEFAULT_WEAPON_FOR_CHAR[characterId] ?? 'whip');
        const skin = String(msg.skin ?? 'default');
        info.name = name;

        const code = makeRoomCode();
        const mode: CoopRoom['mode'] =
          msg.mode === 'assassination' ? 'assassination' : 'standard';
        const room: CoopRoom = {
          code,
          hostId: info.id,
          mode,
          phase: 'lobby',
          raidId: 'nocturne_castle',
          challenges: [],
          arenaWinnerId: null,
          arenaWinnerName: null,
          createdAt: Date.now(),
          members: [
            {
              id: info.id,
              slotIndex: 0,
              name,
              characterId,
              weapon,
              skin,
              isBot: false,
              isHost: true,
              ready: true,
              alive: true,
              hp: 10,
              maxHp: 10,
              x: 120,
              y: 520,
              vx: 0,
              vy: 0,
              facing: 1,
              attackState: 'idle',
              arenaKills: 0,
            },
          ],
        };
        rooms.set(code, room);
        info.roomCode = code;
        safeSend(ws, { type: 'room:state', room: serializeRoom(room) });
        broadcastRoomList();
        return;
      }

      if (type === 'room:join') {
        const code = String(msg.code ?? '').trim().toUpperCase();
        const room = rooms.get(code);
        if (!room) {
          safeSend(ws, { type: 'room:error', message: `Room "${code}" not found.` });
          return;
        }
        if (room.phase !== 'lobby') {
          safeSend(ws, { type: 'room:error', message: `Room "${code}" is already in a raid.` });
          return;
        }
        if (room.members.length >= 4) {
          // If there is a bot, replace one bot so a real player can join!
          const botIdx = room.members.findIndex((m) => m.isBot);
          if (botIdx >= 0) {
            room.members.splice(botIdx, 1);
          } else {
            safeSend(ws, { type: 'room:error', message: `Room "${code}" is full (4/4).` });
            return;
          }
        }
        leaveCurrentRoom(info);
        const name = String(msg.name ?? info.name).trim().slice(0, 18) || info.name;
        const characterId = String(msg.characterId ?? 'hunter');
        const weapon = String(msg.weapon ?? DEFAULT_WEAPON_FOR_CHAR[characterId] ?? 'whip');
        const skin = String(msg.skin ?? 'default');
        info.name = name;
        info.roomCode = code;

        room.members.push({
          id: info.id,
          slotIndex: room.members.length,
          name,
          characterId,
          weapon,
          skin,
          isBot: false,
          isHost: false,
          ready: true,
          alive: true,
          hp: 10,
          maxHp: 10,
          x: 120,
          y: 520,
          vx: 0,
          vy: 0,
          facing: 1,
          attackState: 'idle',
          arenaKills: 0,
        });
        reindexSlots(room);
        broadcastRoom(room, { type: 'room:state', room: serializeRoom(room) });
        broadcastRoomList();
        return;
      }

      if (type === 'room:leave') {
        leaveCurrentRoom(info);
        safeSend(ws, { type: 'room:left' });
        return;
      }

      if (!info.roomCode) return;
      const room = rooms.get(info.roomCode);
      if (!room) return;

      if (type === 'room:update_hero') {
        const me = room.members.find((m) => m.id === info.id);
        if (!me) return;
        if (typeof msg.name === 'string' && msg.name.trim()) {
          me.name = msg.name.trim().slice(0, 18);
          info.name = me.name;
        }
        if (typeof msg.characterId === 'string') me.characterId = msg.characterId;
        if (typeof msg.weapon === 'string') me.weapon = msg.weapon;
        if (typeof msg.skin === 'string') me.skin = msg.skin;
        broadcastRoom(room, { type: 'room:state', room: serializeRoom(room) });
        return;
      }

      if (type === 'room:add_bot') {
        if (room.hostId !== info.id || room.members.length >= 4) return;
        const requestedChar =
          typeof msg.characterId === 'string' && BOT_CHARACTERS.includes(msg.characterId)
            ? msg.characterId
            : BOT_CHARACTERS[room.members.length % BOT_CHARACTERS.length];
        const usedNames = new Set(room.members.map((m) => m.name));
        const botName =
          BOT_NAMES.find((n) => !usedNames.has(n)) ?? `Bot Hunter ${room.members.length + 1}`;
        const botMember: RoomMember = {
          id: makeId('bot'),
          slotIndex: room.members.length,
          name: botName,
          characterId: requestedChar,
          weapon: DEFAULT_WEAPON_FOR_CHAR[requestedChar] ?? 'whip',
          skin: 'default',
          isBot: true,
          isHost: false,
          ready: true,
          alive: true,
          hp: 12,
          maxHp: 12,
          x: 120,
          y: 520,
          vx: 0,
          vy: 0,
          facing: 1,
          attackState: 'idle',
          arenaKills: 0,
        };
        room.members.push(botMember);
        reindexSlots(room);
        broadcastRoom(room, { type: 'room:state', room: serializeRoom(room) });
        broadcastRoomList();
        return;
      }

      if (type === 'room:update_bot') {
        if (room.hostId !== info.id) return;
        const botId = String(msg.botId ?? '');
        const bot = room.members.find((m) => m.id === botId && m.isBot);
        if (!bot) return;
        if (typeof msg.characterId === 'string' && BOT_CHARACTERS.includes(msg.characterId)) {
          bot.characterId = msg.characterId;
          bot.weapon = DEFAULT_WEAPON_FOR_CHAR[msg.characterId] ?? 'whip';
        }
        broadcastRoom(room, { type: 'room:state', room: serializeRoom(room) });
        return;
      }

      if (type === 'room:remove_bot') {
        if (room.hostId !== info.id) return;
        const botId = String(msg.botId ?? '');
        const idx = room.members.findIndex((m) => m.id === botId && m.isBot);
        if (idx < 0) return;
        room.members.splice(idx, 1);
        reindexSlots(room);
        broadcastRoom(room, { type: 'room:state', room: serializeRoom(room) });
        broadcastRoomList();
        return;
      }

      if (type === 'room:set_mode') {
        if (room.hostId !== info.id) return;
        room.mode = msg.mode === 'assassination' ? 'assassination' : 'standard';
        broadcastRoom(room, { type: 'room:state', room: serializeRoom(room) });
        broadcastRoomList();
        return;
      }

      if (type === 'room:start_raid') {
        if (room.hostId !== info.id) return;
        room.phase = 'raid';
        if (msg.mode === 'assassination' || msg.mode === 'standard') {
          room.mode = msg.mode;
        }
        room.raidId = String(msg.raidId ?? 'nocturne_castle');
        room.challenges = Array.isArray(msg.challenges) ? msg.challenges.map(String) : [];
        room.arenaWinnerId = null;
        room.arenaWinnerName = null;
        for (const m of room.members) {
          m.alive = true;
          m.arenaKills = 0;
        }
        broadcastRoom(room, {
          type: 'raid:start',
          room: serializeRoom(room),
          raidId: room.raidId,
          challenges: room.challenges,
          mode: room.mode,
        });
        broadcastRoomList();
        return;
      }

      if (type === 'player:state') {
        const me = room.members.find((m) => m.id === info.id);
        if (!me) return;
        me.x = Number(msg.x ?? me.x);
        me.y = Number(msg.y ?? me.y);
        me.vx = Number(msg.vx ?? 0);
        me.vy = Number(msg.vy ?? 0);
        me.facing = msg.facing === -1 ? -1 : 1;
        me.hp = Number(msg.hp ?? me.hp);
        me.maxHp = Number(msg.maxHp ?? me.maxHp);
        me.alive = Boolean(msg.alive ?? true);
        me.attackState = String(msg.attackState ?? 'idle');
        if (typeof msg.characterId === 'string') me.characterId = msg.characterId;
        if (typeof msg.weapon === 'string') me.weapon = msg.weapon;
        broadcastRoom(
          room,
          {
            type: 'player:state',
            playerId: info.id,
            x: me.x,
            y: me.y,
            vx: me.vx,
            vy: me.vy,
            facing: me.facing,
            hp: me.hp,
            maxHp: me.maxHp,
            alive: me.alive,
            attackState: me.attackState,
            characterId: me.characterId,
            weapon: me.weapon,
            stageIndex: Number(msg.stageIndex ?? 0),
          },
          ws
        );
        return;
      }

      if (type === 'raid:boss_defeated') {
        if (room.phase !== 'raid') return;
        room.phase = 'arena';
        room.arenaWinnerId = null;
        room.arenaWinnerName = null;
        for (const m of room.members) {
          m.alive = true;
          m.arenaKills = 0;
        }
        broadcastRoom(room, {
          type: 'arena:start',
          room: serializeRoom(room),
          raidId: room.raidId,
        });
        broadcastRoomList();
        return;
      }

      if (type === 'arena:hit') {
        const targetId = String(msg.targetId ?? '');
        const damage = Math.max(1, Math.min(8, Number(msg.damage ?? 1)));
        const sourceX = Number(msg.sourceX ?? 0);
        broadcastRoom(
          room,
          {
            type: 'arena:hit',
            attackerId: info.id,
            targetId,
            damage,
            sourceX,
          },
          ws
        );
        return;
      }

      if (type === 'arena:winner') {
        if (room.phase === 'arena_result') return;
        room.phase = 'arena_result';
        room.arenaWinnerId = String(msg.winnerId ?? '');
        room.arenaWinnerName = String(msg.winnerName ?? 'Champion');
        broadcastRoom(room, {
          type: 'arena:winner',
          winnerId: room.arenaWinnerId,
          winnerName: room.arenaWinnerName,
          room: serializeRoom(room),
        });
        broadcastRoomList();
        return;
      }

      if (type === 'room:return_lobby') {
        room.phase = 'lobby';
        room.arenaWinnerId = null;
        room.arenaWinnerName = null;
        broadcastRoom(room, { type: 'room:state', room: serializeRoom(room) });
        broadcastRoomList();
        return;
      }
    });

    ws.on('close', () => {
      leaveCurrentRoom(info);
      clients.delete(ws);
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
