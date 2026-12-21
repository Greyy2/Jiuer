import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { message, telegramBotToken, telegramChatId, webhookUrl } = body || {}

    if (!message || typeof message !== "string") {
      return NextResponse.json({ ok: false, error: "Thiếu nội dung thông báo." }, { status: 400 })
    }

    const results: string[] = []
    const errors: string[] = []

    if (telegramBotToken && telegramChatId) {
      try {
        const res = await fetch(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: telegramChatId,
            text: message,
            disable_web_page_preview: true,
          }),
        })
        if (res.ok) {
          results.push("Telegram Bot: đã gửi thành công")
        } else {
          const errText = await res.text()
          errors.push(`Telegram Bot lỗi HTTP ${res.status}: ${errText.slice(0, 120)}`)
        }
      } catch (e) {
        errors.push(`Telegram Bot lỗi mạng: ${String(e)}`)
      }
    }

    if (webhookUrl && /^https?:\/\//i.test(webhookUrl)) {
      try {
        const res = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: message, content: message, source: "jieur-web" }),
        })
        if (res.ok) {
          results.push("Webhook (FB/Discord/Make): đã gửi thành công")
        } else {
          errors.push(`Webhook lỗi HTTP ${res.status}`)
        }
      } catch (e) {
        errors.push(`Webhook lỗi mạng: ${String(e)}`)
      }
    }

    if (results.length === 0 && errors.length === 0) {
      return NextResponse.json({
        ok: true,
        simulated: true,
        message: "Chưa nhập Telegram Token / Webhook URL nên chỉ ghi nhận mẫu thông báo nội bộ.",
      })
    }

    return NextResponse.json({
      ok: errors.length === 0,
      results,
      errors,
    })
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 })
  }
}
