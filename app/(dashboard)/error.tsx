"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-neutral-300 px-6 py-12 text-center dark:border-neutral-700">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-red-50 text-red-500 dark:bg-red-950/50 dark:text-red-400">
        !
      </span>
      <p className="text-sm font-medium">데이터를 불러오지 못했습니다</p>
      <p className="max-w-sm text-[13px] leading-relaxed text-neutral-500 dark:text-neutral-400">
        잠시 네트워크가 끊겼거나 Supabase가 잠들어 있을 수 있어요. 다시 시도해보고, 계속
        안 되면 Supabase 대시보드에서 프로젝트 상태를 확인하세요.
      </p>
      <div className="mt-1 flex gap-2">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center justify-center rounded-xl bg-neutral-900 px-4 text-sm font-semibold text-white transition active:scale-[0.98] hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900"
        >
          다시 시도
        </button>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center justify-center rounded-xl border border-neutral-200 px-4 text-sm font-medium text-neutral-700 transition active:scale-[0.98] hover:border-neutral-400 dark:border-neutral-700 dark:text-neutral-200"
        >
          홈으로
        </Link>
      </div>
      {error.digest && (
        <p className="mt-1 text-[11px] text-neutral-400">오류 코드: {error.digest}</p>
      )}
    </div>
  );
}
