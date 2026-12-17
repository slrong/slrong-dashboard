import Link from "next/link";

export default function DashboardNotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-neutral-300 px-6 py-12 text-center dark:border-neutral-700">
      <p className="text-sm font-medium">찾을 수 없는 페이지입니다</p>
      <p className="text-[13px] text-neutral-500 dark:text-neutral-400">
        주소가 바뀌었거나 삭제된 항목일 수 있어요.
      </p>
      <Link
        href="/"
        className="mt-2 inline-flex min-h-11 items-center justify-center rounded-xl bg-neutral-900 px-4 text-sm font-semibold text-white transition active:scale-[0.98] hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900"
      >
        홈으로
      </Link>
    </div>
  );
}
