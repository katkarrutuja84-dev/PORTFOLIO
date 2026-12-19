import type { PlayerProfile } from '../types/player';

interface FooterProps {
  profile: PlayerProfile;
  isCustomized: boolean;
  onOpenEditor: () => void;
}

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'stats', label: 'Stats' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'career', label: 'Career' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ profile, isCustomized, onOpenEditor }: FooterProps) {
  const scrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#060607] py-12">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-center">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-3xl font-extrabold tracking-tight text-[#F5F5F4]">
              {profile.initials}
            </span>
            <span className="text-sm text-[#A1A1AA]">
              {profile.firstName} {profile.lastName} · #{profile.jerseyNumber} · {profile.position}
            </span>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[#A1A1AA]" aria-label="Footer navigation">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.id);
                }}
                className="transition-colors hover:text-[#F5F5F4]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 text-xs text-[#71717A] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profile.firstName} {profile.lastName}. Portfolio concept with editable placeholder statistics and achievements.
          </p>

          <button
            type="button"
            onClick={onOpenEditor}
            className="self-start font-medium text-[#D4D4D8] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#FF5500] hover:decoration-[#FF5500] sm:self-auto"
          >
            {isCustomized ? 'Edit Saved Profile' : 'Customize Demo Profile'}
          </button>
        </div>
      </div>
    </footer>
  );
}
