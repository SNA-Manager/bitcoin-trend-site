"use client";

import { useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { fetchComments, postComment, type CommunityComment } from "@/lib/community";
import PushToggle from "@/components/PushToggle";

export default function CommunityFeed() {
  const supabase = createClient();
  const [user, setUser] = useState<User | null>(null);
  const [comments, setComments] = useState<CommunityComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [input, setInput] = useState("");
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => sub.subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 처음 화면을 열 때 최근 코멘트를 불러온다.
  useEffect(() => {
    fetchComments()
      .then(setComments)
      .catch(() => setError("코멘트를 불러오지 못했어요."))
      .finally(() => setLoading(false));
  }, []);

  // 알림벨처럼, 새 코멘트가 DB에 들어오면 새로고침 없이 목록에 바로 추가한다.
  useEffect(() => {
    const channel = supabase
      .channel("community_comments-changes")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "community_comments" },
        (payload) => {
          const row = payload.new as CommunityComment;
          setComments((prev) => (prev.some((c) => c.id === row.id) ? prev : [...prev, row]));
        }
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ block: "nearest" });
  }, [comments.length]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || !user) return;
    setPosting(true);
    setError(null);
    try {
      const saved = await postComment(input.trim());
      setInput("");
      // 실시간 구독이 곧 이 코멘트를 다시 내려주지만, 지연 없이 바로 보여주기 위해 낙관적으로는 추가하지 않는다.
      // (구독이 몇백ms 안에 도착하므로 별도 처리 없이도 자연스럽다.)

      // 알림 발송은 실패해도 댓글 작성 자체를 막지 않는다.
      fetch("/api/notify-comment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: saved.content, nickname: saved.nickname, authorId: user.id }),
      }).catch(() => {});
    } catch {
      setError("전송에 실패했어요. 다시 시도해 주세요.");
    } finally {
      setPosting(false);
    }
  }

  return (
    <section className="community">
      <h2 className="section-title">
        실시간 커뮤니티 코멘트 <span className="live-dot" />
      </h2>
      <p className="community-sub">다른 사람들이 지금 이 시황을 어떻게 보는지 실시간으로 볼 수 있어요.</p>

      {loading ? (
        <p className="notes-empty">불러오는 중…</p>
      ) : comments.length === 0 ? (
        <p className="notes-empty">아직 코멘트가 없어요. 첫 댓글을 남겨보세요!</p>
      ) : (
        <ul className="community-list">
          {comments.map((c) => (
            <li className="community-item" key={c.id}>
              <span className="community-nickname">{c.nickname}</span>
              <span className="community-content">{c.content}</span>
              <span className="community-time">
                {new Date(c.created_at).toLocaleString("ko-KR")}
              </span>
            </li>
          ))}
          <div ref={listEndRef} />
        </ul>
      )}

      {error && <p className="auth-error">{error}</p>}

      {user ? (
        <>
          <PushToggle />
          <form className="notes-form" onSubmit={handleSubmit}>
          <input
            className="notes-input"
            placeholder="지금 시황에 대해 한마디 남겨보세요"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={140}
          />
          <button className="notes-save-btn" type="submit" disabled={posting || !input.trim()}>
            {posting ? "전송 중…" : "전송"}
          </button>
          </form>
        </>
      ) : (
        <p className="notes-locked">
          로그인하면 댓글을 남길 수 있어요. <a href="/auth">로그인하기</a>
        </p>
      )}
    </section>
  );
}
