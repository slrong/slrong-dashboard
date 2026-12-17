import Link from "next/link";
import { createMemo } from "@/lib/actions/memos";
import { SubmitButton } from "@/components/submit-button";
import { btnPrimary, btnSecondary, cn, inputClass, textareaClass } from "@/components/ui";

export const metadata = { title: "새 메모" };

export default function NewMemoPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl font-semibold tracking-tight">새 메모</h1>
        <Link href="/memos" className="inline-flex min-h-11 items-center text-sm text-neutral-500">
          취소
        </Link>
      </div>

      <form action={createMemo} className="space-y-3">
        <input
          type="text"
          name="title"
          placeholder="제목"
          aria-label="메모 제목"
          enterKeyHint="next"
          className={cn(inputClass, "font-medium")}
        />
        <textarea
          name="content"
          placeholder="내용을 입력하세요"
          aria-label="메모 내용"
          rows={14}
          className={cn(textareaClass, "min-h-[45vh]")}
        />
        <div className="sticky bottom-[calc(4.25rem_+_env(safe-area-inset-bottom))] z-10 flex gap-2 rounded-xl bg-neutral-50/90 py-1 backdrop-blur sm:bottom-4 dark:bg-neutral-950/90">
          <SubmitButton
            className={cn(btnPrimary, "flex-1 sm:flex-none sm:px-6")}
            pendingText="저장 중…"
          >
            저장
          </SubmitButton>
          <Link href="/memos" className={cn(btnSecondary, "flex-1 sm:flex-none")}>
            취소
          </Link>
        </div>
      </form>
    </div>
  );
}
