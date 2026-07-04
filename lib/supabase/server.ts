import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/** 서버(Server Component/Route Handler)에서 쓰는 Supabase 클라이언트. */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Server Component에서 호출되면 무시 — 세션 갱신은 middleware가 담당
          }
        },
      },
    }
  );
}
