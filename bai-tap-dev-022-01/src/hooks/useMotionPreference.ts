import { useEffect, useState } from 'react';

export type MotionMode = 'system' | 'full' | 'reduced';

export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function getInitialOsPreference(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export interface MotionPreferenceState {
  mode: MotionMode;
  setMode: (mode: MotionMode) => void;
  osPrefersReduced: boolean;
  shouldReduceMotion: boolean;
  motionConfigValue: 'user' | 'always' | 'never';
}

export function useMotionPreference(): MotionPreferenceState {
  const [osPrefersReduced, setOsPrefersReduced] = useState<boolean>(getInitialOsPreference);
  const [mode, setMode] = useState<MotionMode>('system');

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    setOsPrefersReduced(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setOsPrefersReduced(event.matches);
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
      return () => {
        mediaQuery.removeEventListener('change', handleChange);
      };
    }

    // Legacy Safari fallback
    mediaQuery.addListener(handleChange);
    return () => {
      mediaQuery.removeListener(handleChange);
    };
  }, []);

  const shouldReduceMotion = mode === 'reduced' || (mode === 'system' && osPrefersReduced);

  const motionConfigValue: 'user' | 'always' | 'never' =
    mode === 'system' ? 'user' : mode === 'reduced' ? 'always' : 'never';

  useEffect(() => {
    document.documentElement.dataset.reducedMotion = String(shouldReduceMotion);
  }, [shouldReduceMotion]);

  return {
    mode,
    setMode,
    osPrefersReduced,
    shouldReduceMotion,
    motionConfigValue,
  };
}
