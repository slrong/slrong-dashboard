"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { cn } from "@/components/ui";

/**
 * 서버 액션 폼 안에서 쓰는 제출 버튼.
 * 전송 중에는 비활성화하고 문구를 바꿔 중복 전송을 막는다.
 */
export function SubmitButton({
  children,
  pendingText = "처리 중…",
  className,
  ariaLabel,
  title,
}: {
  children: ReactNode;
  pendingText?: string;
  className?: string;
  ariaLabel?: string;
  title?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-label={ariaLabel}
      title={title}
      aria-busy={pending}
      className={cn("disabled:opacity-60", className)}
    >
      {pending ? pendingText : children}
    </button>
  );
}

/** 되돌릴 수 없는 동작(삭제 등) 앞에 한 번 확인을 받는 제출 버튼 */
export function ConfirmSubmitButton({
  children,
  message,
  className,
  ariaLabel,
}: {
  children: ReactNode;
  message: string;
  className?: string;
  ariaLabel?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-label={ariaLabel}
      className={cn("disabled:opacity-60", className)}
      onClick={(event) => {
        if (!window.confirm(message)) {
          event.preventDefault();
        }
      }}
    >
      {children}
    </button>
  );
}
