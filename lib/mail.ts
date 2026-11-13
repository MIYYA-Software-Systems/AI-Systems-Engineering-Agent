export type MailConfig = {
  provider: string;
  apiKey: string;
  to: string;
  from: string;
};

export function mailConfig(): MailConfig | null {
  const provider = process.env.EMAIL_PROVIDER?.trim() ?? "";
  const apiKey = process.env.EMAIL_API_KEY?.trim() ?? "";
  const to = process.env.CONTACT_TO?.trim() ?? "";
  const from = process.env.CONTACT_FROM?.trim() ?? "";
  if (!provider || !apiKey || !to || !from) return null;
  return { provider, apiKey, to, from };
}

type Outbound = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

/**
 * Sends plain text through Resend. The reply_to field name matches
 * Resend's send-email API as documented on 13 November 2026.
 * Returns true only when the provider responds with a 2xx status.
 */
export async function sendContactMail(
  config: MailConfig,
  message: Outbound,
): Promise<boolean> {
  if (config.provider !== "resend") return false;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: config.from,
      to: [config.to],
      subject: `Website message: ${message.subject}`,
      text: `Name: ${message.name}\nEmail: ${message.email}\n\n${message.message}`,
      reply_to: message.email,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    console.error("contact provider failed", response.status);
  }
  return response.ok;
}
