import { useState } from 'react';
import { Award, Flame, Medal, Star, Target, Trophy } from 'lucide-react';
import type { Achievement, PlayerProfile } from '../types/player';
import { useInView } from '../hooks/useScrollReveal';

interface AchievementsSectionProps {
  profile: PlayerProfile;
}

const FILTERS: { id: 'all' | Achievement['category']; label: string }[] = [
  { id: 'all', label: 'All Honors' },
  { id: 'championships', label: 'Championships' },
  { id: 'awards', label: 'MVP & Awards' },
  { id: 'milestones', label: 'Milestones' },
];

function AchievementIcon({ icon }: { icon: Achievement['icon'] }) {
  const cls = 'h-5 w-5 text-[#FF5500] stroke-[1.6]';
  switch (icon) {
    case 'trophy':
      return <Trophy className={cls} />;
    case 'award':
      return <Award className={cls} />;
    case 'star':
      return <Star className={cls} />;
    case 'target':
      return <Target className={cls} />;
    case 'flame':
      return <Flame className={cls} />;
    case 'medal':
    default:
      return <Medal className={cls} />;
  }
}

export function AchievementsSection({ profile }: AchievementsSectionProps) {
  const [filter, setFilter] = useState<'all' | Achievement['category']>('all');
  const { ref, isInView } = useInView(0.12);

  const visibleItems =
    filter === 'all'
      ? profile.achievements
      : profile.achievements.filter((a) => a.category === filter);

  return (
    <section
      id="achievements"
      className="relative border-t border-white/10 bg-[#0A0A0C] py-20 lg:py-28"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1360px] px-6 transition-all duration-700 ease-out lg:px-10 ${
          isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#FF5500] uppercase">
              03. Achievements &amp; Awards
            </p>
            <h2 className="mt-2 text-balance font-display text-4xl font-extrabold tracking-tight text-[#F5F5F4] uppercase sm:text-5xl lg:text-6xl">
              Championship Pedigree
            </h2>
          </div>

          {/* Interactive Category Filter Controls */}
          <div className="flex flex-wrap border border-white/10 bg-[#101012] p-1">
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`whitespace-nowrap px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-200 ${
                    active
                      ? 'bg-[#FF5500] text-white'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((ach) => (
            <article
              key={ach.id}
              className="group flex flex-col justify-between border border-white/10 bg-[#101012] p-7 transition-colors duration-200 hover:border-[#FF5500]/60"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center border border-white/10 bg-[#060607] transition-colors group-hover:border-[#FF5500]/50">
                    <AchievementIcon icon={ach.icon} />
                  </div>
                  <span className="font-mono text-sm font-medium text-[#FF5500] tabular-nums">
                    {ach.year}
                  </span>
                </div>

                <p className="mt-6 font-mono text-[11px] tracking-[0.14em] text-[#A1A1AA] uppercase">
                  {ach.organization}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#F5F5F4] uppercase sm:text-[26px]">
                  {ach.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {ach.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {visibleItems.length === 0 && (
          <div className="border border-white/10 bg-[#101012] py-16 text-center text-sm text-[#A1A1AA]">
            No honors found in this category.
          </div>
        )}
      </div>
    </section>
  );
}
