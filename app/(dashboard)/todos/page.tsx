import Link from "next/link";
import {
  addTodo,
  clearCompletedTodos,
  deleteTodo,
  getTodos,
  toggleTodo,
} from "@/lib/actions/todos";
import { CheckCircleIcon, PlusIcon, TrashIcon, XIcon } from "@/components/icons";
import { ConfirmSubmitButton, SubmitButton } from "@/components/submit-button";
import {
  Badge,
  EmptyState,
  PageHeader,
  btnPrimary,
  cn,
  inputClass,
} from "@/components/ui";

export const dynamic = "force-dynamic";

type Filter = "all" | "active" | "done";

const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "전체" },
  { key: "active", label: "진행중" },
  { key: "done", label: "완료" },
];

function parseFilter(value?: string): Filter {
  return value === "active" || value === "done" ? value : "all";
}

export default async function TodosPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter: filterParam } = await searchParams;
  const filter = parseFilter(filterParam);

  const todos = await getTodos();
  const pendingTodos = todos.filter((todo) => !todo.is_done);
  const doneTodos = todos.filter((todo) => todo.is_done);
  const visibleTodos =
    filter === "active" ? pendingTodos : filter === "done" ? doneTodos : todos;

  const counts: Record<Filter, number> = {
    all: todos.length,
    active: pendingTodos.length,
    done: doneTodos.length,
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      <PageHeader
        title="할일"
        subtitle={
          todos.length === 0
            ? "오늘 할 일을 적어보세요"
            : `진행중 ${pendingTodos.length}개 · 완료 ${doneTodos.length}개`
        }
      />

      <form action={addTodo} className="flex items-center gap-2">
        <input
          type="text"
          name="content"
          placeholder="할 일을 입력하세요"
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

      <div className="flex items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="할일 필터"
          className="flex items-center gap-1 rounded-xl bg-neutral-100 p-1 dark:bg-neutral-800/70"
        >
          {filters.map((item) => {
            const active = filter === item.key;
            return (
              <Link
                key={item.key}
                href={item.key === "all" ? "/todos" : `/todos?filter=${item.key}`}
                role="tab"
                aria-selected={active}
                className={cn(
                  "inline-flex min-h-9 items-center gap-1 rounded-lg px-3 text-[13px] font-medium transition",
                  active
                    ? "bg-white text-neutral-900 shadow-sm dark:bg-neutral-950 dark:text-white"
                    : "text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
                )}
              >
                {item.label}
                <span className="text-[11px] tabular-nums text-neutral-400">
                  {counts[item.key]}
                </span>
              </Link>
            );
          })}
        </div>

        {doneTodos.length > 0 && (
          <form action={clearCompletedTodos}>
            <ConfirmSubmitButton
              message={`완료된 할 일 ${doneTodos.length}개를 모두 삭제할까요?`}
              className="inline-flex min-h-9 shrink-0 items-center rounded-lg px-2 text-xs font-medium text-neutral-400 transition hover:text-red-500"
            >
              완료 정리
            </ConfirmSubmitButton>
          </form>
        )}
      </div>

      {visibleTodos.length === 0 ? (
        filter === "all" ? (
          <EmptyState
            icon={<CheckCircleIcon className="h-5 w-5" />}
            title="할 일이 없습니다"
            description="위 입력창에 오늘 할 일을 적어보세요. 앱을 닫아도 그대로 남아 있어요."
          />
        ) : filter === "done" ? (
          <EmptyState
            icon={<CheckCircleIcon className="h-5 w-5" />}
            title="완료한 할 일이 없습니다"
            description="할 일을 끝내면 여기에 쌓입니다."
            actionHref="/todos?filter=active"
            actionLabel="진행중 보기"
          />
        ) : (
          <EmptyState
            icon={<CheckCircleIcon className="h-5 w-5" />}
            title="남은 할 일이 없습니다 🎉"
            description="모두 끝냈어요."
            actionHref="/todos?filter=done"
            actionLabel="완료한 일 보기"
          />
        )
      ) : (
        <ul className="space-y-2">
          {visibleTodos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center gap-1 rounded-2xl border border-neutral-200/90 bg-white pr-1.5 pl-1 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-neutral-800 dark:bg-neutral-900"
            >
              <form action={toggleTodo} className="flex shrink-0">
                <input type="hidden" name="id" value={todo.id} />
                <input type="hidden" name="is_done" value={String(todo.is_done)} />
                <SubmitButton
                  className={cn(
                    "grid h-11 w-11 place-items-center rounded-xl transition active:scale-95",
                    todo.is_done
                      ? "text-neutral-900 dark:text-neutral-100"
                      : "text-neutral-300 dark:text-neutral-600"
                  )}
                  ariaLabel={
                    todo.is_done ? `${todo.content} 완료 취소` : `${todo.content} 완료 처리`
                  }
                  pendingText=""
                >
                  <CheckCircleIcon
                    className={cn(
                      "h-[22px] w-[22px]",
                      todo.is_done && "fill-neutral-900 text-neutral-900 dark:fill-neutral-100 dark:text-neutral-100"
                    )}
                  />
                </SubmitButton>
              </form>

              <span
                className={cn(
                  "min-w-0 flex-1 py-3 text-[15px] leading-snug wrap-anywhere",
                  todo.is_done
                    ? "text-neutral-400 line-through dark:text-neutral-500"
                    : "text-neutral-900 dark:text-neutral-100"
                )}
              >
                {todo.content}
              </span>

              {todo.is_done && <Badge tone="done">완료</Badge>}

              <form action={deleteTodo} className="flex shrink-0">
                <input type="hidden" name="id" value={todo.id} />
                <ConfirmSubmitButton
                  message="이 할 일을 삭제할까요?"
                  className="grid h-11 w-11 place-items-center rounded-xl text-neutral-300 transition hover:bg-red-50 hover:text-red-500 active:scale-95 dark:text-neutral-600 dark:hover:bg-red-950/40"
                  ariaLabel={`${todo.content} 삭제`}
                >
                  <XIcon className="h-[18px] w-[18px]" />
                </ConfirmSubmitButton>
              </form>
            </li>
          ))}
        </ul>
      )}

      {filter === "all" && doneTodos.length > 0 && (
        <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-xs text-neutral-400">
          <TrashIcon className="h-3.5 w-3.5" />
          완료한 항목은 위 &lsquo;완료 정리&rsquo;로 한 번에 지울 수 있어요
        </p>
      )}
    </div>
  );
}
