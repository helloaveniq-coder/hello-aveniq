# Aveniq Labs Landing (Next.js)

실제 문의 전환을 위한 랜딩페이지 완성본입니다.

## 포함 기능

- Next.js App Router 기반 랜딩 페이지
- 실제 문의폼 연동 (`/api/contact` + Resend API)
- 포트폴리오 섹션
- 고객사 로고/신뢰 섹션
- SEO 메타데이터/OG/캐노니컬
- 다크모드 토글
- 고급 인트로 애니메이션
- Vercel 배포 준비 완료

## 로컬 실행

```bash
npm install
npm run dev
```

## 환경변수

`.env.local` 파일을 만들고 아래 값을 설정하세요.

```bash
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO_EMAIL=hello@getaveniq.com
CONTACT_FROM_EMAIL=onboarding@resend.dev
```

## Vercel 배포

1. GitHub 저장소를 Vercel에 Import
2. Environment Variables에 위 3개 설정
3. Deploy

## 문의 전송 동작

- 프론트: `components/contact-form.tsx`
- 백엔드: `app/api/contact/route.ts`
- 스팸 방지: hidden honeypot 필드(`website`)
