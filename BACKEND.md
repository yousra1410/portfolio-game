# Backend — Contact form & n8n

## Is n8n functional?

**Yes.** The integration is **ready and functional** once you:

1. Set the **`N8N_WEBHOOK_URL`** environment variable (see below).
2. Create a workflow in **n8n** that:
   - Has a **Webhook** trigger (POST, JSON).
   - Uses the incoming payload to send an **email alert** and/or **Slack** or **WhatsApp** notification.

Until you configure n8n and the env variable, the contact form will still submit to the Next.js API, but the API will return an error (e.g. 500 if the webhook URL is missing, or 502 if n8n does not respond). After configuration, submissions will trigger your n8n workflow and you will receive alerts as designed.

---

## How it works

1. **Frontend**: The contact form (`/contact`) sends name, email, and message via POST to the Next.js API at `/api/contact`.
2. **Next.js API**: The route `app/api/contact/route.ts` validates the data and forwards it to your **n8n webhook** (URL from `N8N_WEBHOOK_URL`).
3. **n8n**: Your workflow receives the payload and can:
   - Send an **email alert** (e.g. "New message on your portfolio").
   - Send a **Slack** or **WhatsApp** notification so you are notified in real time.

## Configuration

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Set your n8n webhook URL in `.env.local`:
   ```
   N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/xxxxx
   ```

## n8n workflow — step-by-step

### 1. Webhook (trigger)

- Add a **Webhook** node.
- Method: **POST**.
- Path: e.g. `contact-portfolio` (your full URL will be like `https://your-n8n.app.n8n.cloud/webhook/contact-portfolio`).
- **Use the Production URL** (see below) in `.env.local` as `N8N_WEBHOOK_URL`.

Payload sent by the site: `{ name?, email, message, timestamp }`.

**Important — 404 "webhook not registered":**

- **Test URL** (`/webhook-test/...`): only works **once** after you click "Execute workflow" in n8n. Not suitable for the live contact form.
- **Production URL** (`/webhook/...`): works every time, but only when the workflow is **Active**. In n8n, turn the workflow **ON** (toggle in the top right). Then copy the **Production** URL from the Webhook node and set it in `.env.local`. No need to click "Execute workflow" for each submission.

---

### 2. Gmail — email to you

Add a **Gmail** node **right after** the Webhook (connected from the Webhook).

1. **Connect your Gmail account** (OAuth2) in the node credentials if not already done.
2. **Operation**: "Send an email".
3. **To**: `yousra.fourati@esprit.tn`
4. **Subject**: `Nouveau message de la Guilde !`
5. **Email type**: Text or HTML.
6. **Message / Body** — use the data from the webhook. In the body field, use expressions:
   - Main content: `{{ $json.message }}`
   - Example full body (optional):
     ```
     Message: {{ $json.message }}
     From: {{ $json.email }}
     Name: {{ $json.name || '—' }}
     Time: {{ $json.timestamp }}
     ```

Save the node. Each submission will send an email to yousra.fourati@esprit.tn with subject **Nouveau message de la Guilde !** and the message content.

---

### 3. Slack or WhatsApp — parallel notification

Add **one** of these as a **second** connection **from the Webhook** (same as Gmail), so Gmail and the notification run **in parallel** and you get an instant alert on your phone.

**Option A — Slack**

- Add a **Slack** node, connected **from the Webhook** (Webhook → Gmail and Webhook → Slack).
- Connect your Slack workspace if needed.
- **Channel**: e.g. a channel you use or a DM to yourself.
- **Text** (Expression):
  ```
  Nouveau message portfolio — De: {{ $json.email }} — {{ $json.message }}
  ```

**Option B — WhatsApp**

- Add the **WhatsApp** (or "WhatsApp Business" / "Twilio WhatsApp") node, connected **from the Webhook** (parallel to Gmail).
- Connect your WhatsApp / Twilio credentials.
- **To**: your phone number (format required by the node, e.g. +33…).
- **Message** (Expression):
  ```
  Nouveau message de la Guilde — {{ $json.email }}: {{ $json.message }}
  ```

Result: one form submission → Webhook runs once → **Gmail** and **Slack/WhatsApp** run in parallel → you receive the email and the instant notification.

---

## Demo video (2–3 min)

For the Google Drive demo, show:

1. Submitting a test message from the contact form.
2. The webhook execution in n8n.
3. Receiving the email alert and the Slack or WhatsApp notification.

Provide the Google Drive link in your project README or deliverable.
