import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * Supabase 무료 프로젝트가 "약 1주 미사용"으로 일시정지되는 것을 막기 위한 keepalive.
 * Vercel Cron(vercel.json)이 하루 1회 호출하고, 아주 가벼운 읽기 쿼리 한 번만 실행한다.
 *
 * CRON_SECRET 환경변수를 설정하면 Vercel이 Authorization: Bearer <CRON_SECRET> 헤더를
 * 자동으로 붙여 호출한다. 설정했다면 그 값과 일치할 때만 실행한다(외부에서 마구 호출하는 것 방지).
 */
export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret) {
    const authHeader = request.headers.get("authorization");
    if (authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json(
        { ok: false, error: "unauthorized" },
        { status: 401, headers: { "cache-control": "no-store" } }
      );
    }
  }

  const timestamp = new Date().toISOString();

  try {
    const supabase = getSupabaseServerClient();
    const { error } = await supabase.from("todos").select("id").limit(1);

    if (error) throw error;

    return NextResponse.json(
      { ok: true, timestamp },
      { headers: { "cache-control": "no-store" } }
    );
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        timestamp,
        error: error instanceof Error ? error.message : "unknown error",
      },
      { status: 500, headers: { "cache-control": "no-store" } }
    );
  }
}
