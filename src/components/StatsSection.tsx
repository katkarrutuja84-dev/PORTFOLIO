import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import type { PlayerProfile, ShotZone, StatSplitKey } from '../types/player';
import { useCountUp, useInView } from '../hooks/useScrollReveal';

interface StatsSectionProps {
  profile: PlayerProfile;
  onOpenEditor: () => void;
}

const SPLIT_OPTIONS: { key: StatSplitKey; label: string }[] = [
  { key: 'current', label: '2025–26 Season' },
  { key: 'career', label: 'Career Avg' },
  { key: 'playoffs', label: 'Playoffs' },
];

interface StatCardProps {
  label: string;
  abbr: string;
  value: number;
  maxScale: number;
  suffix?: string;
  benchmark: string;
  isActive: boolean;
  accent?: boolean;
}

function AnimatedStatCard({
  label,
  abbr,
  value,
  maxScale,
  suffix = '',
  benchmark,
  isActive,
  accent = false,
}: StatCardProps) {
  const displayValue = useCountUp(value, isActive, 1050, 1);
  const progress = Math.min(Math.max(value / maxScale, 0.08), 1);

  return (
    <div className="group flex flex-col justify-between border border-white/10 bg-[#101012] p-6 transition-colors duration-200 hover:border-white/25 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <span className="font-mono text-[11px] tracking-[0.16em] text-[#A1A1AA] uppercase">
          {abbr}
        </span>
        <span className="font-mono text-[11px] text-[#71717A] tabular-nums">
          {benchmark}
        </span>
      </div>

      <div className="my-6">
        <p
          className={`font-display text-5xl font-extrabold leading-none tracking-tight tabular-nums sm:text-6xl ${
            accent ? 'text-[#FF5500]' : 'text-[#F5F5F4]'
          }`}
        >
          {displayValue}
          {suffix}
        </p>
        <p className="mt-2 text-sm font-medium text-[#D4D4D8]">{label}</p>
      </div>

      {/* Compositor-safe scaleX progress bar */}
      <div className="h-[3px] w-full overflow-hidden bg-white/10">
        <div
          className={`h-full w-full origin-left transition-transform duration-1000 ease-out ${
            accent ? 'bg-[#FF5500]' : 'bg-[#F5F5F4] group-hover:bg-[#FF5500]'
          }`}
          style={{
            transform: isActive ? `scaleX(${progress})` : 'scaleX(0)',
          }}
        />
      </div>
    </div>
  );
}

function ShotChartPanel({ zones }: { zones: ShotZone[] }) {
  const [selectedId, setSelectedId] = useState<string>(zones[0]?.id ?? '');
  const activeZone = zones.find((z) => z.id === selectedId) ?? zones[0];

  return (
    <div className="flex flex-col border border-white/10 bg-[#101012] p-6 sm:p-8 lg:flex-row lg:items-center lg:gap-10">
      <div className="flex-1">
        <p className="font-mono text-[11px] tracking-[0.18em] text-[#FF5500] uppercase">
          Shooting Zones (Demo Split)
        </p>
        <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F4] uppercase">
          Half-Court Efficiency Map
        </h3>
        <p className="mt-2 max-w-md text-sm text-[#A1A1AA]">
          Select any zone on the court diagram to inspect shooting accuracy and shot volume distribution.
        </p>

        {activeZone && (
          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA] uppercase">
                Zone
              </p>
              <p className="mt-1 text-sm font-semibold text-[#F5F5F4]">
                {activeZone.label}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA] uppercase">
                Efficiency
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-[#FF5500] tabular-nums">
                {activeZone.pct.toFixed(1)}%
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA] uppercase">
                Made / Att
              </p>
              <p className="mt-1 font-mono text-sm font-medium text-[#F5F5F4] tabular-nums">
                {activeZone.makes} / {activeZone.attempts}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Half-court Inline SVG Diagram */}
      <div className="mt-8 w-full max-w-[380px] shrink-0 lg:mt-0">
        <svg
          viewBox="0 0 400 320"
          className="h-auto w-full border border-white/10 bg-[#0A0A0C]"
          role="img"
          aria-label="Interactive basketball half-court shooting efficiency map"
        >
          {/* Outer Court Lines */}
          <rect x="10" y="10" width="380" height="300" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
          {/* Paint / Key */}
          <rect x="135" y="10" width="130" height="150" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2" />
          {/* Free-throw circle */}
          <circle cx="200" cy="160" r="46" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
          {/* Backboard & Rim */}
          <line x1="176" y1="36" x2="224" y2="36" stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
          <circle cx="200" cy="46" r="8" fill="none" stroke="#FF5500" strokeWidth="1.8" />
          {/* Restricted Arc */}
          <path d="M 168 46 A 32 32 0 0 0 232 46" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          {/* Three-Point Arc & Corners */}
          <path
            d="M 48 10 L 48 102 A 164 164 0 0 0 352 102 L 352 10"
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.4"
          />

          {/* Interactive Zone Markers */}
          {zones.map((zone) => {
            const isSelected = zone.id === activeZone?.id;
            const radius = isSelected ? 27 : 22;
            const heatColor =
              zone.pct >= 50
                ? 'rgba(255, 85, 0, 0.92)'
                : zone.pct >= 43
                ? 'rgba(255, 85, 0, 0.62)'
                : 'rgba(255, 255, 255, 0.16)';

            return (
              <g
                key={zone.id}
                onClick={() => setSelectedId(zone.id)}
                onMouseEnter={() => setSelectedId(zone.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`${zone.label}: ${zone.pct}%`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(zone.id);
                  }
                }}
              >
                <circle
                  cx={zone.cx}
                  cy={zone.cy}
                  r={radius}
                  fill={isSelected ? '#FF5500' : heatColor}
                  stroke={isSelected ? '#FFFFFF' : 'rgba(255,255,255,0.25)'}
                  strokeWidth={isSelected ? 2 : 1}
                  className="transition-all duration-200"
                />
                <text
                  x={zone.cx}
                  y={zone.cy + 4}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="500"
                >
                  {zone.pct.toFixed(0)}%
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export function StatsSection({ profile, onOpenEditor }: StatsSectionProps) {
  const [split, setSplit] = useState<StatSplitKey>('current');
  const { ref, isInView } = useInView(0.12);
  const activeStats = profile.stats[split];

  const cards: StatCardProps[] = [
    {
      label: 'Points Per Game',
      abbr: 'PPG',
      value: activeStats.ppg,
      maxScale: 35,
      benchmark: `${activeStats.gamesPlayed} GP`,
      isActive: isInView,
      accent: true,
    },
    {
      label: 'Rebounds Per Game',
      abbr: 'RPG',
      value: activeStats.rpg,
      maxScale: 12,
      benchmark: `${activeStats.minutesPerGame.toFixed(1)} MIN`,
      isActive: isInView,
    },
    {
      label: 'Assists Per Game',
      abbr: 'APG',
      value: activeStats.apg,
      maxScale: 10,
      benchmark: 'GUARD AVG',
      isActive: isInView,
    },
    {
      label: 'Steals Per Game',
      abbr: 'SPG',
      value: activeStats.spg,
      maxScale: 3.5,
      benchmark: 'TWO-WAY',
      isActive: isInView,
    },
    {
      label: 'Field Goal Percentage',
      abbr: 'FG%',
      value: activeStats.fgPct,
      maxScale: 65,
      suffix: '%',
      benchmark: 'EFFICIENCY',
      isActive: isInView,
    },
    {
      label: 'Three-Point Percentage',
      abbr: '3P%',
      value: activeStats.threePct,
      maxScale: 55,
      suffix: '%',
      benchmark: `FT ${activeStats.ftPct.toFixed(1)}%`,
      isActive: isInView,
      accent: true,
    },
  ];

  return (
    <section
      id="stats"
      className="relative border-t border-white/10 bg-[#060607] py-20 lg:py-28"
    >
      <div ref={ref} className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Header + Interactive Split Tabs */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#FF5500] uppercase">
              02. Career Statistics
            </p>
            <h2 className="mt-2 text-balance font-display text-4xl font-extrabold tracking-tight text-[#F5F5F4] uppercase sm:text-5xl lg:text-6xl">
              Numbers That Speak
            </h2>
            <p className="mt-2 text-xs text-[#A1A1AA]">
              Sample demo metrics — click Edit Stats to customize every figure for any player.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex border border-white/10 bg-[#101012] p-1"
              role="tablist"
              aria-label="Statistics timeframe"
            >
              {SPLIT_OPTIONS.map((opt) => {
                const active = split === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSplit(opt.key)}
                    className={`whitespace-nowrap px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-200 ${
                      active
                        ? 'bg-[#FF5500] text-white'
                        : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenEditor}
              className="inline-flex h-[40px] items-center gap-2 border border-white/15 px-3.5 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span className="whitespace-nowrap">Edit Stats</span>
            </button>
          </div>
        </div>

        {/* 6 Required Stat Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <AnimatedStatCard key={card.abbr} {...card} />
          ))}
        </div>

        {/* Shot Chart Panel */}
        <div className="mt-8">
          <ShotChartPanel zones={profile.shotZones} />
        </div>

        {/* Season-by-Season Tabular History */}
        <div className="mt-10 overflow-hidden border border-white/10 bg-[#101012]">
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <h3 className="font-mono text-xs tracking-[0.16em] text-[#D4D4D8] uppercase">
              Season-by-Season Breakdown (Sample Data)
            </h3>
            <span className="font-mono text-[11px] text-[#71717A] tabular-nums">
              {profile.seasonHistory.length} Seasons
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 font-mono text-[11px] tracking-[0.12em] text-[#A1A1AA] uppercase">
                  <th className="px-6 py-3.5 font-medium">Season</th>
                  <th className="px-4 py-3.5 font-medium">Team</th>
                  <th className="px-4 py-3.5 text-right font-medium">GP</th>
                  <th className="px-4 py-3.5 text-right font-medium">MPG</th>
                  <th className="px-4 py-3.5 text-right font-medium text-[#FF5500]">PPG</th>
                  <th className="px-4 py-3.5 text-right font-medium">RPG</th>
                  <th className="px-4 py-3.5 text-right font-medium">APG</th>
                  <th className="px-4 py-3.5 text-right font-medium">SPG</th>
                  <th className="px-4 py-3.5 text-right font-medium">FG%</th>
                  <th className="px-6 py-3.5 text-right font-medium">3P%</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] font-mono text-[13px] tabular-nums">
                {profile.seasonHistory.map((row, idx) => (
                  <tr
                    key={row.season}
                    className={`transition-colors hover:bg-white/[0.03] ${
                      idx === 0 ? 'bg-white/[0.015]' : ''
                    }`}
                  >
                    <td className="px-6 py-4 font-semibold text-[#F5F5F4]">
                      {row.season}
                    </td>
                    <td className="px-4 py-4 font-sans text-sm text-[#D4D4D8]">
                      {row.team}
                    </td>
                    <td className="px-4 py-4 text-right text-[#A1A1AA]">{row.gp}</td>
                    <td className="px-4 py-4 text-right text-[#A1A1AA]">{row.mpg.toFixed(1)}</td>
                    <td className="px-4 py-4 text-right font-semibold text-[#FF5500]">
                      {row.ppg.toFixed(1)}
                    </td>
                    <td className="px-4 py-4 text-right text-[#F5F5F4]">{row.rpg.toFixed(1)}</td>
                    <td className="px-4 py-4 text-right text-[#F5F5F4]">{row.apg.toFixed(1)}</td>
                    <td className="px-4 py-4 text-right text-[#F5F5F4]">{row.spg.toFixed(1)}</td>
                    <td className="px-4 py-4 text-right text-[#D4D4D8]">{row.fgPct.toFixed(1)}%</td>
                    <td className="px-6 py-4 text-right text-[#D4D4D8]">{row.threePct.toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
