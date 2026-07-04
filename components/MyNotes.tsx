"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { fetchMyNotes, saveMyNote, type MarketNote } from "@/lib/notes";

export default function MyNotes() {
  const supabase = createClient();
  const [user, setUser] = useState<User | null>(null);
  const [checkedAuth, setCheckedAuth] = useState(false);
  const [notes, setNotes] = useState<MarketNote[]>([]);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setCheckedAuth(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => sub.subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!user) {
      setNotes([]);
      return;
    }
    setLoading(true);
    fetchMyNotes()
      .then(setNotes)
      .catch(() => setError("메모를 불러오지 못했어요."))
      .finally(() => setLoading(false));
  }, [user]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || !user) return;
    setSaving(true);
    setError(null);
    try {
      const saved = await saveMyNote(input.trim());
      setNotes((prev) => [...prev, saved]);
      setInput("");
    } catch {
      setError("저장에 실패했어요. 다시 시도해 주세요.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="notes">
      <h2 className="section-title">나의 시황 메모</h2>

      {!checkedAuth ? null : !user ? (
        <p className="notes-locked">
          로그인하면 오늘 시황에 대한 나만의 메모를 남길 수 있어요. <a href="/auth">로그인하기</a>
        </p>
      ) : (
        <>
          <form className="notes-form" onSubmit={handleSave}>
            <input
              className="notes-input"
              placeholder="오늘 시황, 어떻게 보이나요?"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={280}
            />
            <button className="notes-save-btn" type="submit" disabled={saving || !input.trim()}>
              {saving ? "저장 중…" : "저장"}
            </button>
          </form>

          {error && <p className="auth-error">{error}</p>}

          {loading ? (
            <p className="notes-empty">불러오는 중…</p>
          ) : notes.length === 0 ? (
            <p className="notes-empty">아직 메모가 없어요. 첫 메모를 남겨보세요!</p>
          ) : (
            <ul className="notes-list">
              {notes.map((n) => (
                <li className="notes-item" key={n.id}>
                  <span className="notes-item-time">
                    {new Date(n.created_at).toLocaleString("ko-KR")}
                  </span>
                  {n.note}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
