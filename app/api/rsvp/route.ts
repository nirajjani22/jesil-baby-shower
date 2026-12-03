import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

type RSVP = {
  name?: string;
  email?: string;
  attendance?: "yes" | "no";
  guests?: number;
  message?: string;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char] as string));
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RSVP;
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const attendance = body.attendance;
    const message = String(body.message || "").trim().slice(0, 1500);
    const guests = Number(body.guests || 0);

    if (!name || name.length > 120) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    if (attendance !== "yes" && attendance !== "no") return NextResponse.json({ error: "Please choose an attendance response." }, { status: 400 });
    if (attendance === "yes" && (!Number.isInteger(guests) || guests < 1 || guests > 8)) return NextResponse.json({ error: "Please select between 1 and 8 guests." }, { status: 400 });

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    const to = process.env.RSVP_TO_EMAIL || "nirajjani22@gmail.com";
    if (!apiKey || !from) {
      return NextResponse.json({ error: "RSVP email is not configured yet. Please try again later." }, { status: 503 });
    }

    const resend = new Resend(apiKey);
    const receivedAt = new Date().toLocaleString("en-US", { dateStyle: "full", timeStyle: "long", timeZone: "America/Los_Angeles" });
    const attendanceText = attendance === "yes" ? "Joyfully Accept" : "Regretfully Decline";
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");

    const result = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `New Baby Shower RSVP – Jesil – ${name}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:620px;margin:auto;color:#40372b">
          <div style="background:#f5eddd;padding:28px;border:1px solid #d9c49b">
            <p style="letter-spacing:3px;color:#9b7940;font-size:12px">A LITTLE BLESSING</p>
            <h1 style="font-family:Georgia,serif;font-weight:normal">New Baby Shower RSVP</h1>
            <p style="color:#8b7047">Jesil's Baby Shower · February 14, 2027</p>
          </div>
          <div style="padding:24px;border:1px solid #eadfc9;border-top:0">
            <p><strong>Guest name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Response:</strong> ${attendanceText}</p>
            <p><strong>Number of guests:</strong> ${attendance === "yes" ? guests : "Not attending"}</p>
            <p><strong>Message / blessing:</strong><br/>${safeMessage || "—"}</p>
            <p><strong>Received:</strong> ${escapeHtml(receivedAt)}</p>
          </div>
        </div>`
    });

    if (result.error) {
      console.error("Resend RSVP error:", result.error);
      return NextResponse.json({ error: "We couldn't deliver your RSVP. Please try again." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("RSVP submission error:", error);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
