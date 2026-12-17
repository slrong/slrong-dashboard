import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteMemo, getMemo, updateMemo } from "@/lib/actions/memos";
import { ConfirmSubmitButton, SubmitButton } from "@/components/submit-button";
import { ChevronLeftIcon, TrashIcon } from "@/components/icons";
import {
  btnPrimary,
  btnSecondary,
  cn,
  inputClass,
  textareaClass,
} from "@/components/ui";
import { formatRelativeTime } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function MemoDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const memo = await getMemo(id);

  if (!memo) notFound();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/memos"
          className="inline-flex min-h-11 items-center gap-0.5 text-sm text-neutral-500 dark:text-neutral-400"
        >
          <ChevronLeftIcon className="h-4 w-4" />
          메모
        </Link>
        <span className="text-[11px] text-neutral-400">
          {formatRelativeTime(memo.updated_at)} 수정
        </span>
      </div>

      <form action={updateMemo} className="space-y-3">
        <input type="hidden" name="id" value={memo.id} />
        <input
          type="text"
          name="title"
          defaultValue={memo.title}
          placeholder="제목"
          aria-label="메모 제목"
          className={cn(inputClass, "font-medium")}
        />
        <textarea
          name="content"
          defaultValue={memo.content}
          aria-label="메모 내용"
          rows={16}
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
            목록
          </Link>
        </div>
      </form>

      <form action={deleteMemo} className="pt-1">
        <input type="hidden" name="id" value={memo.id} />
        <ConfirmSubmitButton
          message="이 메모를 삭제할까요? 되돌릴 수 없습니다."
          className="inline-flex min-h-11 items-center gap-1.5 text-sm text-neutral-400 transition hover:text-red-500"
        >
          <TrashIcon className="h-4 w-4" />이 메모 삭제
        </ConfirmSubmitButton>
      </form>
    </div>
  );
}
