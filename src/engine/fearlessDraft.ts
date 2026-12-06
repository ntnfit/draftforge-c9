import { CHAMPION_BY_ID, CHAMPIONS, type Champion, type Role } from '../data/champions';
import type { TeamScoutingProfile } from '../data/teams';

export type Side = 'BLUE' | 'RED';
export type ActionType = 'BAN' | 'PICK';
export type FearlessMode = 'FULL' | 'SOFT' | 'OFF';

export interface DraftStep {
  index: number;
  side: Side;
  type: ActionType;
  phase: 1 | 2;
  label: string;
}

export const PRO_DRAFT_SEQUENCE: DraftStep[] = [
  { index: 0, side: 'BLUE', type: 'BAN', phase: 1, label: 'BB1' },
  { index: 1, side: 'RED', type: 'BAN', phase: 1, label: 'RB1' },
  { index: 2, side: 'BLUE', type: 'BAN', phase: 1, label: 'BB2' },
  { index: 3, side: 'RED', type: 'BAN', phase: 1, label: 'RB2' },
  { index: 4, side: 'BLUE', type: 'BAN', phase: 1, label: 'BB3' },
  { index: 5, side: 'RED', type: 'BAN', phase: 1, label: 'RB3' },
  { index: 6, side: 'BLUE', type: 'PICK', phase: 1, label: 'B1' },
  { index: 7, side: 'RED', type: 'PICK', phase: 1, label: 'R1' },
  { index: 8, side: 'RED', type: 'PICK', phase: 1, label: 'R2' },
  { index: 9, side: 'BLUE', type: 'PICK', phase: 1, label: 'B2' },
  { index: 10, side: 'BLUE', type: 'PICK', phase: 1, label: 'B3' },
  { index: 11, side: 'RED', type: 'PICK', phase: 1, label: 'R3' },
  { index: 12, side: 'RED', type: 'BAN', phase: 2, label: 'RB4' },
  { index: 13, side: 'BLUE', type: 'BAN', phase: 2, label: 'BB4' },
  { index: 14, side: 'RED', type: 'BAN', phase: 2, label: 'RB5' },
  { index: 15, side: 'BLUE', type: 'BAN', phase: 2, label: 'BB5' },
  { index: 16, side: 'RED', type: 'PICK', phase: 2, label: 'R4' },
  { index: 17, side: 'BLUE', type: 'PICK', phase: 2, label: 'B4' },
  { index: 18, side: 'BLUE', type: 'PICK', phase: 2, label: 'B5' },
  { index: 19, side: 'RED', type: 'PICK', phase: 2, label: 'R5' },
];

export interface CompletedGame {
  gameNumber: number;
  winner?: Side;
  bluePicks: string[];
  redPicks: string[];
  blueBans: string[];
  redBans: string[];
}

export interface GameDraftState {
  blueBans: string[];
  redBans: string[];
  bluePicks: string[];
  redPicks: string[];
  stepIndex: number;
}

export function createEmptyDraft(): GameDraftState {
  return {
    blueBans: [],
    redBans: [],
    bluePicks: [],
    redPicks: [],
    stepIndex: 0,
  };
}

export function getFearlessLockedIds(
  previousGames: CompletedGame[],
  mode: FearlessMode,
  forSide: Side
): Set<string> {
  const locked = new Set<string>();
  if (mode === 'OFF') return locked;

  for (const game of previousGames) {
    if (mode === 'FULL') {
      game.bluePicks.forEach((id) => locked.add(id));
      game.redPicks.forEach((id) => locked.add(id));
    } else if (mode === 'SOFT') {
      const sidePicks = forSide === 'BLUE' ? game.bluePicks : game.redPicks;
      sidePicks.forEach((id) => locked.add(id));
    }
  }
  return locked;
}

export function getUsedInCurrentGame(draft: GameDraftState): Set<string> {
  return new Set([
    ...draft.blueBans,
    ...draft.redBans,
    ...draft.bluePicks,
    ...draft.redPicks,
  ]);
}

export function canSelectChampion(
  championId: string,
  draft: GameDraftState,
  previousGames: CompletedGame[],
  mode: FearlessMode
): { allowed: boolean; reason?: string } {
  if (draft.stepIndex >= PRO_DRAFT_SEQUENCE.length) {
    return { allowed: false, reason: 'Draft is complete.' };
  }
  if (!CHAMPION_BY_ID[championId]) {
    return { allowed: false, reason: 'Unknown champion.' };
  }

  const used = getUsedInCurrentGame(draft);
  if (used.has(championId)) {
    return { allowed: false, reason: 'Already picked or banned in this game.' };
  }

  const step = PRO_DRAFT_SEQUENCE[draft.stepIndex];
  const locked = getFearlessLockedIds(previousGames, mode, step.side);
  if (locked.has(championId)) {
    return {
      allowed: false,
      reason: `Locked by ${mode === 'FULL' ? 'Full' : 'Soft'} Fearless Draft from an earlier game.`,
    };
  }

  return { allowed: true };
}

