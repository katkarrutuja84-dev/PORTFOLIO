import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_PLAYER_PROFILE } from '../data/defaultPlayer';
import type { PlayerProfile } from '../types/player';

const STORAGE_KEY = 'athlete_portfolio_profile_v1';

function mergeWithDefaults(stored: Partial<PlayerProfile>): PlayerProfile {
  return {
    ...DEFAULT_PLAYER_PROFILE,
    ...stored,
    stats: {
      current: {
        ...DEFAULT_PLAYER_PROFILE.stats.current,
        ...(stored.stats?.current ?? {}),
      },
      career: {
        ...DEFAULT_PLAYER_PROFILE.stats.career,
        ...(stored.stats?.career ?? {}),
      },
      playoffs: {
        ...DEFAULT_PLAYER_PROFILE.stats.playoffs,
        ...(stored.stats?.playoffs ?? {}),
      },
    },
    contact: {
      ...DEFAULT_PLAYER_PROFILE.contact,
      ...(stored.contact ?? {}),
      socials: {
        ...DEFAULT_PLAYER_PROFILE.contact.socials,
        ...(stored.contact?.socials ?? {}),
      },
    },
    // Always preserve verified generated image assets if custom URL is empty
    heroImage: stored.heroImage || DEFAULT_PLAYER_PROFILE.heroImage,
    aboutImage: stored.aboutImage || DEFAULT_PLAYER_PROFILE.aboutImage,
    statementImage: stored.statementImage || DEFAULT_PLAYER_PROFILE.statementImage,
  };
}

export function usePlayerProfile() {
  const [profile, setProfile] = useState<PlayerProfile>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_PLAYER_PROFILE;
      const parsed = JSON.parse(raw) as Partial<PlayerProfile>;
      return mergeWithDefaults(parsed);
    } catch {
      return DEFAULT_PLAYER_PROFILE;
    }
  });

  const [isCustomized, setIsCustomized] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem(STORAGE_KEY));
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const fullName = `${profile.firstName} ${profile.lastName}`.trim();
    document.title = `${fullName} | Pro Basketball Portfolio`;
  }, [profile.firstName, profile.lastName]);

  const updateProfile = useCallback((next: PlayerProfile) => {
    setProfile(next);
    setIsCustomized(true);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors in restricted storage environments
    }
  }, []);

  const resetProfile = useCallback(() => {
    setProfile(DEFAULT_PLAYER_PROFILE);
    setIsCustomized(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  return { profile, isCustomized, updateProfile, resetProfile };
}
