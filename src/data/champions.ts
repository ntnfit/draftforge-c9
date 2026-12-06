export type Role = 'TOP' | 'JGL' | 'MID' | 'BOT' | 'SUP';
export type DamageType = 'AD' | 'AP' | 'HYBRID' | 'TANK';

export interface Champion {
  id: string;
  name: string;
  roles: Role[];
  damage: DamageType;
  tier: 'S' | 'A' | 'B';
  early: number;
  teamfight: number;
  scaling: number;
  pick: number;
  objective: number;
  tags: string[];
  counters: string[];
}

export const CHAMPIONS: Champion[] = [
  // TOP
  { id: 'ksante', name: "K'Sante", roles: ['TOP'], damage: 'TANK', tier: 'S', early: 72, teamfight: 90, scaling: 85, pick: 74, objective: 78, tags: ['frontline', 'skirmish'], counters: ['gwen', 'fiora'] },
  { id: 'rumble', name: 'Rumble', roles: ['TOP', 'MID'], damage: 'AP', tier: 'S', early: 88, teamfight: 95, scaling: 75, pick: 62, objective: 92, tags: ['aoe', 'zone'], counters: ['camille', 'gnar'] },
  { id: 'gnar', name: 'Gnar', roles: ['TOP'], damage: 'AD', tier: 'A', early: 76, teamfight: 88, scaling: 80, pick: 70, objective: 82, tags: ['engage', 'split'], counters: ['irelia', 'ambessa'] },
  { id: 'ambessa', name: 'Ambessa', roles: ['TOP', 'JGL'], damage: 'AD', tier: 'S', early: 80, teamfight: 86, scaling: 84, pick: 86, objective: 76, tags: ['dive', 'skirmish'], counters: ['renekton', 'poppy'] },
  { id: 'renekton', name: 'Renekton', roles: ['TOP'], damage: 'AD', tier: 'A', early: 94, teamfight: 72, scaling: 58, pick: 82, objective: 80, tags: ['lane-bully', 'dive'], counters: ['gnar', 'ornn'] },
  { id: 'gwen', name: 'Gwen', roles: ['TOP'], damage: 'AP', tier: 'A', early: 66, teamfight: 82, scaling: 95, pick: 65, objective: 84, tags: ['anti-tank', 'split'], counters: ['jax', 'renekton'] },
  { id: 'ornn', name: 'Ornn', roles: ['TOP'], damage: 'TANK', tier: 'A', early: 68, teamfight: 94, scaling: 92, pick: 72, objective: 80, tags: ['frontline', 'engage'], counters: ['gwen', 'rumble'] },
  { id: 'jax', name: 'Jax', roles: ['TOP', 'JGL'], damage: 'HYBRID', tier: 'A', early: 74, teamfight: 78, scaling: 93, pick: 80, objective: 84, tags: ['split', 'duelist'], counters: ['gragas', 'poppy'] },
  { id: 'gragas', name: 'Gragas', roles: ['TOP', 'JGL', 'SUP'], damage: 'AP', tier: 'A', early: 76, teamfight: 86, scaling: 76, pick: 82, objective: 78, tags: ['disengage', 'flex'], counters: ['sylas', 'maokai'] },

  // JUNGLE
  { id: 'vi', name: 'Vi', roles: ['JGL'], damage: 'AD', tier: 'S', early: 82, teamfight: 80, scaling: 70, pick: 95, objective: 84, tags: ['lockdown', 'dive'], counters: ['poppy', 'maokai'] },
  { id: 'sejuani', name: 'Sejuani', roles: ['JGL'], damage: 'TANK', tier: 'S', early: 78, teamfight: 90, scaling: 76, pick: 84, objective: 86, tags: ['frontline', 'cc'], counters: ['trundle', 'zyra'] },
  { id: 'maokai', name: 'Maokai', roles: ['JGL', 'SUP'], damage: 'TANK', tier: 'S', early: 74, teamfight: 92, scaling: 80, pick: 86, objective: 94, tags: ['vision', 'engage'], counters: ['nidalee', 'viego'] },
  { id: 'viego', name: 'Viego', roles: ['JGL'], damage: 'AD', tier: 'S', early: 80, teamfight: 88, scaling: 85, pick: 84, objective: 86, tags: ['reset', 'skirmish'], counters: ['poppy', 'sejuani'] },
  { id: 'xinzhao', name: 'Xin Zhao', roles: ['JGL'], damage: 'AD', tier: 'A', early: 92, teamfight: 78, scaling: 66, pick: 80, objective: 88, tags: ['early', 'dive'], counters: ['jax', 'poppy'] },
  { id: 'nidalee', name: 'Nidalee', roles: ['JGL'], damage: 'AP', tier: 'A', early: 95, teamfight: 64, scaling: 68, pick: 86, objective: 85, tags: ['poke', 'tempo'], counters: ['vi', 'sejuani'] },
  { id: 'zyra', name: 'Zyra', roles: ['JGL', 'SUP'], damage: 'AP', tier: 'A', early: 86, teamfight: 84, scaling: 74, pick: 76, objective: 93, tags: ['fast-clear', 'zone'], counters: ['vi', 'nocturne'] },
  { id: 'skarn', name: 'Skarner', roles: ['JGL', 'TOP'], damage: 'TANK', tier: 'S', early: 82, teamfight: 91, scaling: 80, pick: 90, objective: 88, tags: ['frontline', 'suppress'], counters: ['gwen', 'viego'] },
  { id: 'poppy', name: 'Poppy', roles: ['JGL', 'SUP', 'TOP'], damage: 'TANK', tier: 'A', early: 84, teamfight: 82, scaling: 72, pick: 84, objective: 86, tags: ['anti-dash', 'flex'], counters: ['rumble', 'orianna'] },

  // MID
  { id: 'azir', name: 'Azir', roles: ['MID'], damage: 'AP', tier: 'S', early: 72, teamfight: 95, scaling: 96, pick: 78, objective: 88, tags: ['dps', 'playmaker'], counters: ['aurora', 'yone'] },
  { id: 'orianna', name: 'Orianna', roles: ['MID'], damage: 'AP', tier: 'S', early: 80, teamfight: 96, scaling: 88, pick: 72, objective: 86, tags: ['control', 'combo'], counters: ['sylas', 'ahri'] },
  { id: 'ahri', name: 'Ahri', roles: ['MID'], damage: 'AP', tier: 'S', early: 80, teamfight: 80, scaling: 78, pick: 94, objective: 78, tags: ['mobility', 'pick'], counters: ['galio', 'taliyah'] },
  { id: 'yone', name: 'Yone', roles: ['MID', 'TOP'], damage: 'AD', tier: 'S', early: 70, teamfight: 92, scaling: 94, pick: 86, objective: 80, tags: ['flex', 'engage'], counters: ['renekton', 'poppy'] },
  { id: 'aurora', name: 'Aurora', roles: ['MID', 'TOP'], damage: 'AP', tier: 'S', early: 82, teamfight: 90, scaling: 84, pick: 88, objective: 82, tags: ['zone', 'flex'], counters: ['galio', 'ahri'] },
  { id: 'taliyah', name: 'Taliyah', roles: ['MID', 'JGL'], damage: 'AP', tier: 'A', early: 82, teamfight: 86, scaling: 82, pick: 88, objective: 90, tags: ['roam', 'anti-dash'], counters: ['orianna', 'azir'] },
  { id: 'sylas', name: 'Sylas', roles: ['MID', 'TOP'], damage: 'AP', tier: 'A', early: 78, teamfight: 88, scaling: 84, pick: 86, objective: 76, tags: ['skirmish', 'flex'], counters: ['galio', 'taliyah'] },
  { id: 'corki', name: 'Corki', roles: ['MID', 'BOT'], damage: 'HYBRID', tier: 'A', early: 84, teamfight: 84, scaling: 86, pick: 68, objective: 88, tags: ['poke', 'flex'], counters: ['ahri', 'vi'] },
  { id: 'galio', name: 'Galio', roles: ['MID', 'SUP'], damage: 'AP', tier: 'A', early: 78, teamfight: 91, scaling: 78, pick: 84, objective: 82, tags: ['anti-ap', 'global'], counters: ['yone', 'tristana'] },

  // BOT
  { id: 'varus', name: 'Varus', roles: ['BOT'], damage: 'HYBRID', tier: 'S', early: 90, teamfight: 84, scaling: 78, pick: 84, objective: 88, tags: ['lane-prio', 'poke'], counters: ['kaisa', 'ezreal'] },
  { id: 'kalista', name: 'Kalista', roles: ['BOT'], damage: 'AD', tier: 'S', early: 95, teamfight: 78, scaling: 65, pick: 82, objective: 96, tags: ['early', 'objective'], counters: ['ashe', 'varus'] },
  { id: 'kaisa', name: "Kai'Sa", roles: ['BOT'], damage: 'HYBRID', tier: 'S', early: 72, teamfight: 90, scaling: 93, pick: 88, objective: 86, tags: ['dive', 'hypercarry'], counters: ['caitlyn', 'varus'] },
  { id: 'ezreal', name: 'Ezreal', roles: ['BOT'], damage: 'AD', tier: 'A', early: 82, teamfight: 78, scaling: 84, pick: 74, objective: 82, tags: ['safe', 'poke'], counters: ['kalista', 'xayah'] },
  { id: 'ashe', name: 'Ashe', roles: ['BOT', 'SUP'], damage: 'AD', tier: 'S', early: 86, teamfight: 84, scaling: 78, pick: 94, objective: 84, tags: ['utility', 'vision'], counters: ['ezreal', 'kaisa'] },
  { id: 'xayah', name: 'Xayah', roles: ['BOT'], damage: 'AD', tier: 'A', early: 74, teamfight: 91, scaling: 90, pick: 70, objective: 86, tags: ['anti-dive', 'dps'], counters: ['varus', 'caitlyn'] },
  { id: 'jhin', name: 'Jhin', roles: ['BOT'], damage: 'AD', tier: 'A', early: 84, teamfight: 78, scaling: 78, pick: 92, objective: 80, tags: ['pick', 'follow-up'], counters: ['ksante', 'ornn'] },
  { id: 'ziggs', name: 'Ziggs', roles: ['BOT', 'MID'], damage: 'AP', tier: 'A', early: 82, teamfight: 84, scaling: 80, pick: 60, objective: 95, tags: ['siege', 'ap-bot'], counters: ['kaisa', 'kalista'] },
  { id: 'caitlyn', name: 'Caitlyn', roles: ['BOT'], damage: 'AD', tier: 'A', early: 92, teamfight: 76, scaling: 86, pick: 74, objective: 90, tags: ['siege', 'lane-bully'], counters: ['ashe', 'varus'] },

  // SUPPORT
  { id: 'rell', name: 'Rell', roles: ['SUP'], damage: 'TANK', tier: 'S', early: 80, teamfight: 95, scaling: 78, pick: 86, objective: 86, tags: ['engage', 'frontline'], counters: ['poppy', 'braum'] },
  { id: 'nautilus', name: 'Nautilus', roles: ['SUP'], damage: 'TANK', tier: 'S', early: 86, teamfight: 86, scaling: 70, pick: 94, objective: 80, tags: ['hook', 'lockdown'], counters: ['braum', 'rakan'] },
  { id: 'rakan', name: 'Rakan', roles: ['SUP'], damage: 'TANK', tier: 'S', early: 78, teamfight: 94, scaling: 82, pick: 90, objective: 80, tags: ['engage', 'mobility'], counters: ['poppy', 'nautilus'] },
  { id: 'renata', name: 'Renata Glasc', roles: ['SUP'], damage: 'AP', tier: 'A', early: 80, teamfight: 92, scaling: 84, pick: 72, objective: 84, tags: ['anti-dive', 'disengage'], counters: ['varus', 'karma'] },
  { id: 'alistar', name: 'Alistar', roles: ['SUP'], damage: 'TANK', tier: 'A', early: 78, teamfight: 92, scaling: 76, pick: 86, objective: 82, tags: ['engage', 'tank'], counters: ['renata', 'poppy'] },
  { id: 'braum', name: 'Braum', roles: ['SUP'], damage: 'TANK', tier: 'A', early: 76, teamfight: 88, scaling: 78, pick: 74, objective: 82, tags: ['peel', 'anti-poke'], counters: ['renata', 'zyra'] },
  { id: 'leona', name: 'Leona', roles: ['SUP'], damage: 'TANK', tier: 'A', early: 84, teamfight: 88, scaling: 72, pick: 92, objective: 80, tags: ['engage', 'cc'], counters: ['braum', 'alistar'] },
  { id: 'karma', name: 'Karma', roles: ['SUP', 'MID'], damage: 'AP', tier: 'A', early: 92, teamfight: 80, scaling: 72, pick: 68, objective: 84, tags: ['lane-prio', 'shield'], counters: ['nautilus', 'leona'] },
  { id: 'bard', name: 'Bard', roles: ['SUP'], damage: 'AP', tier: 'A', early: 82, teamfight: 84, scaling: 80, pick: 94, objective: 88, tags: ['roam', 'playmaker'], counters: ['nautilus', 'karma'] },
];

export const CHAMPION_BY_ID: Record<string, Champion> = Object.fromEntries(
  CHAMPIONS.map((c) => [c.id, c])
);
