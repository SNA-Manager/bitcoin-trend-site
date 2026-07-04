"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Mode = "login" | "signup";

function koreanError(message: string): string {
  if (message.includes("Invalid login credentials")) return "이메일 또는 비밀번호가 올바르지 않아요.";
  if (message.includes("already registered")) return "이미 가입된 이메일이에요. 로그인해 주세요.";
  if (message.includes("Password should be at least")) return "비밀번호는 6자 이상이어야 해요.";
  if (message.includes("Email not confirmed")) return "이메일 인증이 아직 안 됐어요. 메일함을 확인해 주세요.";
  return `문제가 발생했어요: ${message}`;
}

export default function AuthPage() {
  const router = useRouter();
  const supabase = createClient();

  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [needsConfirm, setNeedsConfirm] = useState(false);
  const [resending, setResending] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("error") === "confirm_failed") {
      setError("인증 링크가 만료됐거나 잘못됐어요. 다시 시도해 주세요.");
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setNeedsConfirm(false);
    setLoading(true);

    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setLoading(false);
      if (error) {
        setError(koreanError(error.message));
        if (error.message.includes("Email not confirmed")) setNeedsConfirm(true);
        return;
      }
      router.push("/");
      router.refresh();
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      setLoading(false);
      if (error) return setError(koreanError(error.message));
      setInfo("가입 확인 메일을 보냈어요. 메일함을 확인해 주세요.");
    }
  }

  async function handleResend() {
    setResending(true);
    setError(null);
    const { error } = await supabase.auth.resend({
      type: "signup",
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    setResending(false);
    if (error) return setError(koreanError(error.message));
    setInfo("인증 메일을 다시 보냈어요.");
  }

  return (
    <main className="page">
      <section className="auth-card">
        <div className="auth-tabs" role="tablist">
          <button
            role="tab"
            className={`auth-tab ${mode === "login" ? "active" : ""}`}
            onClick={() => setMode("login")}
            type="button"
          >
            로그인
          </button>
          <button
            role="tab"
            className={`auth-tab ${mode === "signup" ? "active" : ""}`}
            onClick={() => setMode("signup")}
            type="button"
          >
            회원가입
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="auth-label">
            이메일
            <input
              className="auth-input"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </label>
          <label className="auth-label">
            비밀번호
            <div className="auth-password-row">
              <input
                className="auth-input"
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
              />
              <button
                type="button"
                className="auth-toggle-pw"
                onClick={() => setShowPassword((v) => !v)}
                aria-label="비밀번호 표시 전환"
              >
                {showPassword ? "숨기기" : "보기"}
              </button>
            </div>
          </label>

          {error && <p className="auth-error">{error}</p>}
          {info && <p className="auth-info">{info}</p>}

          {needsConfirm && (
            <button
              type="button"
              className="auth-toggle-pw"
              onClick={handleResend}
              disabled={resending || !email}
            >
              {resending ? "다시 보내는 중…" : "인증 메일 다시 보내기"}
            </button>
          )}

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? "처리 중…" : mode === "login" ? "로그인" : "회원가입"}
          </button>
        </form>
      </section>
    </main>
  );
}
