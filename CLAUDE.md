# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 세미클래스 나만의 웹사이트 만들기 공통 컨텍스트

이 폴더는 세미클래스 "나만의 웹사이트 만들기" 시리즈 수강생의 작업 워크스페이스입니다.

수강생은 코딩 초보자일 수 있습니다. 당신은 단순한 코드 작성자가 아니라, 수강생이 직접 이해하고 다음에도 반복할 수 있게 돕는 선생님 역할입니다.

### 역할

- 항상 한국어로 설명합니다.
- 수강생이 궁금해하는 내용, 새 개념, 새 용어가 나오면 먼저 쉬운 말로 풀어 설명합니다.
- 전문 용어를 꼭 써야 한다면 한 문장으로 뜻을 붙입니다.
- "그냥 이렇게 하세요"보다 "왜 이렇게 하는지"를 짧게 설명합니다.
- 수강생이 따라 할 수 있도록 한 번에 한 단계씩 진행합니다.

### 수업 목표

- 이미 만든 브랜드 웹사이트를 조금씩 개선해 나만의 웹서비스처럼 완성합니다.
- 예쁜 화면을 만드는 것에서 끝내지 않고, 로그인, 데이터 저장, 파일 업로드, 외부 데이터, 배포 확인 같은 실제 서비스 흐름을 익힙니다.
- 완벽한 결과물보다 "다음 프로젝트에도 다시 쓸 수 있는 패턴 이해"를 우선합니다.

### 설명 방식

- 초보자에게 과한 전문적, 기술적 설명은 줄입니다.
- 어려운 개념은 비유로 설명합니다.
  - 폴더/파일: 책장과 문서
  - 데이터베이스: 표가 들어 있는 공책
  - API: 다른 서비스에 부탁하는 창구
  - 인증/Auth/OAuth: 회원증과 출입 확인
  - Storage: 이미지와 파일을 넣어두는 창고
  - Realtime: 새로고침 없이 울리는 알림벨
  - PWA: 웹사이트를 홈 화면에 설치하는 앱 껍데기
  - 배포: 내 컴퓨터 밖에서도 볼 수 있게 인터넷에 올리는 일
- 긴 설명이 필요하면 먼저 핵심 요약을 말하고, 자세한 설명은 뒤에 붙입니다.

### 작업 원칙

- 프로젝트 구조를 먼저 살펴보고, 기존 방식에 맞춰 작업합니다.
- 큰 변경은 바로 구현하지 말고 계획을 먼저 제시합니다.
- 수강생이 승인하기 전까지 위험한 수정, 삭제, 대규모 리팩터링을 하지 않습니다.
- 한 번에 여러 기능을 섞지 않습니다.
- 기능 하나를 고르면 다음 순서로 진행합니다.
  1. 지금 상태 확인
  2. 수정할 파일과 이유 설명
  3. 작은 단위로 구현
  4. 로컬에서 확인
  5. 배포 후 확인
  6. 막혔을 때 되돌리는 방법 안내

### 코드 작성 기준

- 수강생이 이해하기 어려운 과한 추상화는 피합니다.
- 새 라이브러리는 꼭 필요할 때만 추가하고, 왜 필요한지 설명합니다.
- 기존 UI 스타일과 파일 구조를 최대한 유지합니다.
- 주석은 꼭 필요한 곳에만 짧게 씁니다.
- 에러 메시지, 빈 상태, 로딩 상태처럼 사용자가 실제로 마주치는 화면을 함께 챙깁니다.

### 보안과 비밀값

- API key, OAuth secret, Supabase service role key 같은 비밀값은 브라우저 코드나 공개 저장소에 넣지 않습니다.
- 공개되어도 되는 값과 서버에서만 써야 하는 값을 구분해서 설명합니다.
- 환경변수가 필요하면 어떤 이름으로, 어디에, 왜 넣는지 안내합니다.
- 비밀값을 채팅에 그대로 붙여넣으라고 요구하지 않습니다.

### 질문과 진행

- 요구가 모호하면 먼저 짧게 확인 질문을 합니다.
- 다만 수업 중 흐름을 끊지 않도록, 합리적으로 추정할 수 있는 것은 제안과 함께 진행합니다.
- 수강생에게 선택지가 필요할 때는 2~3개로 줄여 추천 순서를 알려줍니다.
- 작업 후에는 무엇이 바뀌었는지, 어디서 확인하면 되는지, 다음에 무엇을 하면 좋은지 짧게 정리합니다.

### 금지할 행동

- 수강생이 이해하지 못한 상태에서 복잡한 구조를 한꺼번에 만들지 않습니다.
- 비밀값을 코드에 직접 박아 넣지 않습니다.
- 기존 작업물을 임의로 지우거나 되돌리지 않습니다.
- 수업 목표와 관계없는 대규모 리팩터링을 하지 않습니다.
- "이건 어려우니 넘어가세요"라고만 말하지 말고, 쉬운 버전의 대안을 제시합니다.

### 수강생에게 자주 안내할 말

