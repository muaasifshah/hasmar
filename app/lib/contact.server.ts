import { z } from "zod";

const singleLine = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Please keep this under ${max} characters.`)
    .transform((value) => value.replace(/[\r\n]+/g, " "));

const schema = z.object({
  name: singleLine(100).pipe(z.string().min(1, "This field is required.")),
  email: z
    .string()
    .trim()
    .min(1, "This field is required.")
    .max(200, "This email address is too long.")
    .email("Please enter a valid email address."),
  phone: singleLine(30).pipe(z.string().min(1, "This field is required.")),
  subject: singleLine(150).pipe(z.string().min(1, "This field is required.")),
  message: z
    .string()
    .trim()
    .min(1, "This field is required.")
    .max(5000, "Please keep this under 5000 characters."),
});

export type ContactResult =
  | { ok: true }
  | { ok: false; error?: string; fieldErrors?: Record<string, string> };

const SEND_FAILED =
  "Sorry, your message could not be sent. Please try again later.";

export async function sendContactMessage(
  form: FormData,
): Promise<{ result: ContactResult; status: number }> {
  // "website" is a hidden field that people never see. Bots fill it in, so
  // answer as if it worked and send nothing.
  if (form.get("website")) {
    return { result: { ok: true }, status: 200 };
  }

  const parsed = schema.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      fieldErrors[String(issue.path[0])] ??= issue.message;
    }
    return { result: { ok: false, fieldErrors }, status: 400 };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error(
      "Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set",
    );
    return { result: { ok: false, error: SEND_FAILED }, status: 500 };
  }

  const { name, email, phone, subject, message } = parsed.data;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from:
          process.env.CONTACT_FROM_EMAIL ??
          "HaSMaR Global <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `Website enquiry: ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error(
        "Contact form: Resend returned",
        response.status,
        await response.text(),
      );
      return { result: { ok: false, error: SEND_FAILED }, status: 502 };
    }
  } catch (error) {
    console.error("Contact form: request to Resend failed", error);
    return { result: { ok: false, error: SEND_FAILED }, status: 502 };
  }

  return { result: { ok: true }, status: 200 };
}
