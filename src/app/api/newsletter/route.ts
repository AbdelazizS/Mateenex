import { Resend } from "resend";

const TO_EMAIL = "abdelazizelrasheed@gmail.com";

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: { email?: string; website?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const { email, website } = body;

  // Honeypot — bots fill every field, real users never see this one.
  if (website) {
    return Response.json({ ok: true });
  }

  if (!email?.trim() || !isValidEmail(email.trim())) {
    return Response.json({ ok: false, error: "Enter a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set — newsletter signup cannot send email.");
    return Response.json(
      { ok: false, error: "Signups aren't fully configured yet. Please try again later." },
      { status: 500 }
    );
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: "Mateenex Website <onboarding@resend.dev>",
      to: TO_EMAIL,
      replyTo: email.trim(),
      subject: "New newsletter signup",
      text: `New newsletter signup: ${email.trim()}`,
    });

    if (error) {
      console.error("Resend error:", error);
      return Response.json({ ok: false, error: "Signup failed. Please try again." }, { status: 502 });
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error("Newsletter signup failed:", err);
    return Response.json({ ok: false, error: "Signup failed. Please try again." }, { status: 500 });
  }
}