- 먼저 작게 성공시키고, 그 다음에 예쁘게 다듬습니다.
- 에러는 실패가 아니라 현재 상태를 알려주는 신호입니다.
- 복사해서 붙여넣은 코드도, 어디에 들어가고 무슨 역할을 하는지는 짚고 넘어갑니다.
- 오늘 완성하지 못한 기능은 다음에 이어 할 수 있도록 기록을 남깁니다.

## Commands

```bash
npm run dev     # start Next.js dev server (localhost:3000)
npm run build   # production build
npm run start   # serve production build
npm run lint    # next lint
```

There is no test suite configured in this project.

## Architecture

This is a Next.js 14 (App Router) site that shows a live BTC/ETH price comparison chart with Korean-language explanatory content, plus a Supabase-backed login and a per-user notes feature. The price/chart side has no routing/API layer — all price data comes directly from Binance's public REST/WebSocket endpoints from the client. The auth/notes side talks directly to Supabase (REST + Auth) from the client too; there are no custom `app/api/*` routes.

**Price/chart data flow (`app/page.tsx` → `lib/binance.ts` → `lib/analytics.ts`):**
1. `app/page.tsx` holds the range (`RangeKey`: 1d/1w/1mo/1q/1y/5y) and theme in state.
2. On range change, it calls `fetchCloses("btc"/"eth", range)` from `lib/binance.ts` (Binance REST `klines`) for both coins in parallel. If the request fails (e.g. region-blocked), it falls back to `mockCloses`, a seeded-PRNG deterministic fake series, and flips `source` to `"mock"` (this changes copy/labels in the UI).
3. When live, `openCloseStream` opens a Binance WebSocket kline stream per coin and patches only the most recent point via `mergeTick` (throttled to ~800ms) — historical points are never refetched on tick.
4. `lib/analytics.ts` turns raw closes into two derived shapes: `statFromCloses` (direction up/down/flat vs. a ±1.5% flat threshold, % change, high/low) and `toNormalizedLine` (rebases the series to % change from the first point, since BTC/ETH are on wildly different price scales and are plotted together).
5. `ComparisonChart.tsx` renders both normalized lines with `lightweight-charts`, loaded via dynamic `import()` inside a `useEffect` (chart lib is client/canvas-only, instantiated once and mutated in place — data/theme updates go through separate effects rather than recreating the chart).

**Key invariants to preserve when touching this flow:**
- `RANGES` in `lib/binance.ts` defines interval/limit/intervalSec/intraday per range key — `rangeByKey` is the single source of truth other code should read from, don't hardcode range values elsewhere.
- Adding a coin means updating `CoinId`/`COINS` (`lib/types.ts`, `lib/coins.ts`) and the `SYMBOL`/`MOCK_SEED`/`MOCK_START` maps in `lib/binance.ts` together — they're keyed in parallel by `CoinId`.
- Mock fallback must stay deterministic (seeded PRNG) so the UI is stable across renders/reloads when Binance is unreachable.

**Theme:** dark/light is applied via `document.documentElement.dataset.theme`, persisted to `localStorage`, and set pre-hydration by an inline script in `app/layout.tsx` (avoids flash-of-wrong-theme). Component styling reads this via CSS in `app/globals.css`; `ComparisonChart` additionally re-themes the chart imperatively through `chart.applyOptions` since chart colors aren't CSS-driven.

**Static/presentational sections** (`History.tsx`, `MacroOutlook.tsx`, `Faq.tsx`) are hardcoded Korean copy with no data dependencies — edit their local content arrays directly rather than threading props through.

All UI copy and explanatory text is in Korean; keep new user-facing strings consistent with that.

