import Link from "next/link";
import type { CalendarEvent } from "@/lib/calendar";
import { cn } from "@/components/ui";
import { dateKey, daysInMonth, firstWeekdayOfMonth, todayKey } from "@/lib/format";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

/**
 * 모바일 폭(360px)에서도 7칸이 찌그러지지 않는 월간 달력.
 * 일정이 있는 날은 점으로 표시하고, 날짜를 누르면 아래 목록이 그 날로 바뀐다.
 */
export function MonthCalendar({
  year,
  month,
  events,
  selectedDay,
}: {
  year: number;
  month: number;
  events: CalendarEvent[];
  selectedDay?: string;
}) {
  const total = daysInMonth(year, month);
  const firstWeekday = firstWeekdayOfMonth(year, month);
  const today = todayKey();
  const monthKeyValue = `${year}-${String(month).padStart(2, "0")}`;

  const eventsByDay = new Map<string, number>();
  for (const event of events) {
    const key = dateKey(event.start);
    eventsByDay.set(key, (eventsByDay.get(key) ?? 0) + 1);
  }

  const cells: Array<{ day: number; key: string } | null> = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: total }, (_, index) => {
      const day = index + 1;
      return {
        day,
        key: `${monthKeyValue}-${String(day).padStart(2, "0")}`,
      };
    }),
  ];

  return (
    <div>
      <div className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map((label, index) => (
          <div
            key={label}
            className={cn(
              "pb-1 text-center text-[11px] font-medium",
              index === 0
                ? "text-red-400"
                : index === 6
                  ? "text-blue-400"
                  : "text-neutral-400"
            )}
          >
            {label}
          </div>
        ))}

        {cells.map((cell, index) => {
          if (!cell) return <div key={`empty-${index}`} />;

          const count = eventsByDay.get(cell.key) ?? 0;
          const isToday = cell.key === today;
          const isSelected = cell.key === selectedDay;
          const weekday = index % 7;

          return (
            <Link
              key={cell.key}
              href={`/calendar?month=${monthKeyValue}&day=${cell.key}`}
              aria-label={`${month}월 ${cell.day}일${count > 0 ? `, 일정 ${count}개` : ""}`}
              aria-current={isToday ? "date" : undefined}
              className={cn(
                "flex aspect-square min-h-10 flex-col items-center justify-center rounded-xl text-[13px] tabular-nums transition active:scale-95",
                isSelected
                  ? "bg-neutral-900 font-semibold text-white dark:bg-neutral-100 dark:text-neutral-900"
                  : isToday
                    ? "bg-blue-50 font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"
                    : "text-neutral-700 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-800",
                !isSelected && weekday === 0 && !isToday && "text-red-500/90 dark:text-red-400",
                !isSelected && weekday === 6 && !isToday && "text-blue-500/90 dark:text-blue-400"
              )}
            >
              {cell.day}
              <span className="mt-0.5 flex h-1 items-center gap-[3px]">
                {Array.from({ length: Math.min(count, 3) }).map((_, dot) => (
                  <span
                    key={dot}
                    className={cn(
                      "h-1 w-1 rounded-full",
                      isSelected ? "bg-white/80 dark:bg-neutral-900/70" : "bg-current opacity-70"
                    )}
                  />
                ))}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
