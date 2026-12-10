import AsyncStorage from '@react-native-async-storage/async-storage';
import { SrsCardState } from '../engine/srs';

export interface DayProgress {
  listen: boolean;
  speak: boolean;
  quiz: boolean;
  read: boolean;
}

export interface ProgressState {
  version: number;
  days: Record<number, DayProgress>;
  streak: number;
  lastActiveDate: string; // YYYY-MM-DD
  xp: number;
  twoMinWins: number;
  readingUnlockedManual: boolean;
  srs: Record<string, SrsCardState>;
}

const STORAGE_KEY = '@namma_kannada_30_progress_v1';

export function createEmptyProgress(): ProgressState {
  const days: Record<number, DayProgress> = {};
  for (let d = 1; d <= 30; d++) {
    days[d] = { listen: false, speak: false, quiz: false, read: false };
  }
  return {
    version: 1,
    days,
    streak: 0,
    lastActiveDate: '',
    xp: 0,
    twoMinWins: 0,
    readingUnlockedManual: false,
    srs: {},
  };
}

export function isDayMastered(dp?: DayProgress): boolean {
  if (!dp) return false;
  return dp.listen && dp.speak && dp.quiz;
}

export function countMasteredDays(state: ProgressState): number {
  return Object.values(state.days).filter(isDayMastered).length;
}

export function isReadingUnlocked(state: ProgressState): boolean {
  if (state.readingUnlockedManual) return true;
  let speakingGoals = 0;
  for (let d = 1; d <= 15; d++) {
    if (state.days[d]?.speak) speakingGoals += 1;
  }
  return speakingGoals >= 10;
}

export async function loadProgress(): Promise<ProgressState> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyProgress();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const base = createEmptyProgress();
    return {
      ...base,
      ...parsed,
      days: { ...base.days, ...(parsed.days || {}) },
      srs: parsed.srs || {},
    };
  } catch {
    return createEmptyProgress();
  }
}

export async function saveProgress(state: ProgressState): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

/**
 * Compact Portable Progress Matrix Code (survives app reinstall!).
 * Encodes all 30 days' 4 gates (L/S/Q/R) + streak + XP into a short copy-pasteable token.
 */
export function exportProgressCode(state: ProgressState): string {
  const bits: string[] = [];
  for (let d = 1; d <= 30; d++) {
    const dp = state.days[d] || { listen: false, speak: false, quiz: false, read: false };
    const mask =
      (dp.listen ? 1 : 0) |
      (dp.speak ? 2 : 0) |
      (dp.quiz ? 4 : 0) |
      (dp.read ? 8 : 0);
    bits.push(mask.toString(16));
  }
  const payload = {
    v: 1,
    m: bits.join(''),
    s: state.streak,
    x: state.xp,
    w: state.twoMinWins,
    r: state.readingUnlockedManual ? 1 : 0,
  };
  const raw = JSON.stringify(payload);
  // Pure JS Base64 encoding (works in Hermes without extra deps)
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  let out = '';
  for (let i = 0; i < raw.length; i += 3) {
    const a = raw.charCodeAt(i);
    const b = i + 1 < raw.length ? raw.charCodeAt(i + 1) : 0;
    const c = i + 2 < raw.length ? raw.charCodeAt(i + 2) : 0;
    const n = (a << 16) | (b << 8) | c;
    out += chars[(n >> 18) & 63];
    out += chars[(n >> 12) & 63];
    out += i + 1 < raw.length ? chars[(n >> 6) & 63] : '=';
    out += i + 2 < raw.length ? chars[n & 63] : '=';
  }
  return `KNG30-${out}`;
}

export function importProgressCode(code: string, current: ProgressState): ProgressState | null {
  try {
    const trimmed = code.trim();
    if (!trimmed.startsWith('KNG30-')) return null;
    const b64 = trimmed.slice(6).replace(/=+$/, '');
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    let raw = '';
    for (let i = 0; i < b64.length; i += 4) {
      const n =
        (chars.indexOf(b64[i]) << 18) |
        (chars.indexOf(b64[i + 1]) << 12) |
        ((i + 2 < b64.length ? chars.indexOf(b64[i + 2]) : 0) << 6) |
        (i + 3 < b64.length ? chars.indexOf(b64[i + 3]) : 0);
      raw += String.fromCharCode((n >> 16) & 255);
      if (i + 2 < b64.length) raw += String.fromCharCode((n >> 8) & 255);
      if (i + 3 < b64.length) raw += String.fromCharCode(n & 255);
    }
    const payload = JSON.parse(raw);
    if (!payload.m || payload.m.length !== 30) return null;
    const days: Record<number, DayProgress> = {};
    for (let d = 1; d <= 30; d++) {
      const mask = parseInt(payload.m[d - 1], 16) || 0;
      days[d] = {
        listen: Boolean(mask & 1),
        speak: Boolean(mask & 2),
        quiz: Boolean(mask & 4),
        read: Boolean(mask & 8),
      };
    }
    return {
      ...current,
      days,
      streak: Number(payload.s) || 0,
      xp: Number(payload.x) || 0,
      twoMinWins: Number(payload.w) || 0,
      readingUnlockedManual: Boolean(payload.r),
    };
  } catch {
    return null;
  }
}
