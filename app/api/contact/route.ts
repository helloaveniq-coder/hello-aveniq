import { NextResponse } from "next/server";

type ContactPayload = {
  name: string;
  email: string;
  company?: string;
  budget?: string;
  details: string;
  website?: string;
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    if (body.website) {
      return NextResponse.json({ ok: true });
    }

    if (!body.name || !body.email || !body.details) {
      return NextResponse.json({ message: "필수 항목이 누락되었습니다." }, { status: 400 });
    }
    if (!isEmail(body.email)) {
      return NextResponse.json({ message: "이메일 형식이 올바르지 않습니다." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";

    if (!apiKey || !toEmail) {
      return NextResponse.json(
        { message: "서버 환경변수(RESEND_API_KEY, CONTACT_TO_EMAIL) 설정이 필요합니다." },
        { status: 500 }
      );
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: `[Aveniq 문의] ${body.name} / ${body.company ?? "개인"}`,
        reply_to: body.email,
        text: [
          `이름: ${body.name}`,
          `이메일: ${body.email}`,
          `회사: ${body.company ?? "-"}`,
          `예산: ${body.budget ?? "-"}`,
          "",
          "요청 내용:",
          body.details
        ].join("\n")
      })
    });

    if (!response.ok) {
      const text = await response.text();
      return NextResponse.json({ message: `메일 전송 실패: ${text}` }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ message: "요청 처리 중 오류가 발생했습니다." }, { status: 500 });
  }
}
