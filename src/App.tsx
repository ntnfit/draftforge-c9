import React, { useState } from 'react';
import { Swords, Radar, FileDown, Shield } from 'lucide-react';
import { TEAM_PROFILES, type TeamScoutingProfile } from './data/teams';
import {
  createEmptyDraft,
  type CompletedGame,
  type FearlessMode,
  type GameDraftState,
} from './engine/fearlessDraft';
import { generateCoachPlaybookMarkdown } from './engine/playbookExport';
import { FearlessDraftView } from './components/FearlessDraftView';
import { MacroScoutingView } from './components/MacroScoutingView';

export default function App() {
  const [tab, setTab] = useState<'draft' | 'scouting'>('draft');
  const [teams, setTeams] = useState<TeamScoutingProfile[]>(TEAM_PROFILES);
  const [blueTeamId, setBlueTeamId] = useState<string>('c9');
  const [redTeamId, setRedTeamId] = useState<string>('tl');
  const [scoutingTeamId, setScoutingTeamId] = useState<string>('tl');
  const [fearlessMode, setFearlessMode] = useState<FearlessMode>('FULL');
  const [previousGames, setPreviousGames] = useState<CompletedGame[]>([]);
  const [draft, setDraft] = useState<GameDraftState>(createEmptyDraft);

  const handleAdvanceGame = () => {
    setPreviousGames((prev) => [
      ...prev,
      {
        gameNumber: prev.length + 1,
        bluePicks: draft.bluePicks,
        redPicks: draft.redPicks,
        blueBans: draft.blueBans,
        redBans: draft.redBans,
      },
    ]);
    setDraft(createEmptyDraft());
  };

  const handleResetSeries = () => {
    setPreviousGames([]);
    setDraft(createEmptyDraft());
  };

  const handleImportTeam = (team: TeamScoutingProfile) => {
    setTeams((prev) => [...prev, team]);
    setScoutingTeamId(team.id);
    setRedTeamId(team.id);
  };

  const handleExportPlaybook = () => {
    const blueTeam = teams.find((t) => t.id === blueTeamId) ?? teams[0];
    const redTeam = teams.find((t) => t.id === redTeamId) ?? teams[1] ?? teams[0];
    const md = generateCoachPlaybookMarkdown({
      blueTeam,
      redTeam,
      fearlessMode,
      previousGames,
      currentDraft: draft,
    });
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `draftforge-c9-${blueTeam.shortName}-vs-${redTeam.shortName}-g${previousGames.length + 1}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-800/90 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-sky-400 to-blue-600 text-slate-950 shadow-lg shadow-sky-500/20">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-extrabold tracking-tight text-white">DraftForge C9</h1>
                <span className="rounded bg-sky-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-sky-300">
                  Cloud9 × JetBrains
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                LoL Fearless Draft Organizer &amp; Automated Macro Scouting Engine
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setTab('draft')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                tab === 'draft'
                  ? 'bg-sky-500 text-slate-950'
                  : 'border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700'
              }`}
            >
              <Swords className="h-3.5 w-3.5" /> Fearless Draft Room
            </button>
            <button
              onClick={() => setTab('scouting')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                tab === 'scouting'
                  ? 'bg-sky-500 text-slate-950'
                  : 'border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700'
              }`}
            >
              <Radar className="h-3.5 w-3.5" /> Macro Scouting &amp; GRID
            </button>
            <button
              onClick={handleExportPlaybook}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20"
            >
              <FileDown className="h-3.5 w-3.5" /> Export Playbook
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-5">
        {tab === 'draft' ? (
          <FearlessDraftView
            teams={teams}
            blueTeamId={blueTeamId}
            redTeamId={redTeamId}
            onBlueTeamChange={setBlueTeamId}
            onRedTeamChange={setRedTeamId}
            fearlessMode={fearlessMode}
            onFearlessModeChange={setFearlessMode}
            previousGames={previousGames}
            draft={draft}
            onDraftChange={setDraft}
            onAdvanceGame={handleAdvanceGame}
            onResetSeries={handleResetSeries}
          />
        ) : (
          <MacroScoutingView
            teams={teams}
            selectedTeamId={scoutingTeamId}
            onSelectTeam={setScoutingTeamId}
            onImportTeam={handleImportTeam}
          />
        )}
      </main>
    </div>
  );
}
