"use client";

import { useEffect, useState } from "react";
import { getCurrentSubscription, subscribeToPush, unsubscribeFromPush } from "@/lib/push";

export default function PushToggle() {
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [supported, setSupported] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!("PushManager" in window) || !("serviceWorker" in navigator)) {
      setSupported(false);
      return;
    }
    getCurrentSubscription().then((sub) => setSubscribed(!!sub));
  }, []);

  async function toggle() {
    setLoading(true);
    setError(null);
    try {
      if (subscribed) {
        await unsubscribeFromPush();
        setSubscribed(false);
      } else {
        await subscribeToPush();
        setSubscribed(true);
      }
    } catch {
      setError("알림 설정에 실패했어요. 브라우저 알림 권한을 확인해 주세요.");
    } finally {
      setLoading(false);
    }
  }

  if (!supported) return null;

  return (
    <div className="push-toggle">
      <button className="auth-status-btn" onClick={toggle} disabled={loading} type="button">
        {loading ? "처리 중…" : subscribed ? "🔕 댓글 알림 끄기" : "🔔 댓글 알림 받기"}
      </button>
      {error && <p className="auth-error">{error}</p>}
    </div>
  );
}
