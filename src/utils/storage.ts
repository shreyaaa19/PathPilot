/**
 * Safe localStorage helpers.
 * Every read/write is wrapped so a corrupted value, private-browsing mode,
 * or a full quota never crashes the app — callers just get `null`/`false`.
 */

export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeStorage(key: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

export const STORAGE_KEYS = {
  theme: "pathpilot:theme",
  studentProfile: "pathpilot:studentProfile",
  onboarding: "pathpilot:onboarding",
  interestAssessment: "pathpilot:assessment:interest",
  aptitudeAssessment: "pathpilot:assessment:aptitude",
  personalityAssessment: "pathpilot:assessment:personality",
  careerPreferenceAssessment: "pathpilot:assessment:careerPreference",
  recommendationWeights: "pathpilot:recommendationWeights",
  bookmarks: "pathpilot:bookmarks",
  comparisons: "pathpilot:comparisons",
  roadmap: "pathpilot:roadmap",
  recentlyViewed: "pathpilot:recentlyViewed",
  reports: "pathpilot:reports",
} as const;
