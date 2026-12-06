import type { Role } from './champions';

export interface PlayerPoolEntry {
  championId: string;
  games: number;
  winRate: number;
  kda: number;
  gd15: number;
  priorityBan?: boolean;
}

export interface PlayerScouting {
  ign: string;
  role: Role;
  fearlessDepth: number; // 0-100
  avgCsMin: number;
  killParticipation: number;
  pool: PlayerPoolEntry[];
}

export interface MapHotspot {
  id: string;
  label: string;
  x: number; // 0-100 on Summoner's Rift SVG
  y: number; // 0-100
  type: 'gank' | 'ward' | 'objective' | 'first-blood';
  intensity: number; // 1-100
  timestamp: string;
  detail: string;
}

export interface TeamScoutingProfile {
  id: string;
  name: string;
  shortName: string;
  region: string;
  dataSource: 'GRID Sample Dataset' | 'GRID JSON Import';
  gamesAnalyzed: number;
  blueWinRate: number;
  redWinRate: number;
  avgGameDurationMin: number;
  firstBloodRate: number;
  firstTowerRate: number;
  voidgrubControl: number;
  dragonControl: number;
  baronControl: number;
  earlyJungleSplit: { top: number; mid: number; bot: number };
  signatureStyle: string;
  coachNotes: string[];
  players: PlayerScouting[];
  hotspots: MapHotspot[];
}

