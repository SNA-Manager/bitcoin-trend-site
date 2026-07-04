import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import webpush from "web-push";

/**
 * 이 라우트만 service_role 키를 쓴다 — "댓글 작성자를 제외한 모든 구독자"를 봐야 하는데,
 * 일반 로그인 세션의 RLS로는 다른 사람의 구독 정보를 볼 수 없기 때문이다.
 * 반드시 서버(API Route)에서만 실행되고, 이 키는 브라우저 번들에 절대 포함되지 않는다.
 */
export async function POST(request: Request) {
  const { content, nickname, authorId } = await request.json();
  if (!content || !authorId) {
    return NextResponse.json({ error: "잘못된 요청이에요." }, { status: 400 });
  }

  const admin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  webpush.setVapidDetails(
    "https://bitcoin-trend-site.vercel.app",
    process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
    process.env.VAPID_PRIVATE_KEY!
  );

  const { data: subs, error } = await admin
    .from("push_subscriptions")
    .select("id, endpoint, p256dh, auth")
    .neq("user_id", authorId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const payload = JSON.stringify({
    title: `${nickname}님의 새 댓글`,
    body: String(content).slice(0, 100),
  });

  await Promise.all(
    (subs ?? []).map(async (sub) => {
      try {
        await webpush.sendNotification(
          { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
          payload
        );
      } catch (err: unknown) {
        const statusCode = (err as { statusCode?: number }).statusCode;
        if (statusCode === 404 || statusCode === 410) {
          // 브라우저가 구독을 스스로 해지한 경우 — 남아있는 기록을 정리한다.
          await admin.from("push_subscriptions").delete().eq("id", sub.id);
        }
      }
    })
  );

  return NextResponse.json({ ok: true, sent: (subs ?? []).length });
}
