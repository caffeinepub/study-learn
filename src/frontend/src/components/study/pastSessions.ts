// Local storage key for past sessions
const STORAGE_KEY = 'study_past_sessions';

export interface PastSessionRecord {
  completionDate: string; // ISO timestamp
  subject: string;
  accuracyPercent: number;
}

/**
 * Format a date as MM/DD/YY
 */
export function formatSessionDate(isoDate: string): string {
  const date = new Date(isoDate);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const year = String(date.getFullYear()).slice(-2);
  return `${month}/${day}/${year}`;
}

/**
 * Save a new past session record to localStorage
 */
export function savePastSession(record: PastSessionRecord): void {
  try {
    const existing = getPastSessions();
    const updated = [record, ...existing]; // newest first
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to save past session:', error);
  }
}

/**
 * Retrieve all past session records from localStorage
 */
export function getPastSessions(): PastSessionRecord[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as PastSessionRecord[];
  } catch (error) {
    console.error('Failed to load past sessions:', error);
    return [];
  }
}

/**
 * Clear all past session records
 */
export function clearPastSessions(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear past sessions:', error);
  }
}
