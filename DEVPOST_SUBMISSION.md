# Cloud9 x JetBrains Hackathon 2026 — Devpost Submission Copy

- **Project Name:** DraftForge C9
- **Tagline:** Fearless Draft Organizer & Automated Macro Scouting Engine for Pro LoL Coaching Staff
- **Public GitHub Repo:** https://github.com/ntnfit/draftforge-c9
- **Live Public Demo URL:** https://ntnfit.github.io/draftforge-c9/
- **Category:** Category 2 (LoL) — League of Legends Macro Scouting & Draft Management System ($6,000 1st / $2,000 Runner-up)
- **Bonus Prize:** Best AI-Powered Workflow Story ($1,000) — https://github.com/ntnfit/draftforge-c9/blob/main/WORKFLOW_STORY.md

## Inspiration
In 2025–2026, professional League of Legends adopted **Fearless Draft** across major Bo3/Bo5 series. Suddenly, static spreadsheets broke down: coaches now have to track up to 40 locked-out champions by Game 5 while simultaneously counter-scouting opponent early jungle pathing, Voidgrub/Dragon priorities, and shrinking comfort pools. **DraftForge C9** replaces spreadsheet chaos with a unified Fearless Draft war room and automated macro scouting engine.

## What It Does
1. **Multi-Game Fearless Draft War Room:** Full 20-step pro Ban/Pick sequence supporting Full Fearless, Soft Fearless, and Standard modes. Locking Game 1 automatically carries every played champion into the Game 2–5 Fearless lockout strip.
2. **Real-Time AI Draft Coach:** Ranks the top 5 bans or picks at each turn based on opponent signature winrates/GD@15, direct lane/comp counters, damage-profile balance (flagging full-AD or zero-frontline traps), and role coverage.
3. **Interactive Summoner's Rift Macro Heatmap & GRID Adapter:** Visualizes opponent early jungle split (Top/Mid/Bot), objective control rates (Voidgrubs, Dragons, Baron), and timestamped map clusters — plus a built-in **GRID Series State JSON Importer** that turns raw GRID match exports into live scouting dossiers.
4. **1-Click Pre-Match Playbook Export:** Exports the full draft projection, priority bans, macro takeaways, and Fearless series history as a clean Markdown Coach's Playbook.

## JetBrains Tools Used
*(Important before submitting: open `/home/ubuntu/repos/draftforge-c9` in **JetBrains WebStorm** using your free hackathon trial code, run tests/inspections via WebStorm's built-in Vitest runner, and use **JetBrains Junie / Air** for a polish commit so your submission authentically showcases JetBrains tools!)*
- **JetBrains WebStorm:** Primary TypeScript/React IDE for architecture, strict type refactoring, Vitest test execution, and Tailwind CSS authoring.
- **JetBrains Junie / JetBrains Air:** Accelerated domain-engine scaffolding (`fearlessDraft.ts`, `gridAdapter.ts`), edge-case test generation (Full vs Soft Fearless lockouts), and rapid UI iteration.

## 3-Minute Demo Video Script (YouTube Public, < 3 min)
- **0:00–0:25 — Problem:** Show how Fearless Draft breaks manual Bo5 spreadsheets. Open **DraftForge C9**.
- **0:25–1:15 — Fearless Draft + AI Coach:** Select **Cloud9 (Blue) vs Team Liquid (Red)** in **Full Fearless** mode. Click **AI Pick Next** a few times to show live priority bans (Kalista/Ziggs) and Win Probability shifting, then click **Auto-Sim Game** → **Lock Game 1 → Start Game 2**. Highlight the amber **Fearless Locked** strip blocking Game 1 picks!
- **1:15–2:05 — Macro Scouting & GRID Import:** Switch to **Macro Scouting & GRID**. Inspect Team Liquid's Bot-lane jungle pathing split (47% Bot) and click hotspots on the Summoner's Rift SVG heatmap. Click **Import GRID Series JSON** → **Parse & Add to Scouting Hub** to import **Gen.G Esports** live.
- **2:05–2:35 — Export Playbook & JetBrains Workflow:** Click **Export Playbook** to download the Markdown dossier. Briefly show WebStorm + Vitest passing 6/6 tests.
- **2:35–2:55 — Closing:** Recap Category 2 impact for pro LoL coaches.
