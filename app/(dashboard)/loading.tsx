export default function DashboardLoading() {
  return (
    <div className="animate-pulse space-y-4 sm:space-y-5" aria-busy="true" aria-live="polite">
      <div className="space-y-2">
        <div className="h-3 w-24 rounded-full bg-neutral-200 dark:bg-neutral-800" />
        <div className="h-6 w-44 rounded-lg bg-neutral-200 dark:bg-neutral-800" />
      </div>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className="h-20 rounded-2xl border border-neutral-200/90 bg-white dark:border-neutral-800 dark:bg-neutral-900"
          />
        ))}
      </div>
      <div className="h-16 rounded-2xl border border-neutral-200/90 bg-white dark:border-neutral-800 dark:bg-neutral-900" />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        {[0, 1, 2, 3].map((index) => (
          <div
            key={index}
            className="h-36 rounded-2xl border border-neutral-200/90 bg-white dark:border-neutral-800 dark:bg-neutral-900"
          />
        ))}
      </div>
      <span className="sr-only">불러오는 중입니다</span>
    </div>
  );
}
