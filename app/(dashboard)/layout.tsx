import Link from "next/link";
import { logoutAction } from "@/app/login/actions";
import { DesktopNav, MobileTabBar } from "@/components/nav";
import { SubmitButton } from "@/components/submit-button";
import { LogoutIcon } from "@/components/icons";
import { formatDateLabel } from "@/lib/format";

export const dynamic = "force-dynamic";

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const todayLabel = formatDateLabel(new Date());

  return (
    <div className="flex min-h-dvh w-full max-w-full flex-col overflow-x-clip">
      <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white/85 pt-[env(safe-area-inset-top)] backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-950/85">
        <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-3 px-4 py-2 sm:py-3">
          <Link href="/" className="flex min-w-0 items-center gap-2.5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-neutral-900 text-[13px] font-bold text-white dark:bg-white dark:text-neutral-950">
              내
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[15px] font-semibold leading-tight tracking-tight">
                내 대시보드
              </span>
              <span className="block truncate text-[11px] leading-tight text-neutral-500 dark:text-neutral-400">
                {todayLabel}
              </span>
            </span>
          </Link>

          <DesktopNav />

          <form action={logoutAction} className="flex items-center">
            <SubmitButton
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl text-sm text-neutral-400 transition active:scale-95 hover:bg-neutral-100 hover:text-neutral-700 sm:px-2.5 dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
              ariaLabel="로그아웃"
              pendingText=""
            >
              <LogoutIcon className="h-[18px] w-[18px] sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">로그아웃</span>
            </SubmitButton>
          </form>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl min-w-0 flex-1 px-4 pt-4 pb-[calc(4.75rem_+_env(safe-area-inset-bottom))] sm:py-6 sm:pb-12">
        {children}
      </main>

      <MobileTabBar />
    </div>
  );
}
