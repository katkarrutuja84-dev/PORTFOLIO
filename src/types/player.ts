export interface StatSet {
  ppg: number;
  rpg: number;
  apg: number;
  spg: number;
  fgPct: number;
  threePct: number;
  ftPct: number;
  gamesPlayed: number;
  minutesPerGame: number;
}

export type StatSplitKey = 'current' | 'career' | 'playoffs';

export interface SeasonHistoryRow {
  season: string;
  team: string;
  league: string;
  gp: number;
  mpg: number;
  ppg: number;
  rpg: number;
  apg: number;
  spg: number;
  fgPct: number;
  threePct: number;
}

export interface ShotZone {
  id: string;
  label: string;
  pct: number;
  attempts: number;
  makes: number;
  cx: number;
  cy: number;
}

export interface Achievement {
  id: string;
  year: string;
  title: string;
  organization: string;
  category: 'championships' | 'awards' | 'milestones';
  description: string;
  icon: 'trophy' | 'award' | 'star' | 'target' | 'flame' | 'medal';
}

export interface HighlightItem {
  id: string;
  title: string;
  category: 'action' | 'training' | 'editorial';
  type: 'video' | 'photo';
  date: string;
  location: string;
  opponent?: string;
  duration?: string;
  image: string;
  imagePosition?: string;
  summary: string;
  boxLine?: string;
  chapters?: { time: string; label: string }[];
  featured?: boolean;
}

export interface CareerMilestone {
  id: string;
  period: string;
  team: string;
  role: string;
  level: string;
  location: string;
  headline: string;
  description: string;
  statLine: string;
}

export interface StrengthItem {
  index: string;
  title: string;
  detail: string;
}

export interface PlayerProfile {
  firstName: string;
  lastName: string;
  initials: string;
  jerseyNumber: string;
  position: string;
  team: string;
  league: string;
  tagline: string;
  heroSummary: string;
  hometown: string;
  height: string;
  weight: string;
  wingspan: string;
  age: string;
  shoots: string;
  contractStatus: string;
  biography: string[];
  playingStyle: string;
  philosophy: string;
  statementHeadline: string;
  statementSubtext: string;
  heroImage: string;
  aboutImage: string;
  statementImage: string;
  strengths: StrengthItem[];
  stats: Record<StatSplitKey, StatSet>;
  seasonHistory: SeasonHistoryRow[];
  shotZones: ShotZone[];
  achievements: Achievement[];
  highlights: HighlightItem[];
  careerTimeline: CareerMilestone[];
  contact: {
    agencyName: string;
    agentName: string;
    email: string;
    mediaEmail: string;
    phone: string;
    city: string;
    availability: string;
    socials: {
      instagram: string;
      x: string;
      youtube: string;
      linkedin: string;
    };
  };
}
