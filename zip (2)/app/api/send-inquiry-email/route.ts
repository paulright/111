import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { company, name, phone, category, title, content, createdAt } = body

    const emailContent = `
새로운 문의가 등록되었습니다.

회사명: ${company}
성함: ${name}
연락처: ${phone}
업종: ${category}
제목: ${title}
등록일: ${createdAt}

문의 내용:
${content}

---
기업보험플러스 문의게시판
https://giupinsu.com/inquiry
    `

    // Note: This is a placeholder for actual email sending
    // In production, you would integrate with an email service like:
    // - Resend
    // - SendGrid
    // - AWS SES
    // - Nodemailer with SMTP

    console.log("[v0] Email notification prepared for: giupinsu@gmail.com")
    console.log("[v0] Email content:", emailContent)

    // For now, return success. In production, implement actual email sending:
    /*
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'noreply@giupinsu.com',
        to: 'giupinsu@gmail.com',
        subject: `[문의] ${title}`,
        text: emailContent,
      }),
    })
    */

    return NextResponse.json({ success: true, message: "이메일 알림이 전송되었습니다." })
  } catch (error) {
    console.error("[v0] Email sending error:", error)
    return NextResponse.json({ success: false, error: "Email sending failed" }, { status: 500 })
  }
}
