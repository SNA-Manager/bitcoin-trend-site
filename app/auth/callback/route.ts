import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/** 이메일 인증 링크(또는 소셜 로그인)를 누르면 이 라우트로 돌아와 세션을 만든다. */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}?verified=1`);
    }
  }

  return NextResponse.redirect(`${origin}/auth?error=confirm_failed`);
}
