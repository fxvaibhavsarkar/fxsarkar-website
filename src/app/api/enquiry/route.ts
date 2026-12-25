type EnquiryPayload = {
  name?: unknown;
  contact?: unknown;
  topic?: unknown;
  message?: unknown;
};

export async function POST(request: Request) {
  let body: EnquiryPayload;
  try {
    body = (await request.json()) as EnquiryPayload;
  } catch {
    return Response.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const contact = typeof body.contact === "string" ? body.contact.trim() : "";
  const topic = typeof body.topic === "string" ? body.topic.trim() : "General Enquiry";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !contact || !message) {
    return Response.json(
      { ok: false, error: "Please fill in your name, contact, and message." },
      { status: 400 },
    );
  }

  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return Response.json(
      {
        ok: false,
        configured: false,
        error: "GOOGLE_SHEET_WEBHOOK_URL is not configured in .env.local.",
      },
      { status: 503 },
    );
  }

  try {
    const timestamp = new Date().toISOString();
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ timestamp, name, contact, topic, message }),
      redirect: "follow",
    });

    if (!res.ok) {
      return Response.json(
        { ok: false, error: `Google Sheet webhook returned status ${res.status}.` },
        { status: 502 },
      );
    }

    return Response.json({ ok: true, recorded: true });
  } catch {
    return Response.json(
      { ok: false, error: "Failed to reach Google Sheet webhook." },
      { status: 502 },
    );
  }
}
