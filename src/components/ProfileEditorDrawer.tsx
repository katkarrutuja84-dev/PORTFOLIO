import { useEffect, useState } from 'react';
import { RotateCcw, Save, X } from 'lucide-react';
import type { PlayerProfile } from '../types/player';

interface ProfileEditorDrawerProps {
  isOpen: boolean;
  profile: PlayerProfile;
  onClose: () => void;
  onSave: (next: PlayerProfile) => void;
  onReset: () => void;
}

type EditorTab = 'identity' | 'stats' | 'contact';

export function ProfileEditorDrawer({
  isOpen,
  profile,
  onClose,
  onSave,
  onReset,
}: ProfileEditorDrawerProps) {
  const [draft, setDraft] = useState<PlayerProfile>(profile);
  const [tab, setTab] = useState<EditorTab>('identity');

  useEffect(() => {
    if (isOpen) {
      setDraft(profile);
    }
  }, [isOpen, profile]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateCurrentStat = (
    key: keyof PlayerProfile['stats']['current'],
    rawValue: string
  ) => {
    const parsed = parseFloat(rawValue);
    setDraft((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        current: {
          ...prev.stats.current,
          [key]: Number.isFinite(parsed) ? parsed : 0,
        },
      },
    }));
  };

  const handleSave = () => {
    const computedInitials =
      (draft.firstName.trim()[0] ?? '') + (draft.lastName.trim()[0] ?? '');
    onSave({
      ...draft,
      initials: draft.initials.trim() || computedInitials.toUpperCase() || 'PL',
    });
    onClose();
  };

  const inputCls =
    'w-full border border-white/15 bg-[#060607] px-3.5 py-2.5 text-sm text-[#F5F5F4] focus:border-[#FF5500] focus:outline-none';
  const labelCls =
    'mb-1.5 block font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA] uppercase';

  return (
    <div
      className="fixed inset-0 z-[95] flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Edit Athlete Profile"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col border-l border-white/15 bg-[#0C0C0E]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#FF5500] uppercase">
              Editable Demo Mode
            </p>
            <h2 className="mt-0.5 font-display text-2xl font-bold text-[#F5F5F4] uppercase">
              Customize Portfolio
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center border border-white/15 text-[#D4D4D8] transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
            aria-label="Close editor"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-3 border-b border-white/10 bg-[#101012]">
          {(
            [
              { id: 'identity', label: 'Identity' },
              { id: 'stats', label: 'Season Stats' },
              { id: 'contact', label: 'Contact' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`border-b-2 py-3 text-xs font-semibold tracking-wide transition-colors ${
                tab === item.id
                  ? 'border-[#FF5500] text-[#F5F5F4]'
                  : 'border-transparent text-[#A1A1AA] hover:text-[#F5F5F4]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Scrollable Fields */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <p className="mb-5 text-xs leading-relaxed text-[#A1A1AA]">
            All demo figures are editable placeholders. Changes save locally in your browser and update the page instantly.
          </p>

          {tab === 'identity' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>First Name</label>
                  <input
                    className={inputCls}
                    value={draft.firstName}
                    onChange={(e) => setDraft({ ...draft, firstName: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelCls}>Last Name</label>
                  <input
                    className={inputCls}
                    value={draft.lastName}
                    onChange={(e) => setDraft({ ...draft, lastName: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}>Monogram</label>
                  <input
                    className={inputCls}
                    maxLength={3}
                    value={draft.initials}
                    onChange={(e) => setDraft({ ...draft, initials: e.target.value.toUpperCase() })}
                  />
                </div>
                <div>
                  <label className={labelCls}>Jersey #</label>
                  <input
                    className={inputCls}
                    maxLength={3}
                    value={draft.jerseyNumber}
                    onChange={(e) => setDraft({ ...draft, jerseyNumber: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelCls}>Height</label>
                  <input
                    className={inputCls}
                    value={draft.height}
                    onChange={(e) => setDraft({ ...draft, height: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Position</label>
                  <input
                    className={inputCls}
                    value={draft.position}
                    onChange={(e) => setDraft({ ...draft, position: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelCls}>Current Team</label>
                  <input
                    className={inputCls}
                    value={draft.team}
                    onChange={(e) => setDraft({ ...draft, team: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Hero Tagline</label>
                <input
                  className={inputCls}
                  value={draft.tagline}
                  onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
                />
              </div>

              <div>
                <label className={labelCls}>Personal Statement</label>
                <textarea
                  rows={2}
                  className={`${inputCls} resize-none`}
                  value={draft.statementHeadline}
                  onChange={(e) =>
                    setDraft({ ...draft, statementHeadline: e.target.value })
                  }
                />
              </div>

              <div>
                <label className={labelCls}>Playing Style Summary</label>
                <textarea
                  rows={3}
                  className={`${inputCls} resize-none`}
                  value={draft.playingStyle}
                  onChange={(e) => setDraft({ ...draft, playingStyle: e.target.value })}
                />
              </div>
            </div>
          )}

          {tab === 'stats' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Points / Game (PPG)</label>
                  <input
                    type="number"
                    step="0.1"
                    className={inputCls}
                    value={draft.stats.current.ppg}
                    onChange={(e) => updateCurrentStat('ppg', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Rebounds / Game (RPG)</label>
                  <input
                    type="number"
                    step="0.1"
                    className={inputCls}
                    value={draft.stats.current.rpg}
                    onChange={(e) => updateCurrentStat('rpg', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Assists / Game (APG)</label>
                  <input
                    type="number"
                    step="0.1"
                    className={inputCls}
                    value={draft.stats.current.apg}
                    onChange={(e) => updateCurrentStat('apg', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Steals / Game (SPG)</label>
                  <input
                    type="number"
                    step="0.1"
                    className={inputCls}
                    value={draft.stats.current.spg}
                    onChange={(e) => updateCurrentStat('spg', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Field Goal % (FG%)</label>
                  <input
                    type="number"
                    step="0.1"
                    className={inputCls}
                    value={draft.stats.current.fgPct}
                    onChange={(e) => updateCurrentStat('fgPct', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Three-Point % (3P%)</label>
                  <input
                    type="number"
                    step="0.1"
                    className={inputCls}
                    value={draft.stats.current.threePct}
                    onChange={(e) => updateCurrentStat('threePct', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Free Throw % (FT%)</label>
                  <input
                    type="number"
                    step="0.1"
                    className={inputCls}
                    value={draft.stats.current.ftPct}
                    onChange={(e) => updateCurrentStat('ftPct', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Games Played (GP)</label>
                  <input
                    type="number"
                    step="1"
                    className={inputCls}
                    value={draft.stats.current.gamesPlayed}
                    onChange={(e) => updateCurrentStat('gamesPlayed', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {tab === 'contact' && (
            <div className="space-y-4">
              <div>
                <label className={labelCls}>Agency Name</label>
                <input
                  className={inputCls}
                  value={draft.contact.agencyName}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, agencyName: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Lead Agent</label>
                <input
                  className={inputCls}
                  value={draft.contact.agentName}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, agentName: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Management Email</label>
                <input
                  type="email"
                  className={inputCls}
                  value={draft.contact.email}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, email: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Media Email</label>
                <input
                  type="email"
                  className={inputCls}
                  value={draft.contact.mediaEmail}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, mediaEmail: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Phone</label>
                <input
                  className={inputCls}
                  value={draft.contact.phone}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, phone: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>City / Base</label>
                <input
                  className={inputCls}
                  value={draft.contact.city}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, city: e.target.value },
                    })
                  }
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#101012] px-6 py-4">
          <button
            type="button"
            onClick={() => {
              onReset();
              onClose();
            }}
            className="inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-white/30 hover:text-[#F5F5F4]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 bg-[#FF5500] px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#FF6E24]"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Changes</span>
          </button>
        </div>
      </div>
    </div>
  );
}
