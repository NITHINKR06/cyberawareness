export interface HygieneFixItem {
  id: string;
  title: string;
  how: string;
  gain: number;
  area: 'Two-factor' | 'Passwords' | 'Breaches' | 'Devices';
}

export const HYGIENE_FIX_ITEMS: HygieneFixItem[] = [
  {
    id: '2fa',
    title: 'Turn on 2FA in your banking app',
    how: 'Settings › Security › Two-step verification.',
    gain: 25,
    area: 'Two-factor',
  },
  {
    id: 'pwd',
    title: 'Stop reusing your email password',
    how: 'A password manager makes a unique one for you.',
    gain: 25,
    area: 'Passwords',
  },
  {
    id: 'breach',
    title: 'Check your email for breaches',
    how: 'Change any password that shows up.',
    gain: 20,
    area: 'Breaches',
  },
  {
    id: 'lock',
    title: 'Set a screen lock on your phone',
    how: 'Settings › Lock screen › PIN or biometric.',
    gain: 15,
    area: 'Devices',
  },
  {
    id: 'updates',
    title: 'Turn on automatic updates',
    how: 'Keep OS and banking apps up to date.',
    gain: 15,
    area: 'Devices',
  },
];

function storageKey(userId?: string): string {
  return `walrus_hygiene_${userId || 'guest'}`;
}

export function loadHygieneDoneMap(userId?: string): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(storageKey(userId));
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return Object.fromEntries(HYGIENE_FIX_ITEMS.map((item) => [item.id, Boolean(parsed[item.id])]));
      }
    }
  } catch {
    // Ignore malformed local storage
  }
  return Object.fromEntries(HYGIENE_FIX_ITEMS.map((item) => [item.id, false]));
}

export function saveHygieneDoneMap(doneMap: Record<string, boolean>, userId?: string): void {
  try {
    localStorage.setItem(storageKey(userId), JSON.stringify(doneMap));
  } catch {
    // Ignore storage quota errors
  }
}

export function getHygieneSummary(doneMap: Record<string, boolean>) {
  const score = Math.min(
    100,
    HYGIENE_FIX_ITEMS.reduce((sum, item) => sum + (doneMap[item.id] ? item.gain : 0), 0)
  );
  const tier =
    score >= 85 ? 'Guardian' : score >= 65 ? 'Defender' : score >= 40 ? 'Aware' : 'Beginner';
  const remaining = HYGIENE_FIX_ITEMS.filter((item) => !doneMap[item.id]);
  const nextFix = remaining[0] || null;
  return {
    score,
    tier,
    remainingCount: remaining.length,
    nextFix,
  };
}
