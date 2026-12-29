const KEY = 'academy_school_study_log_v1';
const GOAL_KEY = 'academy_school_daily_goal_mins_v1';

export interface StudyLog {
  [dateYYYYMMDD: string]: number; // total seconds studied on that date
}

export function getTodayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadStudyLog(): StudyLog {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {};
    return JSON.parse(raw) as StudyLog;
  } catch {
    return {};
  }
}

export function addStudySeconds(seconds: number): StudyLog {
  const safe = Math.max(0, Math.round(seconds));
  if (safe === 0) return loadStudyLog();
  const log = loadStudyLog();
  const today = getTodayKey();
  log[today] = (log[today] ?? 0) + safe;
  try {
    localStorage.setItem(KEY, JSON.stringify(log));
  } catch {
    // ignore storage errors
  }
  return log;
}

export function loadDailyGoalMinutes(): number {
  try {
    const raw = Number(localStorage.getItem(GOAL_KEY));
    if (Number.isFinite(raw) && raw >= 15 && raw <= 720) return Math.round(raw);
  } catch {
    // ignore
  }
  return 120; // default 2 hours / day
}

export function saveDailyGoalMinutes(minutes: number): void {
  const clamped = Math.max(15, Math.min(720, Math.round(minutes)));
  try {
    localStorage.setItem(GOAL_KEY, String(clamped));
  } catch {
    // ignore
  }
}

export function formatStudyDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  if (hrs > 0) return `${hrs}h ${remMins}m`;
  if (mins > 0) return `${mins}m`;
  return `${totalSeconds}s`;
}

export function getLast7Days(log: StudyLog): { key: string; label: string; seconds: number }[] {
  const days: { key: string; label: string; seconds: number }[] = [];
  const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = getTodayKey(d);
    days.push({
      key,
      label: i === 0 ? 'Today' : weekday[d.getDay()],
      seconds: log[key] ?? 0,
    });
  }
  return days;
}

export function getCurrentStreak(log: StudyLog): number {
  let streak = 0;
  for (let i = 0; i < 365; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = getTodayKey(d);
    if ((log[key] ?? 0) >= 60) {
      streak++;
    } else if (i > 0) {
      break;
    }
  }
  return streak;
}
