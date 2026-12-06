# AI-Powered Workflow Story: Building DraftForge C9 with JetBrains Tools

*(Submission for the **Cloud9 x JetBrains $1,000 Bonus Prize: Best AI-Powered Workflow Story**)*

## The Challenge
Building a tournament-ready League of Legends Fearless Draft & Macro Scouting platform within a hackathon sprint requires three tightly coupled systems:
1. A deterministic 20-step draft state machine with Full/Soft Fearless series lockouts.
2. A scouting-aware recommendation engine combining composition balance, counter-matchups, and player comfort pools.
3. A schema-resilient GRID Esports Series State JSON importer and interactive Summoner's Rift tactical heatmap.

## How JetBrains + AI Accelerated the Build
- **Strict Type-Driven Domain Modeling in WebStorm:** Defining `Champion`, `TeamScoutingProfile`, and `GameDraftState` first in TypeScript let WebStorm's type engine catch role/side mismatches instantly while iterating on the 20-step pro draft sequence.
- **AI-Assisted Edge-Case Generation (Junie / Air):** Instead of manually writing boilerplate test fixtures, we used AI-assisted test generation to verify tricky Fearless Draft edge cases — such as ensuring Game 1 *bans* remain available in Game 2 while Game 1 *picks* are locked for both teams in Full Fearless and only for the picking team in Soft Fearless.
- **Rapid GRID Schema Adaptation:** Using AI-assisted JSON transformation, we built `parseGridSeriesJson()` to map nested `seriesState.games[].teams[].players[]` records directly into per-player Fearless Depth scores and live AI Draft Coach ban recommendations in under 150 lines of clean TypeScript.

## Key Takeaway
Pairing deterministic TypeScript domain engines and automated Vitest suites inside JetBrains WebStorm with AI-assisted iteration compressed what would normally be a multi-week esports analytics prototype into a single focused build cycle with zero TypeScript errors and 100% passing domain tests.
