import React, { useState } from 'react';
import { Database, ShieldAlert, Upload, CheckCircle2, AlertTriangle } from 'lucide-react';
import { CHAMPION_BY_ID } from '../data/champions';
import type { TeamScoutingProfile } from '../data/teams';
import { parseGridSeriesJson, SAMPLE_GRID_JSON } from '../engine/gridAdapter';
import { RiftHeatmap } from './RiftHeatmap';

interface MacroScoutingViewProps {
  teams: TeamScoutingProfile[];
  selectedTeamId: string;
  onSelectTeam: (id: string) => void;
  onImportTeam: (team: TeamScoutingProfile) => void;
}

export const MacroScoutingView: React.FC<MacroScoutingViewProps> = ({
  teams,
  selectedTeamId,
  onSelectTeam,
  onImportTeam,
}) => {
  const team = teams.find((t) => t.id === selectedTeamId) ?? teams[0];
  const [showImport, setShowImport] = useState(false);
  const [jsonInput, setJsonInput] = useState(SAMPLE_GRID_JSON);
  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccess, setImportSuccess] = useState<string | null>(null);

  const handleImport = () => {
    setImportError(null);
    setImportSuccess(null);
    try {
      const profile = parseGridSeriesJson(jsonInput);
      onImportTeam(profile);
      setImportSuccess(`Imported ${profile.name} (${profile.gamesAnalyzed} games) from GRID JSON!`);
      setShowImport(false);
    } catch (err) {
      setImportError(err instanceof Error ? err.message : 'Invalid JSON');
    }
  };

  return (
    <div className="space-y-4">
      {/* Team Selector + GRID Import */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/80 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-400">Scouting Target:</span>
          {teams.map((t) => (
            <button
              key={t.id}
              onClick={() => onSelectTeam(t.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                t.id === team.id
                  ? 'bg-sky-500 text-slate-950 shadow shadow-sky-500/30'
                  : 'border border-slate-700 bg-slate-950 text-slate-300 hover:border-sky-500/50'
              }`}
            >
              {t.shortName} · {t.name}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowImport((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/50 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-300 hover:bg-sky-500/20"
        >
          <Upload className="h-3.5 w-3.5" />
          Import GRID Series JSON
        </button>
      </div>

      {importSuccess && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-950/40 px-4 py-2.5 text-xs text-emerald-300">
          <CheckCircle2 className="h-4 w-4" />
          {importSuccess}
        </div>
      )}

      {showImport && (
        <div className="rounded-xl border border-sky-500/40 bg-slate-900 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-white">GRID Esports Series State JSON Importer</h3>
              <p className="text-xs text-slate-400">
                Paste a GRID Central Data / Series State JSON payload (sample Gen.G LCK series preloaded below).
              </p>
            </div>
            <button
              onClick={() => setJsonInput(SAMPLE_GRID_JSON)}
              className="rounded border border-slate-700 px-2 py-1 text-xs text-slate-300 hover:bg-slate-800"
            >
              Reset Sample JSON
            </button>
          </div>
          <textarea
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            rows={8}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 font-mono text-xs text-sky-200 focus:border-sky-500 focus:outline-none"
          />
          {importError && (
            <div className="flex items-center gap-1.5 text-xs text-rose-400">
              <AlertTriangle className="h-4 w-4" /> {importError}
            </div>
          )}
          <div className="flex justify-end gap-2">
            <button
              onClick={() => setShowImport(false)}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300"
            >
              Cancel
            </button>
            <button
              onClick={handleImport}
              className="rounded-lg bg-sky-500 px-4 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400"
            >
              Parse &amp; Add to Scouting Hub
            </button>
          </div>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
          <div className="text-[11px] text-slate-400">Blue / Red WR</div>
          <div className="mt-1 text-lg font-bold text-white">
            <span className="text-sky-400">{team.blueWinRate}%</span>
            <span className="mx-1 text-slate-600">/</span>
            <span className="text-rose-400">{team.redWinRate}%</span>
          </div>
          <div className="mt-0.5 text-[11px] text-slate-500">{team.gamesAnalyzed} games · {team.dataSource}</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
          <div className="text-[11px] text-slate-400">Voidgrub Control</div>
          <div className="mt-1 text-lg font-bold text-indigo-300">{team.voidgrubControl}%</div>
          <div className="mt-0.5 text-[11px] text-slate-500">First Tower: {team.firstTowerRate}%</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
          <div className="text-[11px] text-slate-400">Dragon Control</div>
          <div className="mt-1 text-lg font-bold text-amber-300">{team.dragonControl}%</div>
          <div className="mt-0.5 text-[11px] text-slate-500">First Blood: {team.firstBloodRate}%</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
          <div className="text-[11px] text-slate-400">Baron Control</div>
          <div className="mt-1 text-lg font-bold text-purple-300">{team.baronControl}%</div>
          <div className="mt-0.5 text-[11px] text-slate-500">Avg Duration: {team.avgGameDurationMin}m</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
          <div className="text-[11px] text-slate-400">Early JGL Pathing</div>
          <div className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-white">
            <span className="text-sky-300">T {team.earlyJungleSplit.top}%</span>·
            <span className="text-emerald-300">M {team.earlyJungleSplit.mid}%</span>·
            <span className="text-amber-300">B {team.earlyJungleSplit.bot}%</span>
          </div>
          <div className="mt-1.5 flex h-2 overflow-hidden rounded-full bg-slate-800">
            <div style={{ width: `${team.earlyJungleSplit.top}%` }} className="bg-sky-400" />
            <div style={{ width: `${team.earlyJungleSplit.mid}%` }} className="bg-emerald-400" />
            <div style={{ width: `${team.earlyJungleSplit.bot}%` }} className="bg-amber-400" />
          </div>
        </div>
      </div>

      {/* Heatmap + Coach Notes */}
      <div className="grid gap-4 lg:grid-cols-[1.45fr_1fr]">
        <RiftHeatmap hotspots={team.hotspots} teamName={team.name} />

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-sky-400" />
            <h3 className="text-sm font-semibold text-white">Automated Macro Takeaways</h3>
          </div>
          <p className="rounded-lg border border-sky-500/20 bg-sky-950/30 p-3 text-xs text-sky-200">
            <strong>Identity:</strong> {team.signatureStyle}
          </p>
          <ul className="space-y-2 text-xs text-slate-300">
            {team.coachNotes.map((note, idx) => (
              <li key={idx} className="flex gap-2 rounded-lg border border-slate-800/80 bg-slate-950/60 p-2.5">
                <span className="font-mono text-sky-400">0{idx + 1}</span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Player Champion Pool & Fearless Depth Matrix */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white">Player Champion Pool &amp; Fearless Depth</h3>
          <span className="text-xs text-slate-400">Priority Ban flags feed directly into the AI Draft Advisor</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] uppercase text-slate-400">
                <th className="py-2 pr-3">Player</th>
                <th className="py-2 pr-3">Fearless Depth</th>
                <th className="py-2 pr-3">KP% / CS/m</th>
                <th className="py-2">Top Pro Picks (WR · KDA · GD@15)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {team.players.map((p) => (
                <tr key={p.ign} className="hover:bg-slate-800/30">
                  <td className="py-2.5 pr-3 font-semibold text-white">
                    <span className="mr-1.5 rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-sky-300">
                      {p.role}
                    </span>
                    {p.ign}
                  </td>
                  <td className="py-2.5 pr-3">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-20 overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full bg-gradient-to-r from-sky-500 to-cyan-300"
                          style={{ width: `${p.fearlessDepth}%` }}
                        />
                      </div>
                      <span className="font-mono text-sky-300">{p.fearlessDepth}</span>
                    </div>
                  </td>
                  <td className="py-2.5 pr-3 font-mono text-slate-300">
                    {p.killParticipation}% / {p.avgCsMin}
                  </td>
                  <td className="py-2.5">
                    <div className="flex flex-wrap gap-1.5">
                      {p.pool.map((entry) => {
                        const champ = CHAMPION_BY_ID[entry.championId];
                        return (
                          <span
                            key={entry.championId}
                            className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] ${
                              entry.priorityBan
                                ? 'border-rose-500/50 bg-rose-950/50 text-rose-200'
                                : 'border-slate-700 bg-slate-950 text-slate-300'
                            }`}
                          >
                            {entry.priorityBan && <ShieldAlert className="h-3 w-3 text-rose-400" />}
                            <strong>{champ?.name ?? entry.championId}</strong>
                            <span className="text-slate-400">
                              {entry.winRate}% ({entry.games}g) · {entry.gd15 >= 0 ? '+' : ''}
                              {entry.gd15}g
                            </span>
                          </span>
                        );
                      })}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