export const TEAM_PROFILES: TeamScoutingProfile[] = [
  {
    id: 'c9',
    name: 'Cloud9',
    shortName: 'C9',
    region: 'LCS / LTA North',
    dataSource: 'GRID Sample Dataset',
    gamesAnalyzed: 28,
    blueWinRate: 68,
    redWinRate: 57,
    avgGameDurationMin: 31.4,
    firstBloodRate: 64,
    firstTowerRate: 61,
    voidgrubControl: 66,
    dragonControl: 58,
    baronControl: 63,
    earlyJungleSplit: { top: 44, mid: 28, bot: 28 },
    signatureStyle: 'High-tempo Top/Jungle skirmish & Voidgrub prio into 20-minute Baron force',
    coachNotes: [
      'Prioritizes early Jungle-Mid 2v2 around 6:00 Voidgrub spawn (66% control rate).',
      'Strongest on Blue side when securing flex picks (Rumble / Ambessa / Yone) on B1.',
      'In Fearless Game 3+, deep engage support pool (Rell, Rakan, Nautilus, Alistar) creates draft leverage.',
    ],
    players: [
      {
        ign: 'Thanatos',
        role: 'TOP',
        fearlessDepth: 88,
        avgCsMin: 8.6,
        killParticipation: 63,
        pool: [
          { championId: 'ksante', games: 7, winRate: 71, kda: 4.8, gd15: 380, priorityBan: true },
          { championId: 'ambessa', games: 6, winRate: 83, kda: 5.2, gd15: 510, priorityBan: true },
          { championId: 'rumble', games: 5, winRate: 60, kda: 3.9, gd15: 290 },
          { championId: 'gnar', games: 4, winRate: 75, kda: 4.1, gd15: 210 },
        ],
      },
      {
        ign: 'Blaber',
        role: 'JGL',
        fearlessDepth: 92,
        avgCsMin: 6.4,
        killParticipation: 76,
        pool: [
          { championId: 'viego', games: 6, winRate: 83, kda: 5.6, gd15: 420, priorityBan: true },
          { championId: 'vi', games: 6, winRate: 67, kda: 4.4, gd15: 260 },
          { championId: 'xinzhao', games: 5, winRate: 80, kda: 4.9, gd15: 390 },
          { championId: 'skarn', games: 4, winRate: 75, kda: 5.1, gd15: 190 },
        ],
      },
      {
        ign: 'Loki',
        role: 'MID',
        fearlessDepth: 84,
        avgCsMin: 9.1,
        killParticipation: 71,
        pool: [
          { championId: 'azir', games: 7, winRate: 71, kda: 5.4, gd15: 310, priorityBan: true },
          { championId: 'ahri', games: 6, winRate: 67, kda: 5.9, gd15: 180 },
          { championId: 'yone', games: 5, winRate: 80, kda: 4.6, gd15: 290 },
          { championId: 'aurora', games: 4, winRate: 75, kda: 4.8, gd15: 240 },
        ],
      },
      {
        ign: 'Zven',
        role: 'BOT',
        fearlessDepth: 90,
        avgCsMin: 9.4,
        killParticipation: 72,
        pool: [
          { championId: 'varus', games: 7, winRate: 71, kda: 5.8, gd15: 340 },
          { championId: 'kaisa', games: 6, winRate: 67, kda: 6.1, gd15: 190 },
          { championId: 'ezreal', games: 5, winRate: 80, kda: 6.4, gd15: 260 },
          { championId: 'ashe', games: 4, winRate: 75, kda: 5.2, gd15: 220 },
        ],
      },
      {
        ign: 'Vulcan',
        role: 'SUP',
        fearlessDepth: 91,
        avgCsMin: 1.4,
        killParticipation: 78,
        pool: [
          { championId: 'rell', games: 7, winRate: 71, kda: 4.3, gd15: 110, priorityBan: true },
          { championId: 'nautilus', games: 6, winRate: 67, kda: 3.8, gd15: 80 },
          { championId: 'rakan', games: 5, winRate: 80, kda: 5.4, gd15: 140 },
          { championId: 'alistar', games: 4, winRate: 75, kda: 4.6, gd15: 90 },
        ],
      },
    ],
    hotspots: [
      { id: 'c9-1', label: 'Top Voidgrub Pit', x: 34, y: 31, type: 'objective', intensity: 92, timestamp: '06:15', detail: 'C9 secures 66% of first Voidgrubs with Top+Mid prio.' },
      { id: 'c9-2', label: 'Top Tri-Brush Dive', x: 22, y: 18, type: 'gank', intensity: 85, timestamp: '04:10', detail: 'Blaber 3-camp into top dive on wave 4 crash.' },
      { id: 'c9-3', label: 'Mid Pixel Ward', x: 44, y: 45, type: 'ward', intensity: 78, timestamp: '03:20', detail: 'Support roam timing to track enemy raptor camp.' },
      { id: 'c9-4', label: 'Dragon River Entry', x: 64, y: 69, type: 'objective', intensity: 70, timestamp: '11:40', detail: 'Trades 1st dragon for Voidgrubs, contests 2nd dragon.' },
    ],
  },
  {
    id: 'tl',
    name: 'Team Liquid',
    shortName: 'TL',
    region: 'LCS / LTA North',
    dataSource: 'GRID Sample Dataset',
    gamesAnalyzed: 26,
    blueWinRate: 64,
    redWinRate: 62,
    avgGameDurationMin: 33.8,
    firstBloodRate: 54,
    firstTowerRate: 68,
    voidgrubControl: 58,
    dragonControl: 69,
    baronControl: 65,
    earlyJungleSplit: { top: 24, mid: 29, bot: 47 },
    signatureStyle: 'Structured Bot-lane prio & lane-swap macro into Dragon Soul choke',
    coachNotes: [
      '47% of early jungle pathing funnels toward Bot lane for 1st Dragon + plates.',
      'High priority on lane-dominant ADCs (Kalista / Varus / Ziggs) + tank frontline (Skarner / Sejuani).',
      'Punish in Fearless Game 2-3 by banning Kalista/Ziggs early and forcing non-comfort scaling bot lanes.',
    ],
    players: [
      {
        ign: 'Impact',
        role: 'TOP',
        fearlessDepth: 89,
        avgCsMin: 8.1,
        killParticipation: 68,
        pool: [
          { championId: 'ornn', games: 6, winRate: 83, kda: 5.5, gd15: 120, priorityBan: true },
          { championId: 'ksante', games: 6, winRate: 67, kda: 4.9, gd15: 190 },
          { championId: 'renekton', games: 5, winRate: 60, kda: 3.7, gd15: 250 },
          { championId: 'gragas', games: 4, winRate: 75, kda: 4.8, gd15: 80 },
        ],
      },
      {
        ign: 'UmTi',
        role: 'JGL',
        fearlessDepth: 80,
        avgCsMin: 5.9,
        killParticipation: 79,
        pool: [
          { championId: 'sejuani', games: 7, winRate: 71, kda: 5.1, gd15: 140, priorityBan: true },
          { championId: 'maokai', games: 6, winRate: 83, kda: 5.8, gd15: 190, priorityBan: true },
          { championId: 'skarn', games: 5, winRate: 60, kda: 4.4, gd15: 110 },
          { championId: 'poppy', games: 4, winRate: 75, kda: 4.9, gd15: 90 },
        ],
      },
      {
        ign: 'APA',
        role: 'MID',
        fearlessDepth: 76,
        avgCsMin: 8.9,
        killParticipation: 70,
        pool: [
          { championId: 'ziggs', games: 6, winRate: 83, kda: 5.7, gd15: 440, priorityBan: true },
          { championId: 'taliyah', games: 6, winRate: 67, kda: 4.9, gd15: 260 },
          { championId: 'corki', games: 5, winRate: 60, kda: 4.5, gd15: 310 },
          { championId: 'orianna', games: 4, winRate: 50, kda: 4.1, gd15: 150 },
        ],
      },
      {
        ign: 'Yeon',
        role: 'BOT',
        fearlessDepth: 88,
        avgCsMin: 9.7,
        killParticipation: 74,
        pool: [
          { championId: 'kalista', games: 6, winRate: 83, kda: 6.2, gd15: 520, priorityBan: true },
          { championId: 'varus', games: 6, winRate: 67, kda: 5.4, gd15: 380 },
          { championId: 'kaisa', games: 5, winRate: 80, kda: 6.0, gd15: 290 },
          { championId: 'xayah', games: 4, winRate: 75, kda: 5.6, gd15: 240 },
        ],
      },
      {
        ign: 'CoreJJ',
        role: 'SUP',
        fearlessDepth: 93,
        avgCsMin: 1.5,
        killParticipation: 81,
        pool: [
          { championId: 'rakan', games: 6, winRate: 83, kda: 5.9, gd15: 150, priorityBan: true },
          { championId: 'renata', games: 6, winRate: 67, kda: 5.1, gd15: 120 },
          { championId: 'rell', games: 5, winRate: 60, kda: 4.2, gd15: 90 },
          { championId: 'braum', games: 4, winRate: 75, kda: 5.3, gd15: 100 },
        ],
      },
    ],
    hotspots: [
      { id: 'tl-1', label: 'Dragon Pit Vision Wall', x: 67, y: 71, type: 'objective', intensity: 95, timestamp: '05:30', detail: 'CoreJJ establishes deep river wards 60s before Dragon spawn (69% control).' },
      { id: 'tl-2', label: 'Bot Lane 3v2 Dive', x: 81, y: 80, type: 'first-blood', intensity: 88, timestamp: '04:45', detail: 'UmTi full-clear bot into turret dive with Kalista/Renata.' },
      { id: 'tl-3', label: 'Red Raptors Deep Ward', x: 56, y: 54, type: 'ward', intensity: 82, timestamp: '02:55', detail: 'Early mid-support sync to track enemy jungler pathing.' },
      { id: 'tl-4', label: 'Bot Outer Siege', x: 84, y: 73, type: 'objective', intensity: 86, timestamp: '12:20', detail: '68% First Tower rate via Ziggs/Kalista demolition.' },
    ],
  },
  {
    id: 'fly',
    name: 'FlyQuest',
    shortName: 'FLY',
    region: 'LCS / LTA North',
    dataSource: 'GRID Sample Dataset',
    gamesAnalyzed: 24,
    blueWinRate: 67,
    redWinRate: 61,
    avgGameDurationMin: 32.1,
    firstBloodRate: 61,
    firstTowerRate: 59,
    voidgrubControl: 62,
    dragonControl: 64,
    baronControl: 67,
    earlyJungleSplit: { top: 31, mid: 38, bot: 31 },
    signatureStyle: 'Creative pocket-pick drafts & Jungle-Mid tempo swings around Baron vision',
    coachNotes: [
      'Highest mid-centric jungle proximity (38%) enabling Quad to unlock river fights.',
      'Dangerous Red-side counterpick team (R5 pocket picks like Bard, Zyra, Galio).',
      'Force Inspired off carry/zone junglers (Zyra/Nidalee/Viego) in Phase 2 bans.',
    ],
    players: [
      {
        ign: 'Bwipo',
        role: 'TOP',
        fearlessDepth: 94,
        avgCsMin: 8.3,
        killParticipation: 67,
        pool: [
          { championId: 'rumble', games: 6, winRate: 83, kda: 4.5, gd15: 410, priorityBan: true },
          { championId: 'gragas', games: 5, winRate: 80, kda: 4.9, gd15: 220 },
          { championId: 'jax', games: 5, winRate: 60, kda: 3.8, gd15: 190 },
          { championId: 'gwen', games: 4, winRate: 75, kda: 4.4, gd15: 280 },
        ],
      },
      {
        ign: 'Inspired',
        role: 'JGL',
        fearlessDepth: 91,
        avgCsMin: 6.9,
        killParticipation: 77,
        pool: [
          { championId: 'zyra', games: 6, winRate: 83, kda: 6.1, gd15: 540, priorityBan: true },
          { championId: 'nidalee', games: 5, winRate: 80, kda: 5.5, gd15: 490, priorityBan: true },
          { championId: 'viego', games: 5, winRate: 60, kda: 4.8, gd15: 310 },
          { championId: 'maokai', games: 4, winRate: 75, kda: 5.4, gd15: 210 },
        ],
      },
      {
        ign: 'Quad',
        role: 'MID',
        fearlessDepth: 86,
        avgCsMin: 9.3,
        killParticipation: 73,
        pool: [
          { championId: 'orianna', games: 7, winRate: 71, kda: 6.2, gd15: 350, priorityBan: true },
          { championId: 'aurora', games: 5, winRate: 80, kda: 5.6, gd15: 320 },
          { championId: 'galio', games: 4, winRate: 75, kda: 5.9, gd15: 190 },
          { championId: 'sylas', games: 4, winRate: 75, kda: 4.7, gd15: 230 },
        ],
      },
      {
        ign: 'Massu',
        role: 'BOT',
        fearlessDepth: 85,
        avgCsMin: 9.5,
        killParticipation: 75,
        pool: [
          { championId: 'kaisa', games: 6, winRate: 83, kda: 6.8, gd15: 340, priorityBan: true },
          { championId: 'ashe', games: 6, winRate: 67, kda: 5.5, gd15: 280 },
          { championId: 'jhin', games: 5, winRate: 80, kda: 6.1, gd15: 260 },
          { championId: 'ezreal', games: 4, winRate: 75, kda: 5.7, gd15: 220 },
        ],
      },
      {
        ign: 'Busio',
        role: 'SUP',
        fearlessDepth: 87,
        avgCsMin: 1.3,
        killParticipation: 79,
        pool: [
          { championId: 'bard', games: 5, winRate: 80, kda: 5.8, gd15: 180, priorityBan: true },
          { championId: 'rell', games: 6, winRate: 67, kda: 4.4, gd15: 90 },
          { championId: 'nautilus', games: 5, winRate: 60, kda: 3.9, gd15: 70 },
          { championId: 'karma', games: 4, winRate: 75, kda: 5.1, gd15: 140 },
        ],
      },
    ],
    hotspots: [
      { id: 'fly-1', label: 'Mid Lane Hover Zone', x: 50, y: 49, type: 'gank', intensity: 91, timestamp: '05:10', detail: 'Inspired + Busio mid shadow gives Quad wave priority.' },
      { id: 'fly-2', label: 'Baron Setup Pocket', x: 35, y: 29, type: 'objective', intensity: 89, timestamp: '21:15', detail: '67% Baron control via early pink ward traps in top river.' },
      { id: 'fly-3', label: 'Blue Gromp Invade', x: 24, y: 42, type: 'first-blood', intensity: 79, timestamp: '03:45', detail: 'Zyra/Nidalee tempo invade on 2nd quadrant clear.' },
      { id: 'fly-4', label: 'Bot River Portal Roam', x: 61, y: 63, type: 'ward', intensity: 76, timestamp: '08:20', detail: 'Bard/Support roam timing synced with mid cannon wave.' },
    ],
  },
];
