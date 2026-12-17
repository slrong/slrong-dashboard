import ICAL from "ical.js";

export interface CalendarEvent {
  key: string;
  title: string;
  start: Date;
  end: Date;
  location: string;
}

const LOOKAHEAD_DAYS = 30;
// 오래전부터 반복된 일정(매일 반복 등)도 현재 구간까지 도달하도록 넉넉히 잡는다.
const MAX_RECURRENCE_ITERATIONS = 3000;

export function isCalendarConfigured() {
  return !!process.env.GOOGLE_CALENDAR_ICS_URL;
}

/**
 * 지정한 구간에 걸치는 일정을 구글 캘린더 비공개 ICS에서 읽어온다.
 * 구간을 받지 않으면 "지금부터 30일"을 사용한다.
 */
export async function getCalendarEvents(
  options: { from?: Date; to?: Date; limit?: number } = {}
): Promise<CalendarEvent[]> {
  const icsUrl = process.env.GOOGLE_CALENDAR_ICS_URL;
  if (!icsUrl) return [];

  const now = new Date();
  const from = options.from ?? now;
  const to = options.to ?? new Date(now.getTime() + LOOKAHEAD_DAYS * 24 * 60 * 60 * 1000);

  let icsText: string;
  try {
    const res = await fetch(icsUrl, { next: { revalidate: 300 } });
    if (!res.ok) return [];
    icsText = await res.text();
  } catch {
    // 캘린더 서버가 잠시 응답하지 않아도 대시보드 전체가 깨지지 않게 한다.
    return [];
  }

  let vevents: ICAL.Component[] = [];
  try {
    const jcalData = ICAL.parse(icsText);
    vevents = new ICAL.Component(jcalData).getAllSubcomponents("vevent");
  } catch {
    return [];
  }

  const events: CalendarEvent[] = [];

  for (const vevent of vevents) {
    const event = new ICAL.Event(vevent);

    if (event.isRecurring()) {
      const iterator = event.iterator();
      let next: ICAL.Time | null;
      let guard = 0;

      while ((next = iterator.next()) && guard < MAX_RECURRENCE_ITERATIONS) {
        guard++;
        const start = next.toJSDate();
        if (start > to) break;

        const occurrence = event.getOccurrenceDetails(next);
        const end = occurrence.endDate ? occurrence.endDate.toJSDate() : start;
        if (end >= from) {
          events.push({
            key: `${event.uid}-${start.toISOString()}`,
            title: event.summary || "(제목 없음)",
            start,
            end,
            location: event.location || "",
          });
        }
      }
    } else {
      const start = event.startDate.toJSDate();
      const end = event.endDate ? event.endDate.toJSDate() : start;
      if (end >= from && start <= to) {
        events.push({
          key: event.uid,
          title: event.summary || "(제목 없음)",
          start,
          end,
          location: event.location || "",
        });
      }
    }
  }

  events.sort((a, b) => a.start.getTime() - b.start.getTime());
  return options.limit ? events.slice(0, options.limit) : events;
}

/** 지금부터 다가오는 일정 (홈/목록용) */
export async function getUpcomingEvents(limit = 10): Promise<CalendarEvent[]> {
  const now = new Date();
  return getCalendarEvents({
    from: now,
    to: new Date(now.getTime() + LOOKAHEAD_DAYS * 24 * 60 * 60 * 1000),
    limit,
  });
}
