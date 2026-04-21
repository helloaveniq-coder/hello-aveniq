import { useState } from "react";

const contactEndpoint = import.meta.env?.VITE_FORMSPREE_ENDPOINT || "";

export default function AveniqLabsLandingPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const logoItems = ["Aveniq Labs", "AI Systems", "SaaS Build", "Automation", "Admin Platform"];
  const services = [
    {
      title: "AI Automation",
      description:
        "반복 업무를 자동화하고 상담, 운영, 리포팅 흐름을 더 빠르게 만드는 AI 기반 업무 시스템을 설계합니다.",
    },
    {
      title: "Web & Admin Systems",
      description:
        "브랜드 사이트, 관리자 페이지, 내부 운영 시스템까지 비즈니스에 맞는 구조로 구축합니다.",
    },
    {
      title: "SaaS MVP Build",
      description:
        "아이디어를 빠르게 검증할 수 있도록 MVP 설계부터 UI, 프론트엔드 구현까지 한 번에 진행합니다.",
    },
  ];

  const strengths = [
    "기획부터 UI/UX, 개발까지 한 흐름으로 진행",
    "작은 팀도 바로 도입 가능한 현실적인 자동화 설계",
    "국내외 모두 대응 가능한 SaaS형 서비스 구조",
    "브랜드 신뢰도를 높이는 깔끔한 B2B 랜딩 설계",
  ];

  const process = [
    {
      step: "01",
      title: "Problem Review",
      description: "현재 비즈니스 흐름과 병목 구간을 정리하고 필요한 범위를 빠르게 정의합니다.",
    },
    {
      step: "02",
      title: "System Design",
      description: "화면 구조, 기능 우선순위, 운영 방식까지 실제 실행 가능한 형태로 설계합니다.",
    },
    {
      step: "03",
      title: "Build & Launch",
      description: "랜딩페이지, 관리자 시스템, 자동화 기능을 구현하고 바로 운영 가능한 상태로 만듭니다.",
    },
  ];

  const portfolio = [
    {
      title: "HR Admin Platform",
      category: "Admin System · HR SaaS",
      description:
        "직원 관리, 근태, 승인 프로세스를 한 화면 흐름으로 정리한 모바일/웹 기반 HR 관리 데모입니다.",
      tags: ["Dashboard", "Employee", "Approval", "Attendance"],
    },
    {
      title: "Reservation Service",
      category: "Booking · Service Platform",
      description:
        "예약 접수부터 일정 확인, 상태 관리, 운영자 대응까지 이어지는 예약형 서비스 구조 예시입니다.",
      tags: ["Booking", "Calendar", "Status", "Customer Flow"],
    },
    {
      title: "Commerce Admin Dashboard",
      category: "E-commerce · Analytics",
      description:
        "주문, 회원, 상품, 매출 흐름을 한 번에 확인할 수 있도록 설계한 커머스 관리자 데모입니다.",
      tags: ["Orders", "Users", "Products", "Insights"],
    },
  ];

  const handleSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      inquiryType: String(formData.get("inquiryType") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    if (!payload.name || !payload.email || !payload.inquiryType || !payload.message) {
      alert("필수 항목을 입력해주세요.");
      return;
    }

    if (!contactEndpoint) {
      const subject = `[Aveniq Labs] ${payload.inquiryType || "프로젝트 상담 문의"}`;
      const body = [
        "Aveniq Labs 상담 문의",
        "",
        `이름 / 회사명: ${payload.name}`,
        `이메일: ${payload.email}`,
        `문의 유형: ${payload.inquiryType}`,
        "",
        "프로젝트 내용",
        payload.message,
      ].join("\n");

      window.location.href = `mailto:hello.aveniq@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch(contactEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        alert("문의 접수에 실패했습니다.");
        return;
      }

      alert("문의가 정상적으로 접수되었습니다.");
      form.reset();
    } catch (error) {
      console.error(error);
      alert("일시적인 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <div>
            <div className="text-lg font-semibold tracking-tight">Aveniq Labs</div>
            <div className="text-xs text-zinc-500">AI · Web · Automation</div>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-600 md:flex">
            <a href="#services" className="transition hover:text-zinc-950">Services</a>
            <a href="#portfolio" className="transition hover:text-zinc-950">Portfolio</a>
            <a href="#process" className="transition hover:text-zinc-950">Process</a>
            <a href="#contact" className="transition hover:text-zinc-950">Contact</a>
          </nav>

          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-2xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-zinc-950/10 transition hover:-translate-y-0.5"
          >
            상담 문의
          </a>
        </div>
      </header>
      <section className="relative overflow-hidden border-b border-zinc-200">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.14),transparent_28%),radial-gradient(circle_at_left,rgba(20,184,166,0.12),transparent_24%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="max-w-4xl">
            <div className="mb-6 inline-flex items-center rounded-full border border-zinc-300 bg-white/80 px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm backdrop-blur">
              Aveniq Labs · AI Products · SaaS · Automation
            </div>
            <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              비즈니스 성장을 만드는
              <span className="block">AI · Web · Automation Partner</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-600 md:text-lg">
              Aveniq Labs는 웹사이트 제작, 관리자 시스템 구축, AI 자동화 설계를 통해
              운영 효율과 전환 성과를 함께 만드는 기술 파트너입니다.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <button className="rounded-2xl bg-zinc-950 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-zinc-950/10 transition hover:-translate-y-0.5">
                프로젝트 상담하기
              </button>
              <button className="rounded-2xl border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-50">
                서비스 소개 보기
              </button>
            </div>

            <div className="mt-12 grid max-w-3xl grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                <div className="text-sm text-zinc-500">Focus</div>
                <div className="mt-2 text-lg font-semibold">AI Automation</div>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                <div className="text-sm text-zinc-500">Core Build</div>
                <div className="mt-2 text-lg font-semibold">Admin & SaaS</div>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                <div className="text-sm text-zinc-500">Target</div>
                <div className="mt-2 text-lg font-semibold">SMB & Startup</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:px-10">
        <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 px-5 py-4 md:px-8">
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Trusted-ready structure
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
            {logoItems.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-center text-sm font-semibold text-zinc-700"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">
            Services
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            필요한 것만 빠르게 만들고, 운영 가능한 구조로 연결합니다.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="inline-flex rounded-xl bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600">
                {service.title}
              </div>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight">{service.title}</h3>
              <p className="mt-4 text-sm leading-7 text-zinc-600">{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-zinc-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-[1.1fr_0.9fr] md:px-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-400">
              Why Aveniq Labs
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              디자인 감각과 기술 실행력을 함께 갖춘 파트너
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-300">
              단순 제작이 아니라, 실제 운영과 성장에 맞는 구조를 만듭니다. 브랜드 경험,
              관리자 효율, 자동화 흐름을 한 번에 고려해 결과물을 설계합니다.
            </p>
          </div>

          <div className="grid gap-4">
            {strengths.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm leading-7 text-zinc-200 backdrop-blur"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">
            Process
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            복잡하게 끌지 않고, 빠르게 정리하고 실행합니다.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {process.map((item) => (
            <div key={item.step} className="rounded-3xl border border-zinc-200 bg-zinc-50 p-7">
              <div className="text-sm font-semibold text-indigo-600">{item.step}</div>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-zinc-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="portfolio" className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">
            Portfolio
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            실제 비즈니스에 맞춘 구조를 빠르게 시각화하고 구현합니다.
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-600">
            초기 상담 단계에서도 방향을 명확히 볼 수 있도록, 관리자 시스템과 서비스 구조를 데모 중심으로 제안합니다.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {portfolio.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="text-sm font-semibold text-indigo-600">{item.category}</div>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-zinc-600">{item.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 pb-20 md:px-10">
        <div className="grid gap-8 rounded-[2rem] bg-gradient-to-br from-zinc-950 to-zinc-800 px-8 py-12 text-white shadow-2xl md:grid-cols-[1fr_0.95fr] md:px-12 md:py-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-400">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
              첫 상담부터 실제 실행 가능한 구조로 정리해드립니다.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300">
              신규 프로젝트, 관리자 시스템 개편, 업무 자동화 도입이 필요하다면 필요한 범위와 우선순위를 함께 정리해드립니다.
            </p>

            <div className="mt-8 space-y-3 text-sm text-zinc-300">
              <p>• 관리자 페이지 구축</p>
              <p>• 서비스/랜딩페이지 제작</p>
              <p>• AI 자동화 및 운영 시스템 설계</p>
            </div>

            <a
              href="mailto:hello.aveniq@gmail.com"
              className="mt-8 inline-flex items-center justify-center rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:-translate-y-0.5"
            >
              hello.aveniq@gmail.com
            </a>
          </div>

          <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur md:p-7">
            <div className="grid gap-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-200">이름 / 회사명</label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="회사명 또는 담당자명을 입력해주세요"
                  className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-400 focus:border-teal-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-200">이메일</label>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="contact@company.com"
                  className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-400 focus:border-teal-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-200">문의 유형</label>
                <select name="inquiryType" required className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white outline-none focus:border-teal-400">
                  <option className="text-zinc-900">관리자 시스템 구축</option>
                  <option className="text-zinc-900">랜딩페이지 / 웹사이트 제작</option>
                  <option className="text-zinc-900">AI 자동화 구축</option>
                  <option className="text-zinc-900">SaaS MVP 개발</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-200">프로젝트 내용</label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder="현재 필요한 기능, 일정, 예산 범위가 있다면 간단히 적어주세요"
                  className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-400 focus:border-teal-400"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 rounded-2xl bg-teal-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {isSubmitting ? "전송 중..." : "상담 문의 보내기"}
              </button>
            </div>
          </form>
        </div>
      </section>

      <footer className="border-t border-zinc-200 bg-zinc-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-[1.2fr_0.8fr_0.8fr] md:px-10">
          <div>
            <div className="text-xl font-semibold tracking-tight">Aveniq Labs</div>
            <p className="mt-3 max-w-md text-sm leading-7 text-zinc-600">
              AI, 웹, 자동화 중심의 디지털 시스템을 설계하고 구축하는 기술 파트너입니다.
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-500">Services</div>
            <div className="mt-4 space-y-3 text-sm text-zinc-700">
              <div>AI Automation</div>
              <div>Admin Systems</div>
              <div>SaaS MVP Build</div>
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-500">Contact</div>
            <div className="mt-4 space-y-3 text-sm text-zinc-700">
              <a href="mailto:hello.aveniq@gmail.com" className="block hover:text-zinc-950">
                hello.aveniq@gmail.com
              </a>
              <a href="#contact" className="block hover:text-zinc-950">
                프로젝트 상담하기
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
