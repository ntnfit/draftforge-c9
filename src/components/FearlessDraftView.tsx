import React, { useMemo, useState } from 'react';
import {
  Lock,
  Sparkles,
  RotateCcw,
  FastForward,
  Play,
  AlertTriangle,
  Search,
  CheckCircle2,
} from 'lucide-react';
import { CHAMPION_BY_ID, CHAMPIONS, type Role } from '../data/champions';
import type { TeamScoutingProfile } from '../data/teams';
import {
  analyzeComposition,
  applyDraftSelection,
  canSelectChampion,
  createEmptyDraft,
  estimateBlueWinProbability,
  getDraftRecommendations,
  getFearlessLockedIds,
  PRO_DRAFT_SEQUENCE,
  type CompletedGame,
  type FearlessMode,
  type GameDraftState,
} from '../engine/fearlessDraft';

interface FearlessDraftViewProps {
  teams: TeamScoutingProfile[];
  blueTeamId: string;
  redTeamId: string;
  onBlueTeamChange: (id: string) => void;
  onRedTeamChange: (id: string) => void;
  fearlessMode: FearlessMode;
  onFearlessModeChange: (mode: FearlessMode) => void;
  previousGames: CompletedGame[];
  draft: GameDraftState;
  onDraftChange: (next: GameDraftState) => void;
  onAdvanceGame: () => void;
  onResetSeries: () => void;
}

const ROLE_FILTERS: Array<'ALL' | Role> = ['ALL', 'TOP', 'JGL', 'MID', 'BOT', 'SUP'];

