import Link from "next/link";
import { notFound } from "next/navigation";
import { deletePost, getCategories, getPost, updatePost } from "@/lib/actions/posts";
import { ConfirmSubmitButton, SubmitButton } from "@/components/submit-button";
import { ChevronLeftIcon, TrashIcon } from "@/components/icons";
import {
  btnPrimary,
  btnSecondary,
  cn,
  inputClass,
  textareaClass,
} from "@/components/ui";
import { formatDateLabel, formatRelativeTime } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [post, categories] = await Promise.all([getPost(id), getCategories()]);

  if (!post) notFound();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/board"
          className="inline-flex min-h-11 items-center gap-0.5 text-sm text-neutral-500 dark:text-neutral-400"
        >
          <ChevronLeftIcon className="h-4 w-4" />
          게시판
        </Link>
        <span className="text-[11px] text-neutral-400">
          {formatDateLabel(post.created_at)} · {formatRelativeTime(post.updated_at)} 수정
        </span>
      </div>

      <form action={updatePost} className="space-y-3">
        <input type="hidden" name="id" value={post.id} />
        {post.images.map((path) => (
          <input key={path} type="hidden" name="existing_images" value={path} />
        ))}

        <input
          type="text"
          name="title"
          defaultValue={post.title}
          aria-label="제목"
          required
          className={cn(inputClass, "font-medium")}
        />
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            name="category"
            defaultValue={post.category}
            aria-label="카테고리"
            list="post-categories"
            className={cn(inputClass, "sm:max-w-56")}
          />
          <datalist id="post-categories">
            {categories.map((category) => (
              <option key={category} value={category} />
            ))}
          </datalist>
        </div>

        {post.imageUrls.length > 0 && (
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {post.imageUrls.map((url) => (
              <li key={url}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={url}
                  alt=""
                  className="aspect-square w-full rounded-xl bg-neutral-100 object-cover dark:bg-neutral-800"
                />
              </li>
            ))}
          </ul>
        )}

        <textarea
          name="content"
          defaultValue={post.content}
          aria-label="내용"
          rows={14}
          className={cn(textareaClass, "min-h-[40vh]")}
        />
        <input
          type="file"
          name="images"
          accept="image/*"
          multiple
          aria-label="사진 추가"
          className="w-full rounded-xl border border-dashed border-neutral-300 px-3 py-3 text-sm text-neutral-500 file:mr-3 file:rounded-lg file:border-0 file:bg-neutral-100 file:px-3 file:py-2 file:text-sm file:font-medium file:text-neutral-700 dark:border-neutral-700 dark:text-neutral-400 dark:file:bg-neutral-800 dark:file:text-neutral-200"
        />
        <div className="sticky bottom-[calc(4.25rem_+_env(safe-area-inset-bottom))] z-10 flex gap-2 rounded-xl bg-neutral-50/90 py-1 backdrop-blur sm:bottom-4 dark:bg-neutral-950/90">
          <SubmitButton
            className={cn(btnPrimary, "flex-1 sm:flex-none sm:px-6")}
            pendingText="저장 중…"
          >
            저장
          </SubmitButton>
          <Link href="/board" className={cn(btnSecondary, "flex-1 sm:flex-none")}>
            목록
          </Link>
        </div>
      </form>

      <form action={deletePost} className="pt-1">
        <input type="hidden" name="id" value={post.id} />
        <ConfirmSubmitButton
          message="이 글을 삭제할까요? 첨부한 사진도 함께 지워집니다."
          className="inline-flex min-h-11 items-center gap-1.5 text-sm text-neutral-400 transition hover:text-red-500"
        >
          <TrashIcon className="h-4 w-4" />이 글 삭제
        </ConfirmSubmitButton>
      </form>
    </div>
  );
}
