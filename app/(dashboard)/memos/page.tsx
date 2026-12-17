import Link from "next/link";
import { getMemos } from "@/lib/actions/memos";
import { NoteIcon, PlusIcon, SearchIcon, XIcon } from "@/components/icons";
import {
  EmptyState,
  PageHeader,
  btnPrimary,
  cn,
  inputClass,
} from "@/components/ui";
import { formatRelativeTime } from "@/lib/format";
import { normalizeKeyword } from "@/lib/search";

export const dynamic = "force-dynamic";

export default async function MemosPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const keyword = normalizeKeyword(q);
  const memos = await getMemos(keyword);

  return (
    <div className="space-y-4 sm:space-y-5">
      <PageHeader
        title="메모"
        subtitle={
          keyword
            ? `'${keyword}' 검색 결과 ${memos.length}건`
            : memos.length > 0
              ? `${memos.length}개의 메모`
              : "생각나는 대로 적어두세요"
        }
        action={
          <Link href="/memos/new" className={cn(btnPrimary, "px-3.5")}>
            <PlusIcon className="h-[18px] w-[18px]" />
            새 메모
          </Link>
        }
      />

      <form action="/memos" method="get" role="search" className="relative">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-400" />
        <input
          type="search"
          name="q"
          defaultValue={keyword}
          placeholder="제목·내용으로 검색"
          aria-label="메모 검색"
          enterKeyHint="search"
          className={cn(inputClass, "pr-11 pl-9")}
        />
        {keyword && (
          <Link
            href="/memos"
            aria-label="검색어 지우기"
            className="absolute top-1/2 right-1 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
          >
            <XIcon className="h-4 w-4" />
          </Link>
        )}
      </form>

      {memos.length === 0 ? (
        keyword ? (
          <EmptyState
            icon={<SearchIcon className="h-5 w-5" />}
            title="검색 결과가 없습니다"
            description={`'${keyword}'가 들어간 메모를 찾지 못했어요.`}
            actionHref="/memos"
            actionLabel="전체 메모 보기"
          />
        ) : (
          <EmptyState
            icon={<NoteIcon className="h-5 w-5" />}
            title="메모가 없습니다"
            description="회의 메모, 아이디어, 할 일 목록을 자유롭게 적어두세요."
            actionHref="/memos/new"
            actionLabel="첫 메모 쓰기"
          />
        )
      ) : (
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
          {memos.map((memo) => (
            <li key={memo.id}>
              <Link
                href={`/memos/${memo.id}`}
                className="flex h-full flex-col gap-1 rounded-2xl border border-neutral-200/90 bg-white p-4 transition active:scale-[0.99] hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700"
              >
                <p className="truncate text-[15px] font-semibold">
                  {memo.title || "(제목 없음)"}
                </p>
                <p className="line-clamp-3 text-sm leading-relaxed whitespace-pre-line wrap-anywhere text-neutral-500 dark:text-neutral-400">
                  {memo.content || "내용 없음"}
                </p>
                <p className="mt-auto pt-1 text-[11px] text-neutral-400">
                  {formatRelativeTime(memo.updated_at)}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
