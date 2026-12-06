import { describe, it, expect } from 'vitest';
import {
  analyzeComposition,
  applyDraftSelection,
  canSelectChampion,
  createEmptyDraft,
  estimateBlueWinProbability,
  getDraftRecommendations,
  PRO_DRAFT_SEQUENCE,
  type CompletedGame,
} from '../src/engine/fearlessDraft';
import { TEAM_PROFILES } from '../src/data/teams';

describe('Fearless Draft Engine', () => {
  it('enforces Full Fearless lockouts across both teams in Game 2+', () => {
    const game1: CompletedGame = {
      gameNumber: 1,
      bluePicks: ['ksante', 'viego', 'azir', 'varus', 'rell'],
      redPicks: ['rumble', 'sejuani', 'orianna', 'kaisa', 'rakan'],
      blueBans: ['kalista', 'ziggs', 'maokai', 'gnar', 'bard'],
      redBans: ['ambessa', 'vi', 'yone', 'ezreal', 'nautilus'],
    };

    const g2 = createEmptyDraft();
    // Both Blue and Red picks from Game 1 are locked in Full Fearless
    expect(canSelectChampion('azir', g2, [game1], 'FULL').allowed).toBe(false);
    expect(canSelectChampion('orianna', g2, [game1], 'FULL').allowed).toBe(false);
    // Bans from Game 1 are NOT locked in Game 2
    expect(canSelectChampion('kalista', g2, [game1], 'FULL').allowed).toBe(true);
  });

  it('enforces Soft Fearless lockouts only for the side that picked them', () => {
    const game1: CompletedGame = {
      gameNumber: 1,
      bluePicks: ['azir'],
      redPicks: ['orianna'],
      blueBans: [],
      redBans: [],
    };
    const g2 = createEmptyDraft(); // step 0 is BLUE
    expect(canSelectChampion('azir', g2, [game1], 'SOFT').allowed).toBe(false);
    expect(canSelectChampion('orianna', g2, [game1], 'SOFT').allowed).toBe(true);
  });

  it('detects full-AD and missing-frontline composition warnings', () => {
    const comp = analyzeComposition(['renekton', 'viego', 'yone', 'ezreal', 'jhin']);
    expect(comp.warnings.some((w) => w.includes('Full AD'))).toBe(true);
    expect(comp.warnings.some((w) => w.includes('frontline'))).toBe(true);
  });

  it('auto-simulates a full 20-step draft via AI Draft Coach without errors', () => {
    const blue = TEAM_PROFILES[0];
    const red = TEAM_PROFILES[1];
    let draft = createEmptyDraft();

    for (let i = 0; i < PRO_DRAFT_SEQUENCE.length; i++) {
      const recs = getDraftRecommendations(draft, [], 'FULL', blue, red);
      expect(recs.length).toBeGreaterThan(0);
      draft = applyDraftSelection(draft, recs[0].champion.id, [], 'FULL');
    }

    expect(draft.blueBans).toHaveLength(5);
    expect(draft.redBans).toHaveLength(5);
    expect(draft.bluePicks).toHaveLength(5);
    expect(draft.redPicks).toHaveLength(5);

    const prob = estimateBlueWinProbability(draft.bluePicks, draft.redPicks, blue, red);
    expect(prob).toBeGreaterThanOrEqual(18);
    expect(prob).toBeLessThanOrEqual(82);
  });
});
