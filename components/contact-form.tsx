"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      company: String(form.get("company") ?? ""),
      budget: String(form.get("budget") ?? ""),
      details: String(form.get("details") ?? ""),
      website: String(form.get("website") ?? "")
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = (await res.json()) as { message?: string };
      if (!res.ok) {
        throw new Error(data.message ?? "문의 전송 실패");
      }
      setStatus("success");
      setMessage("문의가 정상 접수되었습니다. 24시간 내로 연락드릴게요.");
      e.currentTarget.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "오류가 발생했습니다.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="card" style={{ padding: 24, display: "grid", gap: 12 }}>
      <input name="website" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
      <label>
        이름
        <input name="name" required className="input" />
      </label>
      <label>
        이메일
        <input type="email" name="email" required className="input" />
      </label>
      <label>
        회사/브랜드
        <input name="company" className="input" />
      </label>
      <label>
        예상 예산
        <select name="budget" className="input">
          <option>미정</option>
          <option>300만원 이하</option>
          <option>300~1000만원</option>
          <option>1000만원 이상</option>
        </select>
      </label>
      <label>
        요청 내용
        <textarea name="details" rows={5} required className="input" />
      </label>
      <button
        disabled={status === "loading"}
        style={{
          border: "none",
          borderRadius: 14,
          padding: "12px 16px",
          fontWeight: 700,
          background: "var(--primary)",
          color: "var(--bg)",
          cursor: "pointer"
        }}
      >
        {status === "loading" ? "전송 중..." : "문의 보내기"}
      </button>
      {message ? <p style={{ margin: 0, color: status === "success" ? "#16a34a" : "#dc2626" }}>{message}</p> : null}
    </form>
  );
}
