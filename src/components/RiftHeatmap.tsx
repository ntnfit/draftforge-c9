import React, { useState } from 'react';
import type { MapHotspot } from '../data/teams';

interface RiftHeatmapProps {
  hotspots: MapHotspot[];
  teamName: string;
}

const TYPE_COLOR: Record<MapHotspot['type'], string> = {
  objective: '#38bdf8',
  gank: '#f97316',
  ward: '#a855f7',
  'first-blood': '#ef4444',
};

export const RiftHeatmap: React.FC<RiftHeatmapProps> = ({ hotspots, teamName }) => {
  const [selected, setSelected] = useState<MapHotspot | null>(hotspots[0] ?? null);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-white">Summoner&apos;s Rift Macro Heatmap</h3>
          <p className="text-xs text-slate-400">{teamName} early-to-mid game event clusters (0:00–22:00)</p>
        </div>
        <div className="flex flex-wrap gap-2 text-[11px] text-slate-300">
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-sky-400" />Objective</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-orange-500" />Gank</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-purple-500" />Vision</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-red-500" />First Blood</span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
        <svg
          viewBox="0 0 100 100"
          className="aspect-square w-full rounded-lg border border-slate-800 bg-slate-950"
        >
          {/* Base map grid */}
          <defs>
            <linearGradient id="riverGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0369a1" stopOpacity="0.18" />
            </linearGradient>
          </defs>

          {/* Outer lanes */}
          <path d="M 10 90 L 10 10 L 90 10" fill="none" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
          <path d="M 10 90 L 90 90 L 90 10" fill="none" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
          {/* Mid lane */}
          <line x1="12" y1="88" x2="88" y2="12" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
          {/* River */}
          <line x1="16" y1="16" x2="84" y2="84" stroke="url(#riverGrad)" strokeWidth="8" strokeLinecap="round" />

          {/* Bases */}
          <circle cx="11" cy="89" r="7" fill="#0ea5e9" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="0.8" />
          <text x="11" y="90.5" textAnchor="middle" fill="#7dd3fc" fontSize="3.2" fontWeight="bold">BLUE</text>
          <circle cx="89" cy="11" r="7" fill="#f43f5e" fillOpacity="0.25" stroke="#fb7185" strokeWidth="0.8" />
          <text x="89" y="12.5" textAnchor="middle" fill="#fda4af" fontSize="3.2" fontWeight="bold">RED</text>

          {/* Baron / Voidgrub & Dragon pits */}
          <circle cx="34" cy="31" r="4.5" fill="#1e1b4b" stroke="#6366f1" strokeWidth="0.7" />
          <text x="34" y="25" textAnchor="middle" fill="#a5b4fc" fontSize="2.8">BARON / GRUBS</text>
          <circle cx="66" cy="69" r="4.5" fill="#451a03" stroke="#f59e0b" strokeWidth="0.7" />
          <text x="66" y="76.5" textAnchor="middle" fill="#fcd34d" fontSize="2.8">DRAGON</text>

          {/* Hotspots */}
          {hotspots.map((h) => {
            const color = TYPE_COLOR[h.type];
            const isSel = selected?.id === h.id;
            const radius = 3 + (h.intensity / 100) * 5;
            return (
              <g
                key={h.id}
                onClick={() => setSelected(h)}
                className="cursor-pointer"
              >
                <circle cx={h.x} cy={h.y} r={radius + 2.5} fill={color} fillOpacity={isSel ? 0.35 : 0.16} />
                <circle
                  cx={h.x}
                  cy={h.y}
                  r={radius * 0.55}
                  fill={color}
                  stroke={isSel ? '#ffffff' : '#0f172a'}
                  strokeWidth={isSel ? 1.1 : 0.6}
                />
              </g>
            );
          })}
        </svg>

        <div className="flex flex-col gap-2">
          {hotspots.map((h) => {
            const active = selected?.id === h.id;
            return (
              <button
                key={h.id}
                onClick={() => setSelected(h)}
                className={`rounded-lg border p-2.5 text-left transition ${
                  active
                    ? 'border-sky-500/70 bg-sky-950/40'
                    : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">{h.label}</span>
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-sky-300">
                    {h.timestamp}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">{h.detail}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
