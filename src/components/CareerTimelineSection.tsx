import { useState } from 'react';
import { MapPin } from 'lucide-react';
import type { PlayerProfile } from '../types/player';
import { useInView } from '../hooks/useScrollReveal';

interface CareerTimelineSectionProps {
  profile: PlayerProfile;
}

export function CareerTimelineSection({ profile }: CareerTimelineSectionProps) {
  const milestones = profile.careerTimeline;
  const [activeId, setActiveId] = useState<string>(
    milestones[milestones.length - 1]?.id ?? milestones[0]?.id ?? ''
  );
  const { ref, isInView } = useInView(0.12);

  const activeMilestone =
    milestones.find((m) => m.id === activeId) ?? milestones[milestones.length - 1];

  return (
    <section
      id="career"
      className="relative border-t border-white/10 bg-[#0A0A0C] py-20 lg:py-28"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1360px] px-6 transition-all duration-700 ease-out lg:px-10 ${
          isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#FF5500] uppercase">
              05. Career Journey
            </p>
            <h2 className="mt-2 text-balance font-display text-4xl font-extrabold tracking-tight text-[#F5F5F4] uppercase sm:text-5xl lg:text-6xl">
              From Blacktop To Banner
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#A1A1AA]">
            Select any chapter along the timeline to inspect team role, milestone context, and production.
          </p>
        </div>

        {/* Desktop Horizontal Interactive Timeline Rail */}
        <div className="hidden lg:block">
          <div className="relative mb-10">
            <div
              className="absolute inset-x-0 top-[21px] h-[1px] bg-white/15"
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-5 gap-4">
              {milestones.map((m) => {
                const isActive = m.id === activeMilestone?.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveId(m.id)}
                    className="group flex flex-col items-start text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5500]"
                  >
                    <div className="flex h-[42px] items-center">
                      <span
                        className={`block h-3 w-3 rotate-45 border transition-colors duration-200 ${
                          isActive
                            ? 'border-[#FF5500] bg-[#FF5500]'
                            : 'border-white/40 bg-[#0A0A0C] group-hover:border-[#FF5500]'
                        }`}
                      />
                    </div>
                    <span
                      className={`mt-3 font-mono text-xs font-medium tabular-nums transition-colors ${
                        isActive ? 'text-[#FF5500]' : 'text-[#A1A1AA] group-hover:text-[#F5F5F4]'
                      }`}
                    >
                      {m.period}
                    </span>
                    <span className="mt-1 font-display text-xl font-bold tracking-tight text-[#F5F5F4] uppercase">
                      {m.level}
                    </span>
                    <span className="mt-0.5 text-xs text-[#A1A1AA]">
                      {m.team}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {activeMilestone && (
            <div className="grid grid-cols-12 gap-10 border border-white/10 bg-[#101012] p-10">
              <div className="col-span-7">
                <p className="font-mono text-xs tracking-[0.16em] text-[#FF5500] uppercase">
                  {activeMilestone.period} · {activeMilestone.level}
                </p>
                <h3 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#F5F5F4] uppercase">
                  {activeMilestone.headline}
                </h3>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#D4D4D8]">
                  {activeMilestone.description}
                </p>
              </div>

              <div className="col-span-5 flex flex-col justify-between border-l border-white/10 pl-10">
                <div className="space-y-4">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.14em] text-[#A1A1AA] uppercase">
                      Club / Program
                    </p>
                    <p className="mt-1 text-lg font-semibold text-[#F5F5F4]">
                      {activeMilestone.team}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#A1A1AA]">
                    <span>{activeMilestone.role}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#FF5500]" />
                      {activeMilestone.location}
                    </span>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-5">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#A1A1AA] uppercase">
                    Key Output
                  </p>
                  <p className="mt-1.5 font-mono text-sm font-medium text-[#FF5500] tabular-nums">
                    {activeMilestone.statLine}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Tablet & Mobile Vertical Editorial Timeline */}
        <div className="relative space-y-6 border-l border-white/15 pl-7 lg:hidden">
          {milestones.map((m) => (
            <article key={m.id} className="relative border border-white/10 bg-[#101012] p-6">
              <span
                className="absolute top-7 -left-[34px] block h-2.5 w-2.5 rotate-45 border border-[#FF5500] bg-[#0A0A0C]"
                aria-hidden="true"
              />
              <p className="font-mono text-xs text-[#FF5500] tabular-nums">
                {m.period} · {m.level}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F5F5F4] uppercase">
                {m.headline}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#D4D4D8]">
                {m.team} · {m.location}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                {m.description}
              </p>
              <p className="mt-4 border-t border-white/10 pt-3 font-mono text-xs text-[#F5F5F4] tabular-nums">
                {m.statLine}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