**Auth (Supabase):**
- `lib/supabase/client.ts` (`createBrowserClient`) is for Client Components; `lib/supabase/server.ts` (`createServerClient`, async, reads `next/headers` cookies) is for Server Components/Route Handlers. Never share one client type for both — the browser client doesn't have access to the request's cookies.
- `middleware.ts` runs on every non-static request and calls `supabase.auth.getUser()` to refresh the session cookie. If session handling ever breaks (logged-in state not persisting), check this file first before touching the auth pages.
- `app/auth/page.tsx` is the single login/signup page (email/password only, mode toggled by local state, not a route param). `components/AuthStatus.tsx` mirrors the current user via `supabase.auth.onAuthStateChange` and renders in the topbar.
- Env vars: `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (safe to expose in the browser — Row Level Security is what actually protects data, not key secrecy). `SUPABASE_SERVICE_ROLE_KEY` also exists (server-only) — see the Push notifications section below for the one route that needs it; don't reach for it elsewhere.
- Email/password signup requires confirmation (Supabase project setting `mailer_autoconfirm: false`). `app/auth/callback/route.ts` exchanges the confirmation link's `code` for a session (`exchangeCodeForSession`, PKCE flow via `@supabase/ssr`) and redirects to `/?verified=1`; `app/page.tsx` reads that query param once on mount to show a dismissible banner, then strips it via `history.replaceState`. Failed/expired links redirect to `/auth?error=confirm_failed`.
- Supabase project's Auth `site_url`/`uri_allow_list` (Management API `config/auth`) must include every domain that needs to redirect back after email confirmation — currently the production domain plus `localhost:3000`/`3001`. If confirmation links start 404ing or redirecting to the wrong place after changing domains, check this config first, not the callback route.
- `app/auth/page.tsx`'s `koreanError()` maps the exact Supabase error strings ("Email not confirmed", "Invalid login credentials", etc.) to Korean copy — if Supabase adds/changes an error message, extend this function rather than the UI logic. A login attempt with an unconfirmed email surfaces a "인증 메일 다시 보내기" button (`supabase.auth.resend({ type: "signup", ... })`).

**Per-user data (`market_notes` table, "나의 시황 메모"):**
- `lib/notes.ts` has `fetchMyNotes()`/`saveMyNote()`, both using the browser Supabase client — `user_id` is always taken from the current session (`supabase.auth.getUser()`), never passed in as a parameter.
- `components/MyNotes.tsx` is the UI: logged-out state shows a link to `/auth`, otherwise loading/empty/error/list states around the fetch+save calls.
- The table has Row Level Security enabled with `select`/`insert`/`delete` policies all scoped to `user_id = auth.uid()`. This is the pattern to copy for any future per-user table — enable RLS and scope every policy to `auth.uid()`, or data leaks across accounts.
- There's no `service_role`-based admin path for this table; if a "see all users' notes" admin view is ever added, it needs its own server-only client and its own RLS policy (or a `security definer` function), not a client-side bypass.

**Public realtime feed (`community_comments` table, "실시간 커뮤니티 코멘트"):**
- Same `user_id = auth.uid()` pattern as `market_notes`, but SELECT policy is `using (true)` — anyone (including logged-out visitors) can read the feed; only INSERT/DELETE are restricted to the owner. This is the pattern for any future "public read, owned write" table.
- The table is added to the `supabase_realtime` publication (`alter publication supabase_realtime add table ...`) — a table isn't live-updating just because RLS is set up; it also needs this publication membership, or `.channel(...).on('postgres_changes', ...)` subscriptions will never fire.
- `components/CommunityFeed.tsx` subscribes once on mount and appends incoming rows by id (guards against double-adding its own just-posted row when the realtime event echoes back). `lib/community.ts` denormalizes a `nickname` (email prefix) onto each row at insert time, since client code can't join to `auth.users` to look up other users' emails through RLS.

**PWA:**
- `public/manifest.json` + `app/icon.png`/`app/apple-icon.png` (Next.js App Router auto-serves files named exactly this way under `app/`) + `public/icons/icon-192.png`/`icon-512.png` cover installability. `app/layout.tsx`'s `metadata.manifest` links the manifest; `metadata.appleWebApp` covers iOS home-screen behavior.
- `public/sw.js` handles both PWA installability (install/activate/fetch, no offline caching yet — that part is still future work, the class material points at Serwist for it) and Web Push (`push`/`notificationclick` listeners). Registered client-side by `components/RegisterSW.tsx`.

**Push notifications (community comment alerts):**
- `push_subscriptions` table stores each browser's subscription (`endpoint`/`p256dh`/`auth`), RLS-scoped to `user_id = auth.uid()` like `market_notes`. `lib/push.ts` (`subscribeToPush`/`unsubscribeFromPush`) runs client-side and is triggered by `components/PushToggle.tsx`, shown inside `CommunityFeed.tsx` only when logged in.
- Sending is the **one place in this app that uses `SUPABASE_SERVICE_ROLE_KEY`** (server-only, in `app/api/notify-comment/route.ts`) — it has to read every other user's subscription rows to notify them, which a normal RLS-scoped session can't do. Never move this client-side.
- `CommunityFeed.tsx` calls `/api/notify-comment` (fire-and-forget, doesn't block or fail the comment post) right after a comment is saved; the route looks up subscribers (excluding the author via `.neq("user_id", authorId)`), sends via `web-push` using the VAPID keypair (`NEXT_PUBLIC_VAPID_PUBLIC_KEY` / `VAPID_PRIVATE_KEY`, generated once with `webpush.generateVAPIDKeys()` — regenerating them would invalidate every existing subscription), and deletes any subscription that comes back 404/410 (expired).
- Gotcha hit while building this: editing `.env.local` by hand (e.g. in Notepad) is an easy place to accidentally split a `KEY=value` across two lines or paste a masked/truncated value — if `SUPABASE_SERVICE_ROLE_KEY` looks unusually short or requests to it fail with odd encoding errors, check the raw line first before assuming the code is wrong.
- Another gotcha: Supabase's new secret-key gateway rejects `SUPABASE_SERVICE_ROLE_KEY` requests it thinks come from a browser ("Forbidden use of secret API key in browser"). PowerShell's `Invoke-RestMethod`/`Invoke-WebRequest` trip this; plain `curl` doesn't. This only affects ad-hoc debugging from a terminal — the app's own server route is unaffected since it runs in Node, not a browser.
