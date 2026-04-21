"use client";

import { useForm, ValidationError } from "@formspree/react";

export function ContactForm() {
  const formId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID ?? "xykldqlr";
  const [state, handleSubmit] = useForm(formId);

  if (state.succeeded) {
    return (
      <div className="card" style={{ padding: 24 }}>
        <p style={{ margin: 0, color: "#16a34a", fontWeight: 700 }}>
          문의가 정상 접수되었습니다. 24시간 내로 연락드릴게요.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card" style={{ padding: 24, display: "grid", gap: 12 }}>
      <input name="_gotcha" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
      <input type="hidden" name="_subject" value="[Aveniq 문의] 랜딩페이지 문의 접수" />
      <label>
        이름
        <input name="name" required className="input" />
      </label>
      <ValidationError prefix="Name" field="name" errors={state.errors} />
      <label>
        이메일
        <input type="email" name="email" required className="input" />
      </label>
      <ValidationError prefix="Email" field="email" errors={state.errors} />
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
      <ValidationError prefix="Details" field="details" errors={state.errors} />
      <button
        disabled={state.submitting}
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
        {state.submitting ? "전송 중..." : "문의 보내기"}
      </button>
      {state.errors ? (
        <p style={{ margin: 0, color: "#dc2626" }}>입력값을 확인한 뒤 다시 시도해주세요.</p>
      ) : null}
    </form>
  );
}