export function applyDraftSelection(
  draft: GameDraftState,
  championId: string,
  previousGames: CompletedGame[],
  mode: FearlessMode
): GameDraftState {
  const check = canSelectChampion(championId, draft, previousGames, mode);
  if (!check.allowed) {
    throw new Error(check.reason || 'Illegal draft selection');
  }

  const step = PRO_DRAFT_SEQUENCE[draft.stepIndex];
  const next: GameDraftState = {
    blueBans: [...draft.blueBans],
    redBans: [...draft.redBans],
    bluePicks: [...draft.bluePicks],
    redPicks: [...draft.redPicks],
    stepIndex: draft.stepIndex + 1,
  };

  if (step.side === 'BLUE' && step.type === 'BAN') next.blueBans.push(championId);
  if (step.side === 'RED' && step.type === 'BAN') next.redBans.push(championId);
  if (step.side === 'BLUE' && step.type === 'PICK') next.bluePicks.push(championId);
  if (step.side === 'RED' && step.type === 'PICK') next.redPicks.push(championId);

  return next;
}

export interface CompMetrics {
  early: number;
  teamfight: number;
  scaling: number;
  pick: number;
  objective: number;
  damageMix: { AD: number; AP: number; HYBRID: number; TANK: number };
  flexCount: number;
  warnings: string[];
  overallScore: number;
}

export function analyzeComposition(pickIds: string[]): CompMetrics {
  const champs = pickIds.map((id) => CHAMPION_BY_ID[id]).filter(Boolean);
  const mix = { AD: 0, AP: 0, HYBRID: 0, TANK: 0 };

  if (champs.length === 0) {
    return {
      early: 0,
      teamfight: 0,
      scaling: 0,
      pick: 0,
      objective: 0,
      damageMix: mix,
      flexCount: 0,
      warnings: [],
      overallScore: 50,
    };
  }

  let early = 0;
  let teamfight = 0;
  let scaling = 0;
  let pick = 0;
  let objective = 0;
  let flexCount = 0;

  for (const c of champs) {
    early += c.early;
    teamfight += c.teamfight;
    scaling += c.scaling;
    pick += c.pick;
    objective += c.objective;
    mix[c.damage] += 1;
    if (c.roles.length > 1) flexCount += 1;
  }

  const n = champs.length;
  early = Math.round(early / n);
  teamfight = Math.round(teamfight / n);
  scaling = Math.round(scaling / n);
  pick = Math.round(pick / n);
  objective = Math.round(objective / n);

  const warnings: string[] = [];
  let penalty = 0;

  if (n >= 4 && mix.AP === 0 && mix.HYBRID === 0) {
    warnings.push('Full AD draft — vulnerable to armor stacking.');
    penalty += 8;
  }
  if (n >= 4 && mix.AD === 0 && mix.HYBRID === 0) {
    warnings.push('No physical DPS — vulnerable to MR stacking.');
    penalty += 7;
  }
  if (n >= 4 && mix.TANK === 0 && !champs.some((c) => c.tags.includes('frontline'))) {
    warnings.push('No primary frontline / engage tank.');
    penalty += 7;
  }

  const tierBonus = champs.reduce((sum, c) => sum + (c.tier === 'S' ? 2.5 : 0.8), 0);
  const raw = (early + teamfight + scaling + pick + objective) / 5 + tierBonus - penalty;

  return {
    early,
    teamfight,
    scaling,
    pick,
    objective,
    damageMix: mix,
    flexCount,
    warnings,
    overallScore: Math.max(20, Math.min(99, Math.round(raw))),
  };
}

export function estimateBlueWinProbability(
  bluePicks: string[],
  redPicks: string[],
  blueTeam: TeamScoutingProfile,
  redTeam: TeamScoutingProfile
): number {
  const blueComp = analyzeComposition(bluePicks);
  const redComp = analyzeComposition(redPicks);

  let blueCounterEdge = 0;
  for (const bId of bluePicks) {
    const bChamp = CHAMPION_BY_ID[bId];
    if (!bChamp) continue;
    for (const rId of redPicks) {
      const rChamp = CHAMPION_BY_ID[rId];
      if (!rChamp) continue;
      if (rChamp.counters.includes(bId)) blueCounterEdge += 2.2;
      if (bChamp.counters.includes(rId)) blueCounterEdge -= 2.2;
    }
  }

  const sideDelta = (blueTeam.blueWinRate - redTeam.redWinRate) * 0.18;
  const compDelta = (blueComp.overallScore - redComp.overallScore) * 0.45;
  const prob = 50 + sideDelta + compDelta + blueCounterEdge;
  return Math.max(18, Math.min(82, Math.round(prob)));
}

export interface DraftRecommendation {
  champion: Champion;
  score: number;
  reasons: string[];
  tag: 'PRIORITY BAN' | 'COUNTER PICK' | 'COMFORT' | 'FLEX / SYNERGY';
}

