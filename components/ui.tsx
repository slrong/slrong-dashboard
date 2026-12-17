import Link from "next/link";
import type { ReactNode } from "react";

export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

// 카드가 grid/flex 자식으로 들어갈 때 내용의 최소 폭 때문에 트랙이 늘어나지 않도록
// min-w-0을 기본값으로 둔다(모바일 좌우 스크롤 방지).
export const cardClass =
  "min-w-0 rounded-2xl border border-neutral-200/90 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-5 dark:border-neutral-800 dark:bg-neutral-900";

export const btnPrimary =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-neutral-900 px-4 text-sm font-semibold text-white transition active:scale-[0.98] hover:bg-neutral-700 disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300";

export const btnSecondary =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-700 transition active:scale-[0.98] hover:border-neutral-400 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-500";

export const btnIcon =
  "inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl text-neutral-500 transition active:scale-95 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100";

// text-base(16px)로 두면 iOS 사파리가 입력할 때 화면을 확대하지 않는다.
export const inputClass =
  "min-h-11 w-full rounded-xl border border-neutral-300 bg-transparent px-3.5 text-base outline-none transition placeholder:text-neutral-400 focus:border-neutral-500 dark:border-neutral-700 dark:placeholder:text-neutral-500 dark:focus:border-neutral-400";

export const textareaClass =
  "w-full resize-none rounded-xl border border-neutral-300 bg-transparent px-3.5 py-3 text-base leading-relaxed outline-none transition placeholder:text-neutral-400 focus:border-neutral-500 dark:border-neutral-700 dark:placeholder:text-neutral-500 dark:focus:border-neutral-400";

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <section className={cn(cardClass, className)}>{children}</section>;
}

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="min-w-0">
        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h1>
        {subtitle && (
          <p className="mt-0.5 text-sm text-neutral-500 dark:text-neutral-400">{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  );
}

export function SectionHeader({
  title,
  href,
  linkLabel = "전체보기",
  count,
}: {
  title: string;
  href?: string;
  linkLabel?: string;
  count?: number;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <h2 className="flex items-baseline gap-1.5 text-[15px] font-semibold">
        {title}
        {typeof count === "number" && (
          <span className="text-xs font-medium text-neutral-400">{count}</span>
        )}
      </h2>
      {href && (
        <Link
          href={href}
          className="inline-flex min-h-8 items-center px-1 text-xs font-medium text-neutral-500 transition hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  actionHref,
  actionLabel,
  children,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-neutral-300 px-6 py-10 text-center dark:border-neutral-700">
      {icon && (
        <span className="mb-1 grid h-11 w-11 place-items-center rounded-full bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
          {icon}
        </span>
      )}
      <p className="text-sm font-medium text-neutral-700 dark:text-neutral-200">{title}</p>
      {description && (
        <p className="max-w-xs text-[13px] leading-relaxed text-neutral-500 dark:text-neutral-400">
          {description}
        </p>
      )}
      {actionHref && actionLabel && (
        <Link href={actionHref} className={cn(btnSecondary, "mt-2")}>
          {actionLabel}
        </Link>
      )}
      {children}
    </div>
  );
}

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "today" | "done";
}) {
  const tones = {
    neutral: "bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300",
    today: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
    done: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[11px] font-medium",
        tones[tone]
      )}
    >
      {children}
    </span>
  );
}
