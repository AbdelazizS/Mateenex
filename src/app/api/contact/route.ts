import { Resend } from "resend";

const TO_EMAIL = "abdelazizelrasheed@gmail.com";

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  budget?: string;
  message?: string;
  website?: string; // honeypot — real users never fill this in
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, company, budget, message, website } = body;

  // Honeypot: bots fill every field, real users never see or fill this one.
  if (website) {
    return Response.json({ ok: true });
  }

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return Response.json(
      { ok: false, error: "Name, email, and project details are required." },
      { status: 400 }
    );
  }

  if (!isValidEmail(email.trim())) {
    return Response.json({ ok: false, error: "Enter a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set — contact form cannot send email.");
    return Response.json(
      { ok: false, error: "The contact form isn't fully configured yet. Please email us directly." },
      { status: 500 }
    );
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: "Mateenex Website <onboarding@resend.dev>",
      to: TO_EMAIL,
      replyTo: email.trim(),
      subject: `New project inquiry from ${name.trim()}`,
      text: [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        company?.trim() ? `Company: ${company.trim()}` : null,
        budget?.trim() ? `Budget range: ${budget.trim()}` : null,
        "",
        "Project details:",
        message.trim(),
      ]
        .filter(Boolean)
        .join("\n"),
    });

    if (error) {
      console.error("Resend error:", error);
      return Response.json({ ok: false, error: "Message could not be sent. Please try again." }, { status: 502 });
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error("Contact form send failed:", err);
    return Response.json({ ok: false, error: "Message could not be sent. Please try again." }, { status: 500 });
  }
}
