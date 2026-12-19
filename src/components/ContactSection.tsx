import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Download, Mail, MapPin, Phone } from 'lucide-react';
import type { PlayerProfile } from '../types/player';
import { useInView } from '../hooks/useScrollReveal';

interface ContactSectionProps {
  profile: PlayerProfile;
}

const INQUIRY_TYPES = [
  'Basketball Club / Scouting',
  'Sports Agency Representation',
  'Sponsorship & Endorsement',
  'Brand Collaboration',
  'Media & Press Inquiry',
] as const;

export function ContactSection({ profile }: ContactSectionProps) {
  const { ref, isInView } = useInView(0.12);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    inquiryType: string;
    time: string;
  } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and message before sending.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    const record = {
      name: name.trim(),
      inquiryType,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('athlete_inquiries_demo') || '[]');
      existing.unshift({ ...record, email: email.trim(), organization: organization.trim(), message: message.trim() });
      localStorage.setItem('athlete_inquiries_demo', JSON.stringify(existing.slice(0, 10)));
    } catch {
      // Ignore storage errors
    }

    setSubmittedRecord(record);
    setName('');
    setEmail('');
    setOrganization('');
    setMessage('');
  };

  const handleDownloadBioSheet = () => {
    const s = profile.stats.current;
    const text = [
      `${profile.firstName.toUpperCase()} ${profile.lastName.toUpperCase()} — #${profile.jerseyNumber}`,
      `${profile.position} | ${profile.team} (${profile.league})`,
      `Tagline: ${profile.tagline}`,
      '',
      'PROFILE',
      `Height: ${profile.height} | Weight: ${profile.weight} | Wingspan: ${profile.wingspan} | Age: ${profile.age} | Hometown: ${profile.hometown}`,
      '',
      'BIOGRAPHY',
      ...profile.biography,
      '',
      'CURRENT SEASON STATS (SAMPLE DEMO DATA)',
      `PPG: ${s.ppg.toFixed(1)} | RPG: ${s.rpg.toFixed(1)} | APG: ${s.apg.toFixed(1)} | SPG: ${s.spg.toFixed(1)} | FG%: ${s.fgPct.toFixed(1)}% | 3P%: ${s.threePct.toFixed(1)}%`,
      '',
      'KEY ACHIEVEMENTS',
      ...profile.achievements.map((a) => `- ${a.year}: ${a.title} (${a.organization})`),
      '',
      'REPRESENTATION',
      `${profile.contact.agencyName} — ${profile.contact.agentName}`,
      `Email: ${profile.contact.email}`,
      `Media: ${profile.contact.mediaEmail}`,
      `Phone: ${profile.contact.phone}`,
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profile.firstName}_${profile.lastName}_Bio_Sheet.txt`.replace(/\s+/g, '_');
    a.click();
    URL.revokeObjectURL(url);
  };

  const socialLinks = [
    { label: 'Instagram', href: profile.contact.socials.instagram },
    { label: 'X / Twitter', href: profile.contact.socials.x },
    { label: 'YouTube', href: profile.contact.socials.youtube },
    { label: 'LinkedIn', href: profile.contact.socials.linkedin },
  ];

  return (
    <section
      id="contact"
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
              06. Contact &amp; Opportunities
            </p>
            <h2 className="mt-2 text-balance font-display text-4xl font-extrabold tracking-tight text-[#F5F5F4] uppercase sm:text-5xl lg:text-6xl">
              Partnerships &amp; Representation
            </h2>
          </div>

          <button
            type="button"
            onClick={handleDownloadBioSheet}
            className="inline-flex h-[44px] shrink-0 items-center gap-2 border border-white/20 px-5 text-xs font-semibold tracking-wide text-[#F5F5F4] transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="whitespace-nowrap">Download Bio Sheet</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Representation Info */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-[15px] leading-relaxed text-[#D4D4D8]">
                {profile.contact.availability}. Reach out directly to management regarding club contracts, endorsements, youth camps, speaking appearances, or press features.
              </p>

              <div className="mt-8 space-y-6 border-t border-white/10 pt-8">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.16em] text-[#A1A1AA] uppercase">
                    Agency Representation
                  </p>
                  <p className="mt-1.5 text-lg font-semibold text-[#F5F5F4]">
                    {profile.contact.agencyName}
                  </p>
                  <p className="text-sm text-[#A1A1AA]">
                    Lead Agent: {profile.contact.agentName}
                  </p>
                </div>

                <div className="space-y-3 text-sm text-[#D4D4D8]">
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="flex items-center gap-3 transition-colors hover:text-[#FF5500]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#FF5500]" />
                    <span>{profile.contact.email}</span>
                  </a>
                  <a
                    href={`mailto:${profile.contact.mediaEmail}`}
                    className="flex items-center gap-3 transition-colors hover:text-[#FF5500]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#A1A1AA]" />
                    <span>Press: {profile.contact.mediaEmail}</span>
                  </a>
                  <p className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#FF5500]" />
                    <span className="tabular-nums">{profile.contact.phone}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-[#FF5500]" />
                    <span>{profile.contact.city}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media Row */}
            <div className="mt-10 border-t border-white/10 pt-7">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#A1A1AA] uppercase">
                Official Channels
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between border border-white/10 bg-[#101012] px-4 py-3 text-sm font-medium text-[#F5F5F4] transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5500]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="border border-white/10 bg-[#101012] p-6 sm:p-9"
              noValidate
            >
              <h3 className="font-display text-3xl font-bold tracking-tight text-[#F5F5F4] uppercase">
                Send an Inquiry
              </h3>
              <p className="mt-1.5 text-sm text-[#A1A1AA]">
                For clubs, agencies, sponsors, brand collaborations, and media requests.
              </p>

              {submittedRecord && (
                <div
                  className="mt-6 flex items-start gap-3 border border-[#FF5500]/50 bg-[#FF5500]/10 p-4 text-sm text-[#F5F5F4]"
                  role="status"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5500]" />
                  <div>
                    <p className="font-semibold">
                      Inquiry received locally (Demo Preview)
                    </p>
                    <p className="mt-0.5 text-xs text-[#D4D4D8]">
                      Thank you, {submittedRecord.name}. Your {submittedRecord.inquiryType} message was logged at {submittedRecord.time}. Connect a mail backend to deliver live emails.
                    </p>
                  </div>
                </div>
              )}

              {error && (
                <p
                  className="mt-5 border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200"
                  role="alert"
                >
                  {error}
                </p>
              )}

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq-name"
                    className="mb-2 block font-mono text-[11px] tracking-[0.14em] text-[#A1A1AA] uppercase"
                  >
                    Full Name *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full border border-white/15 bg-[#060607] px-4 py-3 text-sm text-[#F5F5F4] placeholder-[#52525B] transition-colors focus:border-[#FF5500] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-email"
                    className="mb-2 block font-mono text-[11px] tracking-[0.14em] text-[#A1A1AA] uppercase"
                  >
                    Email Address *
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@organization.com"
                    className="w-full border border-white/15 bg-[#060607] px-4 py-3 text-sm text-[#F5F5F4] placeholder-[#52525B] transition-colors focus:border-[#FF5500] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-org"
                    className="mb-2 block font-mono text-[11px] tracking-[0.14em] text-[#A1A1AA] uppercase"
                  >
                    Club / Brand / Outlet
                  </label>
                  <input
                    id="inq-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Organization name"
                    className="w-full border border-white/15 bg-[#060607] px-4 py-3 text-sm text-[#F5F5F4] placeholder-[#52525B] transition-colors focus:border-[#FF5500] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-type"
                    className="mb-2 block font-mono text-[11px] tracking-[0.14em] text-[#A1A1AA] uppercase"
                  >
                    Inquiry Category
                  </label>
                  <select
                    id="inq-type"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full border border-white/15 bg-[#060607] px-4 py-3 text-sm text-[#F5F5F4] transition-colors focus:border-[#FF5500] focus:outline-none"
                  >
                    {INQUIRY_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-[#060607]">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="inq-message"
                  className="mb-2 block font-mono text-[11px] tracking-[0.14em] text-[#A1A1AA] uppercase"
                >
                  Message *
                </label>
                <textarea
                  id="inq-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share timeline, partnership scope, or opportunity details..."
                  className="w-full resize-none border border-white/15 bg-[#060607] px-4 py-3 text-sm text-[#F5F5F4] placeholder-[#52525B] transition-colors focus:border-[#FF5500] focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <p className="text-xs text-[#71717A]">
                  Demo mode stores submissions locally in your browser.
                </p>
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] shrink-0 items-center justify-center bg-[#FF5500] px-8 py-3 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#FF6E24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
                >
                  Submit Inquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
