// 날짜/시간 표기는 항상 한국 시간(Asia/Seoul) 기준으로 계산한다.
// 서버(UTC)와 브라우저 시간대가 달라도 같은 값이 보이도록 Intl에 timeZone을 고정한다.
const TIME_ZONE = "Asia/Seoul";

const dateKeyFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const monthDayFormatter = new Intl.DateTimeFormat("ko-KR", {
  timeZone: TIME_ZONE,
  month: "long",
  day: "numeric",
});

const weekdayFormatter = new Intl.DateTimeFormat("ko-KR", {
  timeZone: TIME_ZONE,
  weekday: "short",
});

const timeFormatter = new Intl.DateTimeFormat("ko-KR", {
  timeZone: TIME_ZONE,
  hour: "numeric",
  minute: "2-digit",
});

/** 로컬(KST) 기준 YYYY-MM-DD */
export function dateKey(value: Date | string): string {
  return dateKeyFormatter.format(typeof value === "string" ? new Date(value) : value);
}

/** 로컬(KST) 기준 YYYY-MM */
export function monthKey(value: Date | string): string {
  return dateKey(value).slice(0, 7);
}

export function todayKey(): string {
  return dateKey(new Date());
}

/** 12월 18일 (금) */
export function formatDateLabel(value: Date | string): string {
  const date = typeof value === "string" ? new Date(value) : value;
  return `${monthDayFormatter.format(date)} (${weekdayFormatter.format(date)})`;
}

/** 오후 3:30 */
export function formatTime(value: Date | string): string {
  const date = typeof value === "string" ? new Date(value) : value;
  return timeFormatter.format(date);
}

/** 오후 3:30 - 오후 4:00 (같은 날이면 시작 시간만) */
export function formatTimeRange(start: Date | string, end?: Date | string | null): string {
  const startDate = typeof start === "string" ? new Date(start) : start;
  const startText = formatTime(startDate);
  if (!end) return startText;
  const endDate = typeof end === "string" ? new Date(end) : end;
  if (endDate.getTime() <= startDate.getTime()) return startText;
  if (dateKey(endDate) !== dateKey(startDate)) {
    return `${startText} - ${formatDateLabel(endDate)} ${formatTime(endDate)}`;
  }
  return `${startText} - ${formatTime(endDate)}`;
}

function diffInDays(fromKey: string, toKey: string): number {
  const from = Date.parse(`${fromKey}T00:00:00Z`);
  const to = Date.parse(`${toKey}T00:00:00Z`);
  return Math.round((to - from) / 86_400_000);
}

/** 오늘 / 내일 / 어제 / 12월 18일 (금) */
export function dayLabel(value: Date | string, baseKey = todayKey()): string {
  const key = dateKey(value);
  const diff = diffInDays(baseKey, key);
  if (diff === 0) return "오늘";
  if (diff === 1) return "내일";
  if (diff === -1) return "어제";
  return formatDateLabel(typeof value === "string" ? new Date(value) : value);
}

/** 방금 전 / 5분 전 / 3시간 전 / 2일 전 / 12월 18일 */
export function formatRelativeTime(value: Date | string): string {
  const date = typeof value === "string" ? new Date(value) : value;
  const diffMs = Date.now() - date.getTime();
  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) return "방금 전";
  if (minutes < 60) return `${minutes}분 전`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}시간 전`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}일 전`;
  return formatDateLabel(date);
}

export function addDaysKey(key: string, amount: number): string {
  const base = Date.parse(`${key}T00:00:00Z`) + amount * 86_400_000;
  return new Date(base).toISOString().slice(0, 10);
}

/** 한국 시간 기준 시(0-23) */
export function kstHour(value: Date = new Date()): number {
  return Number(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: TIME_ZONE,
      hour: "2-digit",
      hour12: false,
    }).format(value)
  );
}

/** 인사말 (한국 시간 기준) */
export function greeting(value: Date = new Date()): string {
  const hour = kstHour(value);
  if (hour < 5) return "늦은 밤이에요";
  if (hour < 11) return "좋은 아침이에요";
  if (hour < 17) return "좋은 오후예요";
  if (hour < 22) return "좋은 저녁이에요";
  return "늦은 밤이에요";
}

export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/** 해당 월 1일의 요일 (0=일요일) */
export function firstWeekdayOfMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
}

/** "2026-12" 형태를 안전하게 파싱한다. 실패하면 이번 달(KST) */
export function parseMonthKey(value?: string): { year: number; month: number } {
  const match = value?.match(/^(\d{4})-(\d{2})$/);
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    if (month >= 1 && month <= 12) return { year, month };
  }
  const [year, month] = todayKey().split("-").map(Number);
  return { year, month };
}

/** KST 기준 해당 월의 시작/다음 달 시작 시각 */
export function monthRange(year: number, month: number): { from: Date; to: Date } {
  const start = new Date(`${year}-${String(month).padStart(2, "0")}-01T00:00:00+09:00`);
  const nextMonth = month === 12 ? 1 : month + 1;
  const nextYear = month === 12 ? year + 1 : year;
  const end = new Date(
    `${nextYear}-${String(nextMonth).padStart(2, "0")}-01T00:00:00+09:00`
  );
  return { from: start, to: new Date(end.getTime() - 1000) };
}
