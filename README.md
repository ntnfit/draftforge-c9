# DraftForge C9 — LoL Fearless Draft Organizer & Macro Scouting Engine

Built for **Cloud9 x JetBrains: Sky's The Limit Hackathon 2026** — **Category 2 (League of Legends): Macro Scouting & Draft Management System**.

## Features
- **True Fearless Draft Simulator (Bo3 / Bo5):** Enforces official 20-step pro draft order with **Full Fearless** (locks both teams' previous picks), **Soft Fearless** (locks own team's previous picks), and **Standard** modes across multi-game series.
- **Live Composition & Win-Probability Engine:** Evaluates Teamfight, Early Pressure, Scaling, Pick Potential, Objective Control, AP/AD/Tank damage balance, and flex ambiguity at every turn.
- **AI Draft Coach Advisor:** Recommends top 5 bans/picks per turn using opponent priority-ban pools, counter-matchups, composition gap detection, and Fearless preservation.
- **Automated Macro Scouting & Summoner's Rift Heatmap:** Interactive SVG map visualizing early gank zones, vision setups, first-blood clusters, and objective control timings (Voidgrubs, Dragons, Baron) plus player Fearless Depth matrices.
- **GRID Esports Series State JSON Importer:** Paste or drop GRID `seriesState` JSON payloads to instantly generate an opponent scouting profile wired directly into the AI Draft Coach.
- **1-Click Coach's Playbook Export:** Generates a structured Markdown pre-match dossier ready for coaching staff.

## Quick Start
```bash
npm install
npm run dev
```

## Verification
```bash
npm run typecheck
npm test
npm run build
```
