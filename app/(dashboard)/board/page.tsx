import Link from "next/link";
import { getCategories, getPosts } from "@/lib/actions/posts";
import { BoardIcon, PlusIcon, SearchIcon, XIcon } from "@/components/icons";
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

function buildHref(params: { category?: string; q?: string }) {
  const search = new URLSearchParams();
  if (params.category && params.category !== "전체") {
    search.set("category", params.category);
  }
  if (params.q) search.set("q", params.q);
  const query = search.toString();
  return query ? `/board?${query}` : "/board";
}

export default async function BoardPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;
  const activeCategory = category || "전체";
  const keyword = normalizeKeyword(q);

  const [posts, categories] = await Promise.all([
    getPosts(activeCategory, keyword),
    getCategories(),
  ]);
  const tabs = ["전체", ...categories];

  return (
    <div className="space-y-4 sm:space-y-5">
      <PageHeader
        title="게시판"
        subtitle={
          keyword || activeCategory !== "전체"
            ? `${[activeCategory !== "전체" ? activeCategory : null, keyword ? `'${keyword}'` : null]
                .filter(Boolean)
                .join(" · ")} 결과 ${posts.length}건`
            : posts.length > 0
              ? `${posts.length}개의 기록`
              : "일상과 기록을 남겨보세요"
        }
        action={
          <Link href="/board/new" className={cn(btnPrimary, "px-3.5")}>
            <PlusIcon className="h-[18px] w-[18px]" />
            글쓰기
          </Link>
        }
      />

      <form action="/board" method="get" role="search" className="relative">
        {activeCategory !== "전체" && (
          <input type="hidden" name="category" value={activeCategory} />
        )}
        <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-400" />
        <input
          type="search"
          name="q"
          defaultValue={keyword}
          placeholder="제목·내용으로 검색"
          aria-label="게시글 검색"
          enterKeyHint="search"
          className={cn(inputClass, "pr-11 pl-9")}
        />
        {keyword && (
          <Link
            href={buildHref({ category: activeCategory })}
            aria-label="검색어 지우기"
            className="absolute top-1/2 right-1 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
          >
            <XIcon className="h-4 w-4" />
          </Link>
        )}
      </form>

      <div
        className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
        role="tablist"
        aria-label="카테고리"
      >
        {tabs.map((tab) => {
          const active = activeCategory === tab;
          return (
            <Link
              key={tab}
              href={buildHref({ category: tab, q: keyword })}
              role="tab"
              aria-selected={active}
              className={cn(
                "inline-flex min-h-9 shrink-0 items-center rounded-full px-3.5 text-[13px] font-medium transition",
                active
                  ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
              )}
            >
              {tab}
            </Link>
          );
        })}
      </div>

      {posts.length === 0 ? (
        keyword || activeCategory !== "전체" ? (
          <EmptyState
            icon={<SearchIcon className="h-5 w-5" />}
            title="조건에 맞는 글이 없습니다"
            description={
              keyword ? `'${keyword}'가 들어간 글을 찾지 못했어요.` : "다른 카테고리를 골라보세요."
            }
            actionHref="/board"
            actionLabel="전체 글 보기"
          />
        ) : (
          <EmptyState
            icon={<BoardIcon className="h-5 w-5" />}
            title="게시글이 없습니다"
            description="사진과 함께 그날의 기록을 남겨보세요."
            actionHref="/board/new"
            actionLabel="첫 글 쓰기"
          />
        )
      ) : (
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
          {posts.map((post) => (
            <li key={post.id}>
              <Link
                href={`/board/${post.id}`}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200/90 bg-white transition active:scale-[0.99] hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700"
              >
                {post.imageUrls[0] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={post.imageUrls[0]}
                    alt=""
                    loading="lazy"
                    className="aspect-[16/9] w-full bg-neutral-100 object-cover dark:bg-neutral-800"
                  />
                )}
                <div className="flex min-w-0 flex-1 flex-col gap-1 p-4">
                  <div className="flex min-w-0 items-center gap-2 text-[11px] text-neutral-400">
                    <span className="truncate">{post.category}</span>
                    <span>·</span>
                    <span className="shrink-0">{formatRelativeTime(post.created_at)}</span>
                    {post.images.length > 1 && (
                      <span className="ml-auto shrink-0">사진 {post.images.length}</span>
                    )}
                  </div>
                  <p className="truncate text-[15px] font-semibold">{post.title}</p>
                  <p className="line-clamp-2 text-sm leading-relaxed whitespace-pre-line wrap-anywhere text-neutral-500 dark:text-neutral-400">
                    {post.content}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
