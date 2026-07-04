import { createClient } from "./supabase/client";

export interface CommunityComment {
  id: string;
  nickname: string;
  content: string;
  created_at: string;
}

/** 최근 코멘트 50개를 오래된 순으로 가져온다. 로그인 여부와 상관없이 누구나 볼 수 있다. */
export async function fetchComments(): Promise<CommunityComment[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("community_comments")
    .select("id, nickname, content, created_at")
    .order("created_at", { ascending: true })
    .limit(50);
  if (error) throw error;
  return data ?? [];
}

/** 로그인한 사용자만 작성 가능. user_id는 항상 현재 세션에서 가져온다. */
export async function postComment(content: string): Promise<CommunityComment> {
  const supabase = createClient();
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;
  if (!user) throw new Error("로그인이 필요해요.");

  const nickname = user.email?.split("@")[0] ?? "익명";

  const { data, error } = await supabase
    .from("community_comments")
    .insert({ user_id: user.id, nickname, content })
    .select("id, nickname, content, created_at")
    .single();
  if (error) throw error;
  return data;
}
