"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BoardIcon,
  CalendarIcon,
  CheckCircleIcon,
  HomeIcon,
  NoteIcon,
} from "@/components/icons";
import { cn } from "@/components/ui";

const navItems = [
  { href: "/", label: "홈", icon: HomeIcon },
  { href: "/todos", label: "할일", icon: CheckCircleIcon },
  { href: "/memos", label: "메모", icon: NoteIcon },
  { href: "/board", label: "게시판", icon: BoardIcon },
  { href: "/calendar", label: "일정", icon: CalendarIcon },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** 데스크톱(sm 이상) 상단 가로 메뉴 */
export function DesktopNav() {
  const pathname = usePathname() ?? "/";

  return (
    <nav aria-label="주 메뉴" className="hidden items-center gap-1 sm:flex">
      {navItems.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex min-h-9 items-center rounded-lg px-3 text-sm font-medium transition",
              active
                ? "bg-neutral-900/5 text-neutral-950 dark:bg-white/10 dark:text-white"
                : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

/** 모바일(sm 미만) 하단 고정 탭바 — 한 손 엄지로 닿는 위치 */
export function MobileTabBar() {
  const pathname = usePathname() ?? "/";

  return (
    <nav
      aria-label="주 메뉴"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-neutral-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md sm:hidden dark:border-neutral-800 dark:bg-neutral-950/95"
    >
      <ul className="mx-auto flex max-w-md items-stretch gap-0.5 px-1.5">
        {navItems.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium transition-colors",
                  active
                    ? "text-neutral-950 dark:text-white"
                    : "text-neutral-400 dark:text-neutral-500"
                )}
              >
                <span
                  className={cn(
                    "grid h-7 w-full max-w-14 place-items-center rounded-lg transition-colors",
                    active && "bg-neutral-900/6 dark:bg-white/10"
                  )}
                >
                  <Icon className={cn("h-[22px] w-[22px]", active && "stroke-[2.1]")} />
                </span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
