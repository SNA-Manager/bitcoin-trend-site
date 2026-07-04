import { createClient } from "./supabase/client";

export interface MarketNote {
  id: string;
  note: string;
  created_at: string;
}

/** 로그인한 사용자의 메모만 오래된 순으로 최근 50개 가져온다 (RLS가 다른 사람 메모를 걸러줌). */
export async function fetchMyNotes(): Promise<MarketNote[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("market_notes")
    .select("id, note, created_at")
    .order("created_at", { ascending: true })
    .limit(50);
  if (error) throw error;
  return data ?? [];
}

/** user_id는 항상 현재 로그인 세션에서 가져온다 (파라미터로 받지 않음). */
export async function saveMyNote(note: string): Promise<MarketNote> {
  const supabase = createClient();
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;
  if (!user) throw new Error("로그인이 필요해요.");

  const { data, error } = await supabase
    .from("market_notes")
    .insert({ user_id: user.id, note })
    .select("id, note, created_at")
    .single();
  if (error) throw error;
  return data;
}
