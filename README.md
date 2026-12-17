# 개인 대시보드

혼자 쓰는 비공개 대시보드. 할일/메모/게시판(일기)/구글 캘린더 연동을 제공한다.
기획/설계 문서는 [docs/](docs/) 참고.

## 기능

- **홈**: 남은 할일·오늘 일정·메모 요약, 빠른 할일 추가/완료 체크, 오늘·다가오는 일정, 최근 메모/게시글
- **할일**: 추가·완료 토글·삭제, 전체/진행중/완료 필터, 완료 항목 한 번에 정리
- **메모**: 목록·작성·수정·삭제, 제목/내용 키워드 검색
- **게시판**: 카테고리 필터, 키워드 검색, 이미지 첨부, 작성·수정·삭제
- **일정**: 구글 캘린더 ICS를 읽어 월간 달력 + 날짜별/다가오는 일정 표시 (읽기 전용)
- **모바일**: 하단 고정 탭바, 한 손 조작용 44px 터치 영역, safe-area 대응, 홈 화면에 추가하면 앱처럼 실행

## 1. Supabase 프로젝트 준비
1. https://supabase.com 가입 → New Project 생성 (리전은 Northeast Asia/Seoul 권장)
2. 프로젝트 대시보드 > SQL Editor 에서 [supabase/schema.sql](supabase/schema.sql) 내용을 그대로 실행
   - Storage > New bucket 에서 `post-images` 버킷을 private으로 별도 생성 (SQL로는 생성되지 않음)
3. 프로젝트 Settings > Data API 에서 `Project URL` 확인 → `SUPABASE_URL`
4. 프로젝트 Settings > API Keys 에서 `service_role` 키 확인 → `SUPABASE_SERVICE_ROLE_KEY` (절대 외부 노출 금지)

## 2. 로컬 환경변수 설정
```bash
cp .env.local.example .env.local
node scripts/hash-password.mjs "원하는비밀번호"   # 출력된 해시를 DASHBOARD_PASSWORD_HASH 에 붙여넣기
```
`.env.local.example`에 필요한 값이 모두 주석과 함께 들어 있다.
`SESSION_SECRET`은 32자 이상 임의 문자열로 채운다 (예: `openssl rand -base64 32`).

> `.env` 파일은 `$`를 변수 참조로 해석해서 bcrypt 해시를 깨뜨릴 수 있다. `hash-password.mjs`가 로컬용(이스케이프됨)과
> Vercel용(원본) 두 버전을 함께 출력해주니 상황에 맞는 값을 사용할 것.

## 3. 로컬 실행
```bash
npm install
npm run dev
```
http://localhost:3000 접속 → 설정한 비밀번호로 로그인.

## 4. 구글 캘린더 연동 (선택)
1. Google Calendar > 설정 > 연동할 캘린더 선택 > "캘린더 통합" 섹션
2. "비공개 주소(iCal 형식)" URL 복사
3. `.env.local`(로컬) / Vercel 환경변수(배포)에 `GOOGLE_CALENDAR_ICS_URL`로 등록
4. 설정하지 않으면 일정 화면은 연동 안내만 보여주고, 홈의 일정 카드는 숨겨진다

## 5. 배포 (Vercel)
1. GitHub에 비공개 저장소 생성 후 이 프로젝트 push
2. https://vercel.com 에서 New Project > 방금 만든 저장소 선택
3. Vercel 프로젝트 Settings > Environment Variables 에 아래 값 등록
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `SESSION_SECRET`
   - `DASHBOARD_PASSWORD_HASH`
   - `GOOGLE_CALENDAR_ICS_URL` (선택)
   - `CRON_SECRET` (선택, 아래 6번 참고)
4. Deploy → 발급된 `*.vercel.app` 주소로 노트북/태블릿/폰 어디서든 접속

## 6. Supabase 일시정지 방지 (keepalive + Vercel Cron)
Supabase 무료 프로젝트는 약 1주 미사용 시 자동으로 일시정지(pause)된다. 이를 막기 위해
`/api/keepalive` 라우트가 `todos` 테이블에 가벼운 읽기 쿼리 1회를 실행하고 `{ ok: true, timestamp }`를 돌려준다.

- 스케줄은 [vercel.json](vercel.json) 의 `crons` 에 있다: `"0 21 * * *"` (UTC 21시 = 한국 시간 오전 6시 무렵)
- **Vercel Hobby 플랜은 cron을 하루 1회까지만 허용**한다(그보다 잦은 표현식은 배포 자체가 실패). 하루 1회로도
  "1주 미사용" 조건은 피할 수 있다. 시각은 정확하지 않고 해당 시간대 안에서 임의로 실행된다(±59분).
- `CRON_SECRET` 을 설정하면 Vercel이 `Authorization: Bearer <CRON_SECRET>` 헤더를 자동으로 붙이고,
  라우트는 그 값이 맞을 때만 실행한다. 설정하지 않으면 누구나 호출할 수 있는 공개 엔드포인트가 된다
  (읽기 1회뿐이라 위험은 낮지만, 가능하면 16자 이상 임의 문자열을 넣어두는 것을 권장).
- 수동 확인: 배포 주소에서 `/api/keepalive` 를 열면 `{"ok":true,"timestamp":"..."}` 가 보인다.

> Vercel 무료(Hobby) 플랜은 `*.vercel.app` 주소에 자체 "Vercel Authentication" 보호를 기본으로 걸어두고, 끄는 옵션은
> Pro 플랜부터 제공한다. 그래서 각 기기에서 접속 시 먼저 Vercel 로그인 화면이 뜬다 — 프로젝트 소유자 계정으로 로그인하면
> 자동으로 이 앱의 `/login` 화면으로 돌아온다. 기기당 최초 1회만 필요하며, 사실상 비밀번호 위에 한 겹의 보안이 더 생기는
> 셈이라 개인용으로는 문제없다. (완전히 없애고 싶다면 무료 커스텀 도메인을 연결하면 우회된다 — Vercel Authentication은
> `*.vercel.app` 기본 도메인에만 적용됨)

## 7. 모바일에서 쓰기
- 폰 브라우저에서 열면 화면 아래에 **하단 탭바**(홈·할일·메모·게시판·일정)가 고정되고, 상단 헤더는 앱 이름·날짜·로그아웃만 남는 컴팩트 형태가 된다.
- 브라우저 메뉴의 "홈 화면에 추가"로 설치하면 주소창 없이 앱처럼 열린다(`app/manifest.ts`, `viewport-fit=cover`).
- 버튼과 입력창은 최소 44px, 글자는 iOS 자동 확대를 막기 위해 16px로 맞춰져 있다.

## 기술 스택
Next.js(App Router) · Supabase(Postgres + Storage) · iron-session · Vercel 무료 티어
