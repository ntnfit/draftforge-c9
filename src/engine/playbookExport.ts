import { CHAMPION_BY_ID } from '../data/champions';
import type { TeamScoutingProfile } from '../data/teams';
import {
  analyzeComposition,
  estimateBlueWinProbability,
  type CompletedGame,
  type FearlessMode,
  type GameDraftState,
} from './fearlessDraft';

function names(ids: string[]): string {
  return ids.length > 0 ? ids.map((id) => CHAMPION_BY_ID[id]?.name ?? id).join(', ') : '—';
}

export function generateCoachPlaybookMarkdown(params: {
  blueTeam: TeamScoutingProfile;
  redTeam: TeamScoutingProfile;
  fearlessMode: FearlessMode;
  previousGames: CompletedGame[];
  currentDraft: GameDraftState;
}): string {
  const { blueTeam, redTeam, fearlessMode, previousGames, currentDraft } = params;
  const blueProb = estimateBlueWinProbability(
    currentDraft.bluePicks,
    currentDraft.redPicks,
    blueTeam,
    redTeam
  );
  const blueComp = analyzeComposition(currentDraft.bluePicks);
  const redComp = analyzeComposition(currentDraft.redPicks);

  const lines: string[] = [
    `# DraftForge C9 — Pre-Match Coach Playbook`,
    ``,
    `**Matchup:** ${blueTeam.name} (Blue) vs ${redTeam.name} (Red)  `,
    `**Fearless Mode:** ${fearlessMode} | **Current Game:** Game ${previousGames.length + 1}`,
    ``,
    `## 1. Live Draft Projection`,
    `- **Projected Win Probability:** ${blueTeam.shortName} **${blueProb}%** — ${redTeam.shortName} **${100 - blueProb}%**`,
    `- **${blueTeam.shortName} Bans:** ${names(currentDraft.blueBans)}`,
    `- **${blueTeam.shortName} Picks:** ${names(currentDraft.bluePicks)} (Score ${blueComp.overallScore}/100 | TF ${blueComp.teamfight} · Scale ${blueComp.scaling} · Obj ${blueComp.objective})`,
    `- **${redTeam.shortName} Bans:** ${names(currentDraft.redBans)}`,
    `- **${redTeam.shortName} Picks:** ${names(currentDraft.redPicks)} (Score ${redComp.overallScore}/100 | TF ${redComp.teamfight} · Scale ${redComp.scaling} · Obj ${redComp.objective})`,
    ``,
    `## 2. Opponent Macro Scouting (${redTeam.name})`,
    `- **Identity:** ${redTeam.signatureStyle}`,
    `- **Side Winrates:** Blue ${redTeam.blueWinRate}% / Red ${redTeam.redWinRate}% | **Avg Duration:** ${redTeam.avgGameDurationMin} min`,
    `- **Early Objective Control:** Voidgrubs ${redTeam.voidgrubControl}% · Dragons ${redTeam.dragonControl}% · Baron ${redTeam.baronControl}%`,
    `- **Early Jungle Pathing Split:** Top ${redTeam.earlyJungleSplit.top}% / Mid ${redTeam.earlyJungleSplit.mid}% / Bot ${redTeam.earlyJungleSplit.bot}%`,
    ``,
    `### Key Coaching Takeaways`,
    ...redTeam.coachNotes.map((n) => `- ${n}`),
    ``,
    `## 3. Priority Ban Targets (${redTeam.name})`,
    ...redTeam.players.flatMap((p) =>
      p.pool
        .filter((e) => e.priorityBan)
        .map(
          (e) =>
            `- **${p.role} ${p.ign} — ${CHAMPION_BY_ID[e.championId]?.name ?? e.championId}:** ${e.winRate}% WR (${e.games}g, ${e.kda} KDA, ${e.gd15 >= 0 ? '+' : ''}${e.gd15} GD@15)`
        )
    ),
  ];

  if (previousGames.length > 0) {
    lines.push(``, `## 4. Fearless Series History`);
    for (const g of previousGames) {
      lines.push(
        `- **Game ${g.gameNumber}:** Blue [${names(g.bluePicks)}] vs Red [${names(g.redPicks)}]`
      );
    }
  }

  return lines.join('\n');
}