export const FearlessDraftView: React.FC<FearlessDraftViewProps> = ({
  teams,
  blueTeamId,
  redTeamId,
  onBlueTeamChange,
  onRedTeamChange,
  fearlessMode,
  onFearlessModeChange,
  previousGames,
  draft,
  onDraftChange,
  onAdvanceGame,
  onResetSeries,
}) => {
  const [roleFilter, setRoleFilter] = useState<'ALL' | Role>('ALL');
  const [search, setSearch] = useState('');

  const blueTeam = teams.find((t) => t.id === blueTeamId) ?? teams[0];
  const redTeam = teams.find((t) => t.id === redTeamId) ?? teams[1] ?? teams[0];

  const currentStep = PRO_DRAFT_SEQUENCE[draft.stepIndex];
  const isComplete = draft.stepIndex >= PRO_DRAFT_SEQUENCE.length;

  const blueLocked = useMemo(
    () => getFearlessLockedIds(previousGames, fearlessMode, 'BLUE'),
    [previousGames, fearlessMode]
  );
  const redLocked = useMemo(
    () => getFearlessLockedIds(previousGames, fearlessMode, 'RED'),
    [previousGames, fearlessMode]
  );

  const blueComp = useMemo(() => analyzeComposition(draft.bluePicks), [draft.bluePicks]);
  const redComp = useMemo(() => analyzeComposition(draft.redPicks), [draft.redPicks]);
  const blueWinProb = useMemo(
    () => estimateBlueWinProbability(draft.bluePicks, draft.redPicks, blueTeam, redTeam),
    [draft.bluePicks, draft.redPicks, blueTeam, redTeam]
  );

  const recommendations = useMemo(
    () => getDraftRecommendations(draft, previousGames, fearlessMode, blueTeam, redTeam),
    [draft, previousGames, fearlessMode, blueTeam, redTeam]
  );

  const filteredChampions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CHAMPIONS.filter((c) => {
      if (roleFilter !== 'ALL' && !c.roles.includes(roleFilter)) return false;
      if (q && !c.name.toLowerCase().includes(q) && !c.tags.some((t) => t.includes(q))) return false;
      return true;
    });
  }, [roleFilter, search]);

  const handleSelectChampion = (champId: string) => {
    const check = canSelectChampion(champId, draft, previousGames, fearlessMode);
    if (!check.allowed) return;
    onDraftChange(applyDraftSelection(draft, champId, previousGames, fearlessMode));
  };

  const handleAutoStep = () => {
    if (recommendations.length > 0) {
      handleSelectChampion(recommendations[0].champion.id);
    }
  };

  const handleAutoCompleteGame = () => {
    let cur = draft;
    while (cur.stepIndex < PRO_DRAFT_SEQUENCE.length) {
      const recs = getDraftRecommendations(cur, previousGames, fearlessMode, blueTeam, redTeam);
      if (recs.length === 0) break;
      cur = applyDraftSelection(cur, recs[0].champion.id, previousGames, fearlessMode);
    }
    onDraftChange(cur);
  };

  const allFearlessLocked = useMemo(() => {
    const set = new Set<string>();
    previousGames.forEach((g) => {
      g.bluePicks.forEach((id) => set.add(id));
      g.redPicks.forEach((id) => set.add(id));
    });
    return Array.from(set);
  }, [previousGames]);

  return (
    <div className="space-y-4">
      {/* Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <select
            value={blueTeamId}
            onChange={(e) => onBlueTeamChange(e.target.value)}
            className="rounded-lg border border-sky-500/50 bg-sky-950/60 px-2.5 py-1.5 font-semibold text-sky-200"
          >
            {teams.map((t) => (
              <option key={t.id} value={t.id}>
                BLUE: {t.name}
              </option>
            ))}
          </select>
          <span className="font-bold text-slate-500">VS</span>
          <select
            value={redTeamId}
            onChange={(e) => onRedTeamChange(e.target.value)}
            className="rounded-lg border border-rose-500/50 bg-rose-950/60 px-2.5 py-1.5 font-semibold text-rose-200"
          >
            {teams.map((t) => (
              <option key={t.id} value={t.id}>
                RED: {t.name}
              </option>
            ))}
          </select>

          <div className="ml-2 flex rounded-lg border border-slate-700 bg-slate-950 p-0.5">
            {(['FULL', 'SOFT', 'OFF'] as FearlessMode[]).map((m) => (
              <button
                key={m}
                onClick={() => onFearlessModeChange(m)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                  fearlessMode === m
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {m === 'FULL' ? 'Full Fearless' : m === 'SOFT' ? 'Soft Fearless' : 'Standard'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-slate-700 bg-slate-950 px-2.5 py-1 font-mono text-xs text-sky-300">
            Bo5 · Game {previousGames.length + 1}
          </span>
          {!isComplete ? (
            <>
              <button
                onClick={handleAutoStep}
                className="inline-flex items-center gap-1 rounded-lg border border-sky-500/50 bg-sky-500/15 px-2.5 py-1.5 text-xs font-semibold text-sky-300 hover:bg-sky-500/25"
              >
                <Play className="h-3.5 w-3.5" /> AI Pick Next
              </button>
              <button
                onClick={handleAutoCompleteGame}
                className="inline-flex items-center gap-1 rounded-lg border border-purple-500/50 bg-purple-500/15 px-2.5 py-1.5 text-xs font-semibold text-purple-300 hover:bg-purple-500/25"
              >
                <FastForward className="h-3.5 w-3.5" /> Auto-Sim Game
              </button>
            </>
          ) : (
            <button
              onClick={onAdvanceGame}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
            >
              <Lock className="h-3.5 w-3.5" /> Lock Game {previousGames.length + 1} → Start Game {previousGames.length + 2}
            </button>
          )}
          <button
            onClick={() => onDraftChange(createEmptyDraft())}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Clear Game
          </button>
          {previousGames.length > 0 && (
            <button
              onClick={onResetSeries}
              className="rounded-lg border border-rose-500/40 px-2.5 py-1.5 text-xs text-rose-300 hover:bg-rose-950/40"
            >
              Reset Series
            </button>
          )}
        </div>
      </div>

      {/* Live Win Probability Bar */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
        <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
          <span className="text-sky-400">
            {blueTeam.shortName} Blue · {blueWinProb}% Win Prob (Comp {blueComp.overallScore}/100)
          </span>
          <span className="font-mono text-[11px] text-slate-300">
            {isComplete ? (
              <span className="inline-flex items-center gap-1 text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" /> Draft Complete — Ready to Lock for Fearless
              </span>
            ) : (
              <span>
                Turn {draft.stepIndex + 1}/20:{' '}
                <strong className={currentStep.side === 'BLUE' ? 'text-sky-400' : 'text-rose-400'}>
                  {currentStep.side} {currentStep.type} ({currentStep.label})
                </strong>
              </span>
            )}
          </span>
          <span className="text-rose-400">
            {redTeam.shortName} Red · {100 - blueWinProb}% Win Prob (Comp {redComp.overallScore}/100)
          </span>
        </div>
        <div className="flex h-3 overflow-hidden rounded-full bg-slate-800">
          <div
            className="bg-gradient-to-r from-sky-600 to-cyan-400 transition-all duration-300"
            style={{ width: `${blueWinProb}%` }}
          />
          <div
            className="bg-gradient-to-r from-rose-500 to-rose-600 transition-all duration-300"
            style={{ width: `${100 - blueWinProb}%` }}
          />
        </div>
      </div>

      {/* Fearless Lockout Strip */}
      {allFearlessLocked.length > 0 && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 font-semibold text-amber-300">
              <Lock className="h-3.5 w-3.5" /> Fearless Locked ({allFearlessLocked.length} champs from Game 1–{previousGames.length}):
            </span>
            {allFearlessLocked.map((id) => (
              <span
                key={id}
                className="rounded border border-amber-500/30 bg-slate-950/80 px-2 py-0.5 text-[11px] text-amber-200 line-through"
              >
                {CHAMPION_BY_ID[id]?.name ?? id}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Main 3-Column Draft Room */}
      <div className="grid gap-4 lg:grid-cols-[270px_1fr_270px]">
        {/* BLUE SIDE */}
        <div className="space-y-3 rounded-xl border border-sky-500/30 bg-slate-900/80 p-3.5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h3 className="text-sm font-bold text-sky-400">{blueTeam.name}</h3>
            <span className="text-[11px] text-slate-400">BLUE SIDE</span>
          </div>

          <div>
            <div className="mb-1 text-[10px] font-semibold uppercase text-slate-400">Bans ({draft.blueBans.length}/5)</div>
            <div className="grid grid-cols-5 gap-1">
              {[0, 1, 2, 3, 4].map((i) => {
                const c = draft.blueBans[i] ? CHAMPION_BY_ID[draft.blueBans[i]] : null;
                return (
                  <div
                    key={i}
                    className="flex h-8 items-center justify-center rounded border border-slate-800 bg-slate-950 px-1 text-center text-[10px] text-rose-300"
                  >
                    {c ? c.name.slice(0, 5) : '—'}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[10px] font-semibold uppercase text-slate-400">Picks ({draft.bluePicks.length}/5)</div>
            {[0, 1, 2, 3, 4].map((i) => {
              const c = draft.bluePicks[i] ? CHAMPION_BY_ID[draft.bluePicks[i]] : null;
              return (
                <div
                  key={i}
                  className={`flex items-center justify-between rounded-lg border px-2.5 py-2 text-xs ${
                    c
                      ? 'border-sky-500/40 bg-sky-950/30 text-white'
                      : 'border-slate-800 bg-slate-950/60 text-slate-600'
                  }`}
                >
                  <span className="font-semibold">{c ? c.name : `B${i + 1} Pick`}</span>
                  {c && (
                    <span className="font-mono text-[10px] text-sky-300">
                      {c.roles.join('/')} · {c.damage}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Blue Comp Stats */}
          <div className="space-y-1 border-t border-slate-800 pt-2 text-[11px]">
            <div className="flex justify-between text-slate-400"><span>Teamfight</span><span className="font-mono text-white">{blueComp.teamfight}</span></div>
            <div className="flex justify-between text-slate-400"><span>Early Pressure</span><span className="font-mono text-white">{blueComp.early}</span></div>
            <div className="flex justify-between text-slate-400"><span>Scaling</span><span className="font-mono text-white">{blueComp.scaling}</span></div>
            <div className="flex justify-between text-slate-400"><span>Objectives</span><span className="font-mono text-white">{blueComp.objective}</span></div>
            <div className="flex justify-between text-slate-400">
              <span>Damage Mix</span>
              <span className="font-mono text-sky-300">
                AD {blueComp.damageMix.AD} · AP {blueComp.damageMix.AP} · TK {blueComp.damageMix.TANK}
              </span>
            </div>
            {blueComp.warnings.map((w, idx) => (
              <div key={idx} className="mt-1 flex items-start gap-1 text-[10px] text-amber-300">
                <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" /> {w}
              </div>
            ))}
          </div>
        </div>

        {/* CENTER: AI ADVISOR + CHAMPION GRID */}
        <div className="space-y-3">
          {/* AI Coach Recommendations */}
          <div className="rounded-xl border border-sky-500/30 bg-slate-900/90 p-3.5">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300">
                <Sparkles className="h-4 w-4" />
                AI Draft Coach — Top Recommendations {currentStep ? `for ${currentStep.side} ${currentStep.type}` : ''}
              </div>
              <span className="text-[11px] text-slate-400">Click any card to lock in</span>
            </div>

            {isComplete ? (
              <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-3 text-xs text-emerald-300">
                Game {previousGames.length + 1} draft is complete. Click <strong>Lock Game → Start Next Game</strong> above to carry Fearless lockouts into Game {previousGames.length + 2}.
              </div>
            ) : (
              <div className="grid gap-2 sm:grid-cols-5">
                {recommendations.map((rec) => (
                  <button
                    key={rec.champion.id}
                    onClick={() => handleSelectChampion(rec.champion.id)}
                    className="flex flex-col justify-between rounded-lg border border-slate-700 bg-slate-950 p-2 text-left transition hover:border-sky-400 hover:bg-sky-950/30"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">{rec.champion.name}</span>
                        <span className="font-mono text-[11px] font-bold text-emerald-400">{rec.score}</span>
                      </div>
                      <span className="mt-0.5 inline-block rounded bg-sky-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-sky-300">
                        {rec.tag}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[10px] leading-tight text-slate-400">{rec.reasons[0]}</p>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Champion Pool Picker */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-1">
                {ROLE_FILTERS.map((r) => (
                  <button
                    key={r}
                    onClick={() => setRoleFilter(r)}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                      roleFilter === r
                        ? 'bg-sky-500 text-slate-950'
                        : 'bg-slate-950 text-slate-400 hover:text-white'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-500" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search champion or tag..."
                  className="rounded-lg border border-slate-700 bg-slate-950 py-1.5 pl-8 pr-3 text-xs text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid max-h-[370px] grid-cols-3 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-4 md:grid-cols-5">
              {filteredChampions.map((c) => {
                const check = canSelectChampion(c.id, draft, previousGames, fearlessMode);
                const isFearlessBlocked =
                  (currentStep?.side === 'BLUE' && blueLocked.has(c.id)) ||
                  (currentStep?.side === 'RED' && redLocked.has(c.id)) ||
                  (fearlessMode === 'FULL' && blueLocked.has(c.id));

                return (
                  <button
                    key={c.id}
                    disabled={!check.allowed}
                    onClick={() => handleSelectChampion(c.id)}
                    title={check.reason ?? `${c.name} (${c.roles.join('/')})`}
                    className={`rounded-lg border p-2 text-left transition ${
                      check.allowed
                        ? 'border-slate-800 bg-slate-950 hover:border-sky-400 hover:bg-slate-900'
                        : isFearlessBlocked
                        ? 'cursor-not-allowed border-amber-500/30 bg-amber-950/20 opacity-55'
                        : 'cursor-not-allowed border-slate-800/60 bg-slate-950/40 opacity-35'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="truncate text-xs font-semibold text-white">{c.name}</span>
                      {isFearlessBlocked ? (
                        <Lock className="h-3 w-3 shrink-0 text-amber-400" />
                      ) : (
                        <span className="text-[10px] font-bold text-sky-400">{c.tier}</span>
                      )}
                    </div>
                    <div className="mt-0.5 flex items-center justify-between text-[10px] text-slate-400">
                      <span>{c.roles.join('/')}</span>
                      <span>{c.damage}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RED SIDE */}
        <div className="space-y-3 rounded-xl border border-rose-500/30 bg-slate-900/80 p-3.5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h3 className="text-sm font-bold text-rose-400">{redTeam.name}</h3>
            <span className="text-[11px] text-slate-400">RED SIDE</span>
          </div>

          <div>
            <div className="mb-1 text-[10px] font-semibold uppercase text-slate-400">Bans ({draft.redBans.length}/5)</div>
            <div className="grid grid-cols-5 gap-1">
              {[0, 1, 2, 3, 4].map((i) => {
                const c = draft.redBans[i] ? CHAMPION_BY_ID[draft.redBans[i]] : null;
                return (
                  <div
                    key={i}
                    className="flex h-8 items-center justify-center rounded border border-slate-800 bg-slate-950 px-1 text-center text-[10px] text-rose-300"
                  >
                    {c ? c.name.slice(0, 5) : '—'}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[10px] font-semibold uppercase text-slate-400">Picks ({draft.redPicks.length}/5)</div>
            {[0, 1, 2, 3, 4].map((i) => {
              const c = draft.redPicks[i] ? CHAMPION_BY_ID[draft.redPicks[i]] : null;
              return (
                <div
                  key={i}
                  className={`flex items-center justify-between rounded-lg border px-2.5 py-2 text-xs ${
                    c
                      ? 'border-rose-500/40 bg-rose-950/30 text-white'
                      : 'border-slate-800 bg-slate-950/60 text-slate-600'
                  }`}
                >
                  <span className="font-semibold">{c ? c.name : `R${i + 1} Pick`}</span>
                  {c && (
                    <span className="font-mono text-[10px] text-rose-300">
                      {c.roles.join('/')} · {c.damage}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Red Comp Stats */}
          <div className="space-y-1 border-t border-slate-800 pt-2 text-[11px]">
            <div className="flex justify-between text-slate-400"><span>Teamfight</span><span className="font-mono text-white">{redComp.teamfight}</span></div>
            <div className="flex justify-between text-slate-400"><span>Early Pressure</span><span className="font-mono text-white">{redComp.early}</span></div>
            <div className="flex justify-between text-slate-400"><span>Scaling</span><span className="font-mono text-white">{redComp.scaling}</span></div>
            <div className="flex justify-between text-slate-400"><span>Objectives</span><span className="font-mono text-white">{redComp.objective}</span></div>
            <div className="flex justify-between text-slate-400">
              <span>Damage Mix</span>
              <span className="font-mono text-rose-300">
                AD {redComp.damageMix.AD} · AP {redComp.damageMix.AP} · TK {redComp.damageMix.TANK}
              </span>
            </div>
            {redComp.warnings.map((w, idx) => (
              <div key={idx} className="mt-1 flex items-start gap-1 text-[10px] text-amber-300">
                <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" /> {w}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
