import Link from "next/link";
import { addTodo, getTodos, toggleTodo } from "@/lib/actions/todos";
import { getMemos } from "@/lib/actions/memos";
import { getPosts } from "@/lib/actions/posts";
import { getCalendarEvents, isCalendarConfigured } from "@/lib/calendar";
import {
  ArrowRightIcon,
  BoardIcon,
  CalendarIcon,
  CheckCircleIcon,
  NoteIcon,
  PlusIcon,
} from "@/components/icons";
import { SubmitButton } from "@/components/submit-button";
import {
  Badge,
  Card,
  EmptyState,
  SectionHeader,
  btnPrimary,
  cn,
  inputClass,
} from "@/components/ui";
import {
  dateKey,
  dayLabel,
  formatDateLabel,
  formatRelativeTime,
  formatTime,
  greeting,
  todayKey,
} from "@/lib/format";

export const dynamic = "force-dynamic";

const statCardClass =
  "flex min-w-0 flex-col gap-0.5 rounded-2xl border border-neutral-200/90 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition active:scale-[0.99] hover:border-neutral-300 sm:p-4 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700";

export default async function HomePage() {
  const now = new Date();
  const today = todayKey();
  const calendarConfigured = isCalendarConfigured();
  const todayStart = new Date(`${today}T00:00:00+09:00`);

  const [todos, memos, posts, events] = await Promise.all([
    getTodos(),
    getMemos(),
    getPosts(),
    calendarConfigured
      ? getCalendarEvents({
          from: todayStart,
          to: new Date(todayStart.getTime() + 30 * 24 * 60 * 60 * 1000),
        })
      : Promise.resolve([]),
  ]);

  const pendingTodos = todos.filter((todo) => !todo.is_done);
  const doneTodos = todos.length - pendingTodos.length;
  const todayEvents = events.filter((event) => dateKey(event.start) === today);
  const nextEvents = events
    .filter((event) => event.end.getTime() >= now.getTime())
    .slice(0, 3);

  return (
    <div className="space-y-4 sm:space-y-5">
      <div>
        <p className="text-xs font-medium text-neutral-400 dark:text-neutral-500">
          {greeting(now)}
        </p>
        <h1 className="mt-0.5 text-xl font-semibold tracking-tight sm:text-2xl">
          {formatDateLabel(now)}
        </h1>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          남은 할 일 {pendingTodos.length}개
          {doneTodos > 0 && ` · 완료 ${doneTodos}개`}
          {calendarConfigured && ` · 오늘 일정 ${todayEvents.length}개`}
        </p>
      </div>

      {/* 오늘의 요약 */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <Link href="/todos" className={statCardClass}>
          <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
            남은 할일
          </span>
          <span className="text-2xl font-semibold tabular-nums">
            {pendingTodos.length}
          </span>
        </Link>
        <Link href="/calendar" className={statCardClass}>
          <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
            오늘 일정
          </span>
          <span className="text-2xl font-semibold tabular-nums">
            {calendarConfigured ? todayEvents.length : "–"}
          </span>
        </Link>
        <Link href="/memos" className={statCardClass}>
          <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
            메모
          </span>
          <span className="text-2xl font-semibold tabular-nums">{memos.length}</span>
        </Link>
      </div>

      {/* 빠른 할일 추가 */}
      <Card className="p-3 sm:p-4">
        <form action={addTodo} className="flex items-center gap-2">
          <input
            type="text"
            name="content"
            placeholder="할 일을 빠르게 추가"
            aria-label="새 할 일"
            enterKeyHint="done"
            autoComplete="off"
            className={cn(inputClass, "flex-1")}
          />
          <SubmitButton
            className={cn(btnPrimary, "shrink-0 px-4")}
            pendingText="추가 중"
            ariaLabel="할 일 추가"
          >
            <PlusIcon className="h-[18px] w-[18px]" />
            <span className="hidden xs:inline">추가</span>
          </SubmitButton>
        </form>
      </Card>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        {/* 오늘 일정 */}
        {calendarConfigured && (
          <Card className="sm:col-span-2">
            <SectionHeader
              title="오늘 · 다가오는 일정"
              href="/calendar"
              count={nextEvents.length}
            />
            {nextEvents.length === 0 ? (
              <p className="mt-3 text-sm text-neutral-400">
                앞으로 예정된 일정이 없습니다.
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {nextEvents.map((event) => (
                  <li
                    key={event.key}
                    className="flex items-start gap-2.5 rounded-xl bg-neutral-50 px-3 py-2.5 dark:bg-neutral-800/60"
                  >
                    <span className="mt-0.5 shrink-0">
                      <CalendarIcon className="h-4 w-4 text-neutral-400" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex min-w-0 items-center gap-1.5">
                        <span className="min-w-0 flex-1 truncate text-sm font-medium">
                          {event.title}
                        </span>
                        {dateKey(event.start) === today && <Badge tone="today">오늘</Badge>}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-neutral-500 dark:text-neutral-400">
                        {dayLabel(event.start, today)} {formatTime(event.start)}
                        {event.location && ` · ${event.location}`}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        )}

        {/* 남은 할일 */}
        <Card>
          <SectionHeader title="남은 할일" href="/todos" count={pendingTodos.length} />
          {pendingTodos.length === 0 ? (
            <p className="mt-3 rounded-xl bg-emerald-50 px-3 py-3 text-sm text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
              할 일을 모두 끝냈어요 🎉
            </p>
          ) : (
            <ul className="mt-2 -mx-1">
              {pendingTodos.slice(0, 5).map((todo) => (
                <li key={todo.id} className="flex items-center gap-2.5 rounded-xl px-1">
                  <form action={toggleTodo} className="flex shrink-0">
                    <input type="hidden" name="id" value={todo.id} />
                    <input type="hidden" name="is_done" value={String(todo.is_done)} />
                    <SubmitButton
                      className="grid h-11 w-9 place-items-center text-neutral-300 dark:text-neutral-600"
                      ariaLabel={`${todo.content} 완료 처리`}
                      pendingText=""
                    >
                      <CheckCircleIcon className="h-[18px] w-[18px]" />
                    </SubmitButton>
                  </form>
                  <span className="min-w-0 flex-1 truncate py-2.5 text-sm">
                    {todo.content}
                  </span>
                </li>
              ))}
            </ul>
          )}
          {pendingTodos.length > 5 && (
            <Link
              href="/todos"
              className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100"
            >
              {pendingTodos.length - 5}개 더 보기
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          )}
        </Card>

        {/* 최근 메모 */}
        <Card>
          <SectionHeader title="최근 메모" href="/memos" />
          {memos.length === 0 ? (
            <EmptyState
              icon={<NoteIcon className="h-5 w-5" />}
              title="메모가 없습니다"
              actionHref="/memos/new"
              actionLabel="첫 메모 쓰기"
            />
          ) : (
            <ul className="mt-2 divide-y divide-neutral-100 dark:divide-neutral-800">
              {memos.slice(0, 4).map((memo) => (
                <li key={memo.id}>
                  <Link
                    href={`/memos/${memo.id}`}
                    className="flex min-h-11 flex-col justify-center py-2.5"
                  >
                    <span className="truncate text-sm font-medium">
                      {memo.title || "(제목 없음)"}
                    </span>
                    <span className="truncate text-xs text-neutral-500 dark:text-neutral-400">
                      {memo.content || "내용 없음"} · {formatRelativeTime(memo.updated_at)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* 최근 게시글 */}
        <Card className="sm:col-span-2">
          <SectionHeader title="최근 게시글" href="/board" />
          {posts.length === 0 ? (
            <EmptyState
              icon={<BoardIcon className="h-5 w-5" />}
              title="게시글이 없습니다"
              actionHref="/board/new"
              actionLabel="첫 글 쓰기"
            />
          ) : (
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {posts.slice(0, 3).map((post) => (
                <li key={post.id}>
                  <Link
                    href={`/board/${post.id}`}
                    className="block min-h-11 rounded-xl border border-neutral-100 p-3 transition hover:border-neutral-300 active:scale-[0.99] dark:border-neutral-800 dark:hover:border-neutral-600"
                  >
                    <span className="text-[11px] text-neutral-400">{post.category}</span>
                    <p className="mt-0.5 truncate text-sm font-medium">{post.title}</p>
                    {post.content && (
                      <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed whitespace-pre-line wrap-anywhere text-neutral-500 dark:text-neutral-400">
                        {post.content}
                      </p>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
