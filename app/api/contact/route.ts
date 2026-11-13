import { CONTACT_LIMITS, readContactFields, validateContact } from "@/lib/contact-schema";
import { mailConfig, sendContactMail } from "@/lib/mail";
import { allowContact } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status: number) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function originAllowed(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  let actual: URL;
  try {
    actual = new URL(origin);
  } catch {
    return false;
  }
  const site = process.env.SITE_URL?.trim();
  if (site) {
    try {
      return new URL(site).origin === actual.origin;
    } catch {
      return false;
    }
  }
  const host = request.headers.get("host");
  return Boolean(host) && actual.host === host;
}

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const first = forwarded?.split(",")[0]?.trim();
  return first || request.headers.get("x-real-ip") || "unknown";
}

export function GET() {
  return json({ configured: mailConfig() !== null }, 200);
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return json({ ok: false, code: "INVALID" }, 400);
  }

  const declared = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > CONTACT_LIMITS.bodyBytes) {
    return json({ ok: false, code: "INVALID" }, 413);
  }

  if (!originAllowed(request)) {
    return json({ ok: false, code: "REJECTED" }, 403);
  }

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return json({ ok: false, code: "INVALID" }, 400);
  }
  if (raw.length > CONTACT_LIMITS.bodyBytes) {
    return json({ ok: false, code: "INVALID" }, 413);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return json({ ok: false, code: "INVALID" }, 400);
  }

  const fields = readContactFields(parsed);
  if (fields.company) {
    return json({ ok: false, code: "INVALID" }, 400);
  }

  const fieldErrors = validateContact(fields);
  if (Object.keys(fieldErrors).length > 0) {
    return json({ ok: false, code: "INVALID", fieldErrors }, 400);
  }

  if (!allowContact(clientKey(request))) {
    return json({ ok: false, code: "RATE_LIMITED" }, 429);
  }

  const config = mailConfig();
  if (!config) {
    return json({ ok: false, code: "NOT_CONFIGURED" }, 503);
  }

  try {
    const accepted = await sendContactMail(config, fields);
    if (!accepted) {
      return json({ ok: false, code: "NOT_DELIVERED" }, 502);
    }
  } catch (error) {
    console.error(
      "contact provider error",
      error instanceof Error ? error.name : "Error",
    );
    return json({ ok: false, code: "NOT_DELIVERED" }, 502);
  }

  return json({ ok: true, code: "SENT" }, 200);
}
