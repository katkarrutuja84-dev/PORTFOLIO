import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PlayerProfile } from '../types/player';

interface NavbarProps {
  profile: PlayerProfile;
  onOpenEditor: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'stats', label: 'Stats' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'career', label: 'Career' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navbar({ profile, onOpenEditor }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const scrollMarker = window.scrollY + 180;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const section = document.getElementById(NAV_LINKS[i].id);
        if (section && section.offsetTop <= scrollMarker) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#060607]/90 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#060607]/85 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-6 lg:h-[72px] lg:px-10">
          {/* Zone 1: Single-line Brand Monogram */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="flex shrink-0 items-center whitespace-nowrap font-display text-2xl font-extrabold tracking-tight text-[#F5F5F4] transition-colors hover:text-[#FF5500] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5500]"
            aria-label={`${profile.firstName} ${profile.lastName} Home`}
          >
            {profile.initials}
          </a>

          {/* Zone 2: Clean Single-Line Typography Navigation */}
          <nav
            className="hidden items-center gap-6 lg:flex xl:gap-8"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`relative shrink-0 whitespace-nowrap py-1 text-[13px] font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5500] ${
                    isActive ? 'text-[#F5F5F4]' : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#FF5500] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={onOpenEditor}
              className="hidden shrink-0 whitespace-nowrap border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold tracking-wide text-[#F5F5F4] transition-colors duration-200 hover:border-[#FF5500] hover:bg-[#FF5500] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500] lg:inline-flex"
            >
              Edit Profile
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-[#F5F5F4] transition-colors hover:border-[#FF5500] hover:text-[#FF5500] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500] lg:hidden"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-[#060607]/98 backdrop-blur-lg transition-opacity duration-300 lg:hidden ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="flex h-full flex-col justify-between px-6 pt-24 pb-10">
          <nav className="flex flex-col border-t border-white/10" aria-label="Mobile navigation">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className="flex items-center justify-between border-b border-white/10 py-4 font-display text-3xl font-bold tracking-tight text-[#F5F5F4] transition-colors hover:text-[#FF5500]"
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEditor();
              }}
              className="w-full bg-[#FF5500] py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#FF6E24]"
            >
              Edit Demo Profile
            </button>
            <p className="text-center text-xs text-[#A1A1AA]">
              {profile.firstName} {profile.lastName} · #{profile.jerseyNumber} · {profile.position}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
