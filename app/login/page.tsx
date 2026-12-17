"use client";

import { useActionState } from "react";
import { loginAction } from "./actions";

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginAction, undefined);

  return (
    <div className="flex min-h-dvh items-center justify-center px-5 py-10 pt-[max(2.5rem,env(safe-area-inset-top))] pb-[max(2.5rem,env(safe-area-inset-bottom))]">
      <form
        action={formAction}
        className="w-full max-w-sm rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-800 dark:bg-neutral-900"
      >
        <div className="mb-6 text-center">
          <span className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-2xl bg-neutral-900 text-sm font-bold text-white dark:bg-white dark:text-neutral-950">
            내
          </span>
          <h1 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            내 대시보드
          </h1>
          <p className="mt-1 text-[13px] text-neutral-500 dark:text-neutral-400">
            비밀번호를 입력하면 바로 열립니다
          </p>
        </div>

        <label htmlFor="password" className="sr-only">
          비밀번호
        </label>
        <input
          id="password"
          type="password"
          name="password"
          placeholder="비밀번호"
          autoFocus
          autoComplete="current-password"
          enterKeyHint="go"
          className="min-h-12 w-full rounded-xl border border-neutral-300 bg-transparent px-4 text-base text-neutral-900 outline-none transition focus:border-neutral-500 dark:border-neutral-700 dark:text-neutral-100"
        />
        {state?.error && (
          <p role="alert" className="mt-2 text-sm text-red-500">
            {state.error}
          </p>
        )}
        <button
          type="submit"
          disabled={isPending}
          className="mt-4 min-h-12 w-full rounded-xl bg-neutral-900 font-semibold text-white transition active:scale-[0.99] hover:bg-neutral-700 disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
        >
          {isPending ? "확인 중…" : "입장하기"}
        </button>
      </form>
    </div>
  );
}
