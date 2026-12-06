import { describe, it, expect } from 'vitest';
import { parseGridSeriesJson, SAMPLE_GRID_JSON } from '../src/engine/gridAdapter';

describe('GRID Series State JSON Adapter', () => {
  it('parses official-style GRID Series State JSON into a TeamScoutingProfile', () => {
    const profile = parseGridSeriesJson(SAMPLE_GRID_JSON);
    expect(profile.name).toBe('Gen.G Esports');
    expect(profile.gamesAnalyzed).toBe(2);
    expect(profile.blueWinRate).toBe(100);
    expect(profile.redWinRate).toBe(100);
    expect(profile.players).toHaveLength(5);
    expect(profile.players.find((p) => p.ign === 'Chovy')?.pool).toHaveLength(2);
  });

  it('throws on invalid GRID JSON missing games array', () => {
    expect(() => parseGridSeriesJson(JSON.stringify({ seriesState: {} }))).toThrow(/games/i);
  });
});
