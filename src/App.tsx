import { useCallback, useState } from 'react';
import { usePlayerProfile } from './hooks/usePlayerProfile';
import { IntroLoader } from './components/IntroLoader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { StatsSection } from './components/StatsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { HighlightsSection } from './components/HighlightsSection';
import { CareerTimelineSection } from './components/CareerTimelineSection';
import { StatementSection } from './components/StatementSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProfileEditorDrawer } from './components/ProfileEditorDrawer';

function MarqueeDivider({ text }: { text: string }) {
  const repeated = Array.from({ length: 8 }, () => text);
  return (
    <div
      className="overflow-hidden border-y border-white/10 bg-[#0C0C0E] py-3.5"
      aria-hidden="true"
    >
      <div className="animate-marquee flex items-center gap-10">
        {repeated.map((item, idx) => (
          <span
            key={idx}
            className="flex shrink-0 items-center gap-10 font-mono text-xs tracking-[0.22em] text-[#A1A1AA] uppercase"
          >
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rotate-45 bg-[#FF5500]" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const { profile, isCustomized, updateProfile, resetProfile } = usePlayerProfile();
  const [showIntro, setShowIntro] = useState(true);
  const [editorOpen, setEditorOpen] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const fullName = `${profile.firstName} ${profile.lastName}`;

  return (
    <div className="min-h-screen bg-[#060607] text-[#F5F5F4]">
      {showIntro && (
        <IntroLoader
          initials={profile.initials}
          jerseyNumber={profile.jerseyNumber}
          fullName={fullName}
          onComplete={handleIntroComplete}
        />
      )}

      <Navbar profile={profile} onOpenEditor={() => setEditorOpen(true)} />

      <main>
        <HeroSection
          profile={profile}
          onExploreJourney={() => scrollToSection('about')}
          onWatchHighlights={() => scrollToSection('highlights')}
        />

        <MarqueeDivider
          text={`${profile.firstName} ${profile.lastName} · #${profile.jerseyNumber} · ${profile.position} · ${profile.team}`}
        />

        <AboutSection profile={profile} />
        <StatsSection profile={profile} onOpenEditor={() => setEditorOpen(true)} />
        <AchievementsSection profile={profile} />
        <HighlightsSection profile={profile} />
        <CareerTimelineSection profile={profile} />
        <StatementSection profile={profile} />
        <ContactSection profile={profile} />
      </main>

      <Footer
        profile={profile}
        isCustomized={isCustomized}
        onOpenEditor={() => setEditorOpen(true)}
      />

      <ProfileEditorDrawer
        isOpen={editorOpen}
        profile={profile}
        onClose={() => setEditorOpen(false)}
        onSave={updateProfile}
        onReset={resetProfile}
      />
    </div>
  );
}
