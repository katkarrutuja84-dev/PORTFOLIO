import type { PlayerProfile } from '../types/player';
import { useInView } from '../hooks/useScrollReveal';
import { MediaImage } from './MediaImage';

interface AboutSectionProps {
  profile: PlayerProfile;
}

export function AboutSection({ profile }: AboutSectionProps) {
  const { ref, isInView } = useInView(0.12);

  const measurements = [
    { label: 'Height', value: profile.height },
    { label: 'Weight', value: profile.weight },
    { label: 'Wingspan', value: profile.wingspan },
    { label: 'Age', value: profile.age },
    { label: 'Dominant Hand', value: profile.shoots },
    { label: 'Hometown', value: profile.hometown },
  ];

  return (
    <section
      id="about"
      className="relative border-t border-white/10 bg-[#0A0A0C] py-20 lg:py-28"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1360px] px-6 transition-all duration-700 ease-out lg:px-10 ${
          isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        {/* Editorial Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#FF5500] uppercase">
              01. About the Player
            </p>
            <h2 className="mt-2 text-balance font-display text-4xl font-extrabold tracking-tight text-[#F5F5F4] uppercase sm:text-5xl lg:text-6xl">
              Identity &amp; Craft
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A1A1AA]">
            {profile.league} · {profile.team} · #{profile.jerseyNumber}
          </p>
        </div>

        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Supporting Editorial Portrait */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[460px] overflow-hidden border border-white/10 bg-[#101012]">
              <MediaImage
                src={profile.aboutImage}
                alt={`${profile.firstName} ${profile.lastName} editorial portrait`}
                className="h-full w-full transition-transform duration-700 hover:scale-[1.03]"
                objectPosition="center 15%"
                fallbackLabel={`${profile.firstName} ${profile.lastName} Portrait`}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#060607]/85 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#FF5500] uppercase">
                  Player Profile
                </p>
                <p className="mt-1 font-display text-3xl font-bold text-[#F5F5F4] uppercase">
                  {profile.firstName} {profile.lastName}
                </p>
                <p className="mt-1 text-xs text-[#D4D4D8]">
                  {profile.position} · {profile.hometown}
                </p>
              </div>
            </div>
          </div>

          {/* Bio, Playing Style, Philosophy & Strengths */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="space-y-5 text-[15px] leading-[1.75] text-[#D4D4D8] sm:text-base">
                {profile.biography.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Playing Style Note */}
              <div className="mt-8 border-t border-white/10 pt-7">
                <h3 className="font-mono text-xs tracking-[0.16em] text-[#FF5500] uppercase">
                  Playing Style
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#F5F5F4]">
                  {profile.playingStyle}
                </p>
              </div>

              {/* Personal Philosophy — clean hairline framing, no thick left bar */}
              <figure className="mt-8 border border-white/10 bg-[#101012] p-6 sm:p-8">
                <figcaption className="font-mono text-[11px] tracking-[0.18em] text-[#A1A1AA] uppercase">
                  Personal Philosophy
                </figcaption>
                <blockquote className="mt-3 text-balance font-display text-2xl font-bold leading-snug text-[#F5F5F4] sm:text-3xl">
                  “{profile.philosophy}”
                </blockquote>
              </figure>
            </div>

            {/* Strengths Grid */}
            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-white/10 pt-8 sm:grid-cols-2">
              {profile.strengths.map((item) => (
                <div key={item.index} className="space-y-1.5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-[#FF5500] tabular-nums">
                      {item.index}.
                    </span>
                    <h4 className="text-sm font-semibold text-[#F5F5F4]">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#A1A1AA]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Physical & Combine Profile Row */}
        <div className="mt-14 border-t border-b border-white/10 py-6">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {measurements.map((m) => (
              <div key={m.label}>
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#A1A1AA] uppercase">
                  {m.label}
                </p>
                <p className="mt-1.5 text-lg font-semibold text-[#F5F5F4] tabular-nums">
                  {m.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
