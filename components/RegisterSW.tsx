"use client";

import { useEffect } from "react";

/** 브라우저가 이 사이트를 "앱처럼" 설치할 수 있도록 서비스워커를 등록한다. */
export default function RegisterSW() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        /* 등록 실패해도 사이트 자체는 정상 동작해야 함 */
      });
    }
  }, []);

  return null;
}
