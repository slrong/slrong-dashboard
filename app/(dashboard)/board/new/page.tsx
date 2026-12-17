import Link from "next/link";
import { createPost, getCategories } from "@/lib/actions/posts";
import { SubmitButton } from "@/components/submit-button";
import { btnPrimary, btnSecondary, cn, inputClass, textareaClass } from "@/components/ui";

export const dynamic = "force-dynamic";

export const metadata = { title: "글쓰기" };

export default async function NewPostPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl font-semibold tracking-tight">글쓰기</h1>
        <Link href="/board" className="inline-flex min-h-11 items-center text-sm text-neutral-500">
          취소
        </Link>
      </div>

      <form action={createPost} className="space-y-3">
        <input
          type="text"
          name="title"
          placeholder="제목"
          aria-label="제목"
          required
          enterKeyHint="next"
          className={cn(inputClass, "font-medium")}
        />
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            name="category"
            placeholder="카테고리"
            aria-label="카테고리"
            defaultValue="일반"
            list="post-categories"
            className={cn(inputClass, "sm:max-w-56")}
          />
          <datalist id="post-categories">
            {categories.map((category) => (
              <option key={category} value={category} />
            ))}
          </datalist>
          <span className="self-center text-xs text-neutral-400">
            예: 일상, 가족, 기록
          </span>
        </div>
        <textarea
          name="content"
          placeholder="내용을 입력하세요"
          aria-label="내용"
          rows={12}
          className={cn(textareaClass, "min-h-[38vh]")}
        />
        <input
          type="file"
          name="images"
          accept="image/*"
          multiple
          aria-label="사진 첨부"
          className="w-full rounded-xl border border-dashed border-neutral-300 px-3 py-3 text-sm text-neutral-500 file:mr-3 file:rounded-lg file:border-0 file:bg-neutral-100 file:px-3 file:py-2 file:text-sm file:font-medium file:text-neutral-700 dark:border-neutral-700 dark:text-neutral-400 dark:file:bg-neutral-800 dark:file:text-neutral-200"
        />
        <div className="sticky bottom-[calc(4.25rem_+_env(safe-area-inset-bottom))] z-10 flex gap-2 rounded-xl bg-neutral-50/90 py-1 backdrop-blur sm:bottom-4 dark:bg-neutral-950/90">
          <SubmitButton
            className={cn(btnPrimary, "flex-1 sm:flex-none sm:px-6")}
            pendingText="등록 중…"
          >
            등록
          </SubmitButton>
          <Link href="/board" className={cn(btnSecondary, "flex-1 sm:flex-none")}>
            취소
          </Link>
        </div>
      </form>
    </div>
  );
}
