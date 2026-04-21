import { ContactForm } from "@/components/contact-form";
import { ThemeToggle } from "@/components/theme-toggle";
import styles from "./page.module.css";

const portfolio = [
  {
    title: "B2B SaaS Admin Console",
    summary: "복잡한 운영 워크플로우를 대시보드로 통합하고 작업 시간을 37% 단축했습니다."
  },
  {
    title: "이커머스 전환형 랜딩",
    summary: "메시지 구조 재설계와 퍼널 최적화로 문의 전환율 2.4배 상승을 달성했습니다."
  },
  {
    title: "고객응대 AI 자동화",
    summary: "문의 분류-요약-전달 자동화를 구축해 담당자 응답 속도를 크게 개선했습니다."
  }
];

const trustLogos = ["Finmate", "The Join", "Ari Labs", "Dovelin", "Metsan", "CloudM"];

export default function Page() {
  return (
    <main>
      <header className="container" style={{ paddingTop: 16, display: "flex", justifyContent: "space-between" }}>
        <strong>Aveniq Labs</strong>
        <ThemeToggle />
      </header>

      <section className={`container ${styles.hero}`}>
        <span className={styles.pill}>실제 문의 전환에 집중한 빌드 파트너</span>
        <h1 className={`${styles.headline} ${styles.floatIn}`}>성장하는 팀을 위한 AI 기반 웹 구축</h1>
        <p className={`${styles.subtitle} ${styles.floatInDelay}`}>
          UX/UI 설계, 프론트엔드 개발, 관리자 시스템, 자동화까지 한 번에 제공해 기획에서 운영까지 빠르게
          연결합니다.
        </p>
        <div className={styles.actions}>
          <a href="#contact" className={styles.buttonPrimary}>
            무료 상담 신청
          </a>
          <a href="#portfolio" className={styles.buttonGhost}>
            포트폴리오 보기
          </a>
        </div>
      </section>

      <section className={`container ${styles.section}`} id="trust">
        <h2>신뢰하는 고객사/파트너</h2>
        <p style={{ color: "var(--muted)" }}>실제 프로젝트 방식으로 빠르게 검증하고 운영 성과까지 연결합니다.</p>
        <div className={styles.logoRow}>
          {trustLogos.map((logo) => (
            <div key={logo} className={styles.logo}>
              {logo}
            </div>
          ))}
        </div>
      </section>

      <section className={`container ${styles.section}`} id="services">
        <h2>서비스</h2>
        <div className={styles.grid3}>
          {["랜딩페이지 제작", "관리자 시스템 구축", "AI 업무 자동화"].map((title) => (
            <article key={title} className="card" style={{ padding: 20 }}>
              <h3>{title}</h3>
              <p style={{ color: "var(--muted)" }}>실전 배포 기준의 구조/성능/운영 관점으로 완성합니다.</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`container ${styles.section}`} id="portfolio">
        <h2>포트폴리오</h2>
        <div className={styles.grid3}>
          {portfolio.map((item) => (
            <article key={item.title} className="card" style={{ padding: 20 }}>
              <h3>{item.title}</h3>
              <p style={{ color: "var(--muted)" }}>{item.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`container ${styles.section}`} id="contact">
        <h2>문의하기</h2>
        <p style={{ color: "var(--muted)" }}>프로젝트 목표/기간/예산을 남겨주시면 24시간 내 회신드립니다.</p>
        <ContactForm />
      </section>
    </main>
  );
}