function getFilledRoles(pickIds: string[]): Set<Role> {
  const filled = new Set<Role>();
  for (const id of pickIds) {
    const champ = CHAMPION_BY_ID[id];
    if (!champ) continue;
    const primary = champ.roles.find((r) => !filled.has(r)) ?? champ.roles[0];
    filled.add(primary);
  }
  return filled;
}

export function getDraftRecommendations(
  draft: GameDraftState,
  previousGames: CompletedGame[],
  mode: FearlessMode,
  blueTeam: TeamScoutingProfile,
  redTeam: TeamScoutingProfile
): DraftRecommendation[] {
  if (draft.stepIndex >= PRO_DRAFT_SEQUENCE.length) return [];

  const step = PRO_DRAFT_SEQUENCE[draft.stepIndex];
  const actingTeam = step.side === 'BLUE' ? blueTeam : redTeam;
  const opponentTeam = step.side === 'BLUE' ? redTeam : blueTeam;
  const allyPicks = step.side === 'BLUE' ? draft.bluePicks : draft.redPicks;
  const enemyPicks = step.side === 'BLUE' ? draft.redPicks : draft.bluePicks;

  const filledRoles = getFilledRoles(allyPicks);
  const allyComp = analyzeComposition(allyPicks);

  const candidates: DraftRecommendation[] = [];

  for (const champ of CHAMPIONS) {
    const check = canSelectChampion(champ.id, draft, previousGames, mode);
    if (!check.allowed) continue;

    let score = champ.tier === 'S' ? 76 : 64;
    const reasons: string[] = [];
    let tag: DraftRecommendation['tag'] = 'FLEX / SYNERGY';

    if (step.type === 'BAN') {
      const oppMatch = opponentTeam.players
        .flatMap((p) => p.pool.map((e) => ({ player: p.ign, entry: e })))
        .find((x) => x.entry.championId === champ.id);

      if (oppMatch) {
        score += oppMatch.entry.priorityBan ? 22 : 12;
        score += Math.round((oppMatch.entry.winRate - 50) * 0.25);
        reasons.push(
          `${oppMatch.player} signature (${oppMatch.entry.winRate}% WR, ${oppMatch.entry.gd15 >= 0 ? '+' : ''}${oppMatch.entry.gd15} GD@15)`
        );
        tag = 'PRIORITY BAN';
      }

      const countersAlly = allyPicks.filter((aId) => CHAMPION_BY_ID[aId]?.counters.includes(champ.id));
      if (countersAlly.length > 0) {
        score += countersAlly.length * 10;
        reasons.push(`Counters your ${countersAlly.map((id) => CHAMPION_BY_ID[id]?.name).join(', ')}`);
      }
      if (champ.roles.length > 1) {
        score += 5;
        reasons.push(`Denies ${champ.roles.join('/')} flex ambiguity`);
      }
    } else {
      const needsRole = champ.roles.some((r) => !filledRoles.has(r));
      if (!needsRole) {
        score -= 30;
      } else {
        score += 10;
      }

      const comfort = actingTeam.players
        .flatMap((p) => p.pool.map((e) => ({ player: p.ign, entry: e })))
        .find((x) => x.entry.championId === champ.id);

      if (comfort) {
        score += 14 + Math.round((comfort.entry.winRate - 50) * 0.2);
        reasons.push(`${comfort.player} comfort (${comfort.entry.winRate}% WR over ${comfort.entry.games}g)`);
        tag = 'COMFORT';
      }

      const counteredEnemies = enemyPicks.filter((eId) => CHAMPION_BY_ID[eId]?.counters.includes(champ.id));
      if (counteredEnemies.length > 0) {
        score += counteredEnemies.length * 14;
        reasons.push(`Direct counter into ${counteredEnemies.map((id) => CHAMPION_BY_ID[id]?.name).join(', ')}`);
        tag = 'COUNTER PICK';
      }

      if (allyPicks.length >= 2 && allyComp.damageMix.AP === 0 && champ.damage === 'AP') {
        score += 11;
        reasons.push('Adds needed AP damage balance');
      }
      if (allyPicks.length >= 2 && allyComp.damageMix.TANK === 0 && champ.damage === 'TANK') {
        score += 10;
        reasons.push('Provides frontline engage');
      }
      if (champ.roles.length > 1 && allyPicks.length <= 2) {
        score += 7;
        reasons.push(`Hides draft via ${champ.roles.join('/')} flex`);
      }
    }

    if (reasons.length === 0) {
      reasons.push(`Tier ${champ.tier} meta pick (${champ.tags.join(', ')})`);
    }

    candidates.push({
      champion: champ,
      score: Math.min(99, Math.max(10, score)),
      reasons: reasons.slice(0, 2),
      tag,
    });
  }

  return candidates.sort((a, b) => b.score - a.score).slice(0, 5);
}
