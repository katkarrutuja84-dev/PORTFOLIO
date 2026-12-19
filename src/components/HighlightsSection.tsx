import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import type { HighlightItem, PlayerProfile } from '../types/player';
import { useInView } from '../hooks/useScrollReveal';
import { MediaImage } from './MediaImage';

interface HighlightsSectionProps {
  profile: PlayerProfile;
}

const GALLERY_FILTERS: { id: 'all' | HighlightItem['category']; label: string }[] = [
  { id: 'all', label: 'All Media' },
  { id: 'action', label: 'Game Action' },
  { id: 'training', label: 'Training' },
  { id: 'editorial', label: 'Editorial' },
];

export function HighlightsSection({ profile }: HighlightsSectionProps) {
  const [filter, setFilter] = useState<'all' | HighlightItem['category']>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playProgress, setPlayProgress] = useState(18);
  const { ref, isInView } = useInView(0.1);

  const items =
    filter === 'all'
      ? profile.highlights
      : profile.highlights.filter((h) => h.category === filter);

  const activeIndex = selectedId ? items.findIndex((i) => i.id === selectedId) : -1;
  const activeItem = activeIndex >= 0 ? items[activeIndex] : null;

  const closeLightbox = useCallback(() => {
    setSelectedId(null);
    setIsPlaying(false);
    setPlayProgress(18);
  }, []);

  const goPrev = useCallback(() => {
    if (items.length === 0 || activeIndex < 0) return;
    const prevIdx = (activeIndex - 1 + items.length) % items.length;
    setSelectedId(items[prevIdx].id);
    setIsPlaying(false);
    setPlayProgress(18);
  }, [activeIndex, items]);

  const goNext = useCallback(() => {
    if (items.length === 0 || activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % items.length;
    setSelectedId(items[nextIdx].id);
    setIsPlaying(false);
    setPlayProgress(18);
  }, [activeIndex, items]);

  useEffect(() => {
    if (!activeItem) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeItem, closeLightbox, goPrev, goNext]);

  // Simulated reel playback progress for interactive video highlight cards
  useEffect(() => {
    if (!isPlaying || !activeItem || activeItem.type !== 'video') return;
    const timer = window.setInterval(() => {
      setPlayProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 2;
      });
    }, 180);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeItem]);

  return (
    <section
      id="highlights"
      className="relative border-t border-white/10 bg-[#060607] py-20 lg:py-28"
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
              04. Highlights &amp; Media Gallery
            </p>
            <h2 className="mt-2 text-balance font-display text-4xl font-extrabold tracking-tight text-[#F5F5F4] uppercase sm:text-5xl lg:text-6xl">
              Moments On The Hardwood
            </h2>
          </div>

          <div className="flex flex-wrap border border-white/10 bg-[#101012] p-1">
            {GALLERY_FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`whitespace-nowrap px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-200 ${
                    active
                      ? 'bg-[#FF5500] text-white'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Editorial Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const isHeroTile = filter === 'all' && idx === 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedId(item.id);
                  setIsPlaying(false);
                  setPlayProgress(18);
                }}
                className={`group relative overflow-hidden border border-white/10 bg-[#101012] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500] ${
                  isHeroTile
                    ? 'aspect-[16/10] md:col-span-2 lg:aspect-[16/9] lg:col-span-2 lg:row-span-2'
                    : 'aspect-[4/3]'
                }`}
              >
                <MediaImage
                  src={item.image}
                  alt={item.title}
                  objectPosition={item.imagePosition || 'center center'}
                  className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
                  fallbackLabel={item.title}
                />

                {/* Contrast Scrim */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#060607]/95 via-[#060607]/30 to-transparent transition-opacity duration-300 group-hover:via-[#060607]/45"
                  aria-hidden="true"
                />

                {/* Video Play Affordance */}
                {item.type === 'video' && (
                  <div className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center border border-white/30 bg-black/50 text-white backdrop-blur-sm transition-colors duration-200 group-hover:border-[#FF5500] group-hover:bg-[#FF5500]">
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </div>
                )}

                {/* Caption Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] tracking-[0.12em] text-[#D4D4D8] uppercase">
                    <span className="text-[#FF5500]">
                      {item.type === 'video' ? `Reel ${item.duration}` : 'Photography'}
                    </span>
                    <span aria-hidden="true" className="text-white/30">
                      ·
                    </span>
                    <span>{item.date}</span>
                    {item.opponent && (
                      <>
                        <span aria-hidden="true" className="text-white/30">
                          ·
                        </span>
                        <span>{item.opponent}</span>
                      </>
                    )}
                  </div>

                  <h3
                    className={`mt-2 font-display font-bold leading-tight tracking-tight text-[#F5F5F4] uppercase ${
                      isHeroTile ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'
                    }`}
                  >
                    {item.title}
                  </h3>

                  {isHeroTile && (
                    <p className="mt-2 max-w-xl text-sm text-[#D4D4D8]">
                      {item.summary}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox & Highlight Film Viewer */}
      {activeItem && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
        >
          <div
            className="relative grid w-full max-w-6xl grid-cols-1 overflow-hidden border border-white/15 bg-[#0C0C0E] lg:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center border border-white/20 bg-black/70 text-white transition-colors hover:border-[#FF5500] hover:bg-[#FF5500]"
              aria-label="Close highlight viewer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Media Viewport */}
            <div className="relative aspect-[16/10] bg-black lg:col-span-8 lg:aspect-auto lg:min-h-[500px]">
              <MediaImage
                src={activeItem.image}
                alt={activeItem.title}
                objectPosition={activeItem.imagePosition || 'center center'}
                className={`h-full w-full transition-transform duration-1000 ${
                  isPlaying ? 'scale-105' : 'scale-100'
                }`}
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"
                aria-hidden="true"
              />

              {/* Prev / Next Navigation */}
              <div className="absolute inset-y-0 left-3 flex items-center">
                <button
                  type="button"
                  onClick={goPrev}
                  className="flex h-10 w-10 items-center justify-center border border-white/20 bg-black/55 text-white transition-colors hover:border-[#FF5500] hover:bg-[#FF5500]"
                  aria-label="Previous highlight"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              </div>
              <div className="absolute inset-y-0 right-3 flex items-center">
                <button
                  type="button"
                  onClick={goNext}
                  className="flex h-10 w-10 items-center justify-center border border-white/20 bg-black/55 text-white transition-colors hover:border-[#FF5500] hover:bg-[#FF5500]"
                  aria-label="Next highlight"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Interactive Reel Scrubber for Video Items */}
              {activeItem.type === 'video' && (
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#FF5500] text-white transition-colors hover:bg-[#FF6E24]"
                      aria-label={isPlaying ? 'Pause preview' : 'Play reel preview'}
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4 fill-current" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      )}
                    </button>

                    <div className="flex-1">
                      <div className="h-1 w-full overflow-hidden bg-white/20">
                        <div
                          className="h-full origin-left bg-[#FF5500] transition-transform duration-150"
                          style={{ transform: `scaleX(${playProgress / 100})` }}
                        />
                      </div>
                      <div className="mt-1.5 flex items-center justify-between font-mono text-[11px] text-[#D4D4D8]">
                        <span>{isPlaying ? 'Previewing Reel' : 'Paused'}</span>
                        <span>{activeItem.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Metadata & Chapters Panel */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#FF5500] uppercase">
                  {activeItem.date} · {activeItem.location}
                </p>
                <h3 className="mt-2 font-display text-3xl font-extrabold leading-tight text-[#F5F5F4] uppercase">
                  {activeItem.title}
                </h3>
                {activeItem.boxLine && (
                  <p className="mt-3 border-y border-white/10 py-2.5 font-mono text-xs text-[#F5F5F4] tabular-nums">
                    {activeItem.boxLine}
                  </p>
                )}
                <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                  {activeItem.summary}
                </p>

                {activeItem.chapters && activeItem.chapters.length > 0 && (
                  <div className="mt-6">
                    <p className="font-mono text-[11px] tracking-[0.14em] text-[#A1A1AA] uppercase">
                      Sequence Breakdown
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {activeItem.chapters.map((ch, idx) => (
                        <li
                          key={ch.time}
                          className="flex items-start gap-3 text-xs text-[#D4D4D8]"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setPlayProgress(Math.round(((idx + 1) / (activeItem.chapters!.length + 1)) * 100));
                              setIsPlaying(true);
                            }}
                            className="shrink-0 font-mono text-[#FF5500] hover:underline"
                          >
                            {ch.time}
                          </button>
                          <span>{ch.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[11px] text-[#71717A]">
                <span>
                  {activeIndex + 1} / {items.length}
                </span>
                <span>Use ← / → or ESC</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
