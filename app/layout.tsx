import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hello-aveniq.vercel.app"),
  title: "Aveniq Labs | AI 기반 웹 구축 파트너",
  description:
    "실제 비즈니스 문의로 연결되는 랜딩페이지, SaaS MVP, 관리자 시스템, AI 업무 자동화 구축.",
  keywords: [
    "랜딩페이지 제작",
    "SaaS MVP",
    "프론트엔드 개발",
    "AI 자동화",
    "Aveniq Labs"
  ],
  openGraph: {
    title: "Aveniq Labs",
    description: "디자인, 개발, 자동화를 한 번에 제공하는 빌드 파트너",
    type: "website",
    url: "https://hello-aveniq.vercel.app"
  },
  alternates: {
    canonical: "https://hello-aveniq.vercel.app"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
