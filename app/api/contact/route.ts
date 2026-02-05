import { NextRequest, NextResponse } from "next/server";

export interface ContactPayload {
  name?: string;
  email: string;
  message: string;
  timestamp?: string;
}

/**
 * POST /api/contact
 * Reçoit le formulaire de contact et transmet les données au webhook n8n.
 * Dans n8n, configurez un workflow avec :
 * - Trigger Webhook → Email (alerte) → Slack ou WhatsApp (notification)
 */
export async function POST(request: NextRequest) {
  try {
    const webhookUrl = process.env.N8N_WEBHOOK_URL;
    if (!webhookUrl) {
      console.error("N8N_WEBHOOK_URL is not set");
      return NextResponse.json(
        { error: "Server configuration missing" },
        { status: 500 }
      );
    }

    const body = await request.json();
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const name = typeof body.name === "string" ? body.name.trim() : undefined;

    if (!email || !message) {
      return NextResponse.json(
        { error: "Email and message are required" },
        { status: 400 }
      );
    }

    const payload: ContactPayload = {
      ...(name && { name }),
      email,
      message,
      timestamp: new Date().toISOString(),
    };

    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error("n8n webhook error:", res.status, text);
      return NextResponse.json(
        { error: "Échec de l'envoi de la requête" },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
