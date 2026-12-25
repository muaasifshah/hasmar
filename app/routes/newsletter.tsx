import { json, type ActionFunctionArgs } from "@remix-run/node";

const FAILED = "Sorry, we could not subscribe you. Please try again later.";

// Resource route: the footer form posts here and it has no page of its own.
export const action = async ({ request }: ActionFunctionArgs) => {
  const form = await request.formData();
  // "website" is a hidden field that people never see; only bots fill it in.
  if (form.get("website")) return json({ ok: true, error: "" });

  const email = String(form.get("email") ?? "").trim();
  if (email.length > 320 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Newsletter: RESEND_API_KEY is not set");
    return json({ ok: false, error: FAILED }, { status: 500 });
  }

  try {
    const response = await fetch("https://api.resend.com/contacts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error(
        "Newsletter: Resend returned",
        response.status,
        await response.text(),
      );
      return json({ ok: false, error: FAILED }, { status: 502 });
    }
  } catch (error) {
    console.error("Newsletter: request to Resend failed", error);
    return json({ ok: false, error: FAILED }, { status: 502 });
  }

  return json({ ok: true, error: "" });
};
