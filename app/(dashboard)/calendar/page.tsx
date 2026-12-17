import Link from "next/link";
import {
  getCalendarEvents,
  getUpcomingEvents,
  isCalendarConfigured,
  type CalendarEvent,
} from "@/lib/calendar";
import { MonthCalendar } from "@/components/month-calendar";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import {
  Badge,
  Card,
  EmptyState,
  PageHeader,
  SectionHeader,
  btnSecondary,
  cn,
} from "@/components/ui";
import {
  dateKey,
  dayLabel,
  formatDateLabel,
  formatTimeRange,
  monthRange,
  parseMonthKey,
  todayKey,
} from "@/lib/format";

export const dynamic = "force-dynamic";

function shiftMonth(year: number, month: number, amount: number) {
  const base = new Date(Date.UTC(year, month - 1 + amount, 1));
  return `${base.getUTCFullYear()}-${String(base.getUTCMonth() + 1).padStart(2, "0")}`;
}

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ month?: string; day?: string }>;
}) {
  const { month: monthParam, day } = await searchParams;
  const { year, month } = parseMonthKey(monthParam);
  const configured = isCalendarConfigured();
  const today = todayKey();
  const selectedDay = day && /^\d{4}-\d{2}-\d{2}$/.test(day) ? day : undefined;

  const range = monthRange(year, month);
  let monthEvents: CalendarEvent[] = [];
  let upcoming: CalendarEvent[] = [];
  if (configured) {
    [monthEvents, upcoming] = await Promise.all([
      getCalendarEvents({ from: range.from, to: range.to }),
      getUpcomingEvents(8),
    ]);
  }

  const dayEvents = selectedDay
    ? monthEvents.filter((event) => dateKey(event.start) === selectedDay)
    : monthEvents.filter((event) => dateKey(event.start) === today);

  const monthLabel = `${year}년 ${month}월`;

  return (
    <div className="space-y-4 sm:space-y-5">
      <PageHeader
        title="일정"
        subtitle="구글 캘린더에서 읽어온 일정입니다 (읽기 전용)"
      />

      {!configured && (
        <Card className="text-sm text-neutral-500 dark:text-neutral-400">
          아직 구글 캘린더가 연결되지 않았습니다. 환경변수{" "}
          <code className="rounded bg-neutral-100 px-1 py-0.5 text-xs dark:bg-neutral-800">
            GOOGLE_CALENDAR_ICS_URL
          </code>
          을 설정하면 일정이 표시되고, 숫자를 탭하면 그 날 일정이 바로 보입니다.
        </Card>
      )}

      {configured && (
        <>
          <Card className="p-3 sm:p-4">
            <div className="flex items-center justify-between gap-2">
              <Link
                href={`/calendar?month=${shiftMonth(year, month, -1)}`}
                aria-label="이전 달"
                className="grid h-11 w-11 place-items-center rounded-xl text-neutral-500 transition active:scale-95 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                <ChevronLeftIcon className="h-5 w-5" />
              </Link>
              <div className="text-center">
                <p className="text-[15px] font-semibold tabular-nums">{monthLabel}</p>
                {monthParam && monthParam !== today.slice(0, 7) && (
                  <Link
                    href="/calendar"
                    className="text-[11px] font-medium text-blue-600 dark:text-blue-400"
                  >
                    이번 달로
                  </Link>
                )}
              </div>
              <Link
                href={`/calendar?month=${shiftMonth(year, month, 1)}`}
                aria-label="다음 달"
                className="grid h-11 w-11 place-items-center rounded-xl text-neutral-500 transition active:scale-95 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                <ChevronRightIcon className="h-5 w-5" />
              </Link>
            </div>

            <div className="mt-2">
              <MonthCalendar
                year={year}
                month={month}
                events={monthEvents}
                selectedDay={selectedDay}
              />
            </div>
          </Card>

          <Card>
            <SectionHeader
              title={
                selectedDay ? formatDateLabel(`${selectedDay}T12:00:00+09:00`) : "오늘 일정"
              }
              count={dayEvents.length > 0 ? dayEvents.length : undefined}
            />
            {dayEvents.length === 0 ? (
              <p className="mt-3 text-sm text-neutral-400">
                {selectedDay ? "이 날은 일정이 없습니다." : "오늘은 일정이 없습니다."}
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {dayEvents.map((event) => (
                  <li
                    key={event.key}
                    className="rounded-xl border border-neutral-100 px-3 py-2.5 dark:border-neutral-800"
                  >
                    <div className="flex min-w-0 items-center gap-1.5">
                      <span className="min-w-0 flex-1 truncate text-sm font-medium">{event.title}</span>
                      {dateKey(event.start) === today && <Badge tone="today">오늘</Badge>}
                    </div>
                    <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                      {formatTimeRange(event.start, event.end)}
                      {event.location && ` · ${event.location}`}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card>
            <SectionHeader title="다가오는 일정" href="/calendar" linkLabel="이번 달 보기" />
            {upcoming.length === 0 ? (
              <EmptyState title="예정된 일정이 없습니다" description="앞으로 30일 일정이 없어요." />
            ) : (
              <ul className="mt-2 divide-y divide-neutral-100 dark:divide-neutral-800">
                {upcoming.map((event) => (
                  <li key={event.key} className="flex items-start gap-3 py-2.5">
                    <div className="w-14 shrink-0 pt-0.5">
                      <p
                        className={cn(
                          "text-[11px] font-semibold",
                          dateKey(event.start) === today
                            ? "text-blue-600 dark:text-blue-400"
                            : "text-neutral-400"
                        )}
                      >
                        {dayLabel(event.start, today)}
                      </p>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{event.title}</p>
                      <p className="mt-0.5 truncate text-xs text-neutral-500 dark:text-neutral-400">
                        {formatTimeRange(event.start, event.end)}
                        {event.location && ` · ${event.location}`}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </>
      )}

      {!configured && (
        <Link href="/" className={cn(btnSecondary, "w-full sm:w-auto")}>
          홈으로
        </Link>
      )}
    </div>
  );
}
