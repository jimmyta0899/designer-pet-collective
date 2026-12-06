/**
 * Minimal PayPal REST helpers (orders v2). Secrets come from the environment
 * only and are never written to disk, logs or responses.
 */
const LIVE_BASE = "https://api-m.paypal.com";

export function paypalConfig() {
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
  const secret = process.env.PAYPAL_CLIENT_SECRET;
  if (!clientId || !secret) return null;
  return { clientId, secret, base: LIVE_BASE };
}

export async function paypalAccessToken(clientId: string, secret: string, base: string) {
  const auth = Buffer.from(`${clientId}:${secret}`).toString("base64");
  const res = await fetch(`${base}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`paypal token ${res.status}`);
  const data = (await res.json()) as { access_token?: string };
  if (!data.access_token) throw new Error("paypal token missing");
  return data.access_token;
}
