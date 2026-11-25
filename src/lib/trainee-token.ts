/**
 * Edge-compatible cryptographic trainee session tokens using Web Crypto API (HMAC-SHA256)
 * No dependencies on next/headers so this can be imported in Middleware, API routes, and libs.
 */

export const TRAINEE_COOKIE_NAME = "asf_trainee_session";
export const TRAINEE_SECRET =
  process.env.SESSION_SECRET || "as_sunnah_trainee_cookie_hmac_secret_2026";

function toBase64Url(buffer: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < buffer.byteLength; i++) {
    binary += String.fromCharCode(buffer[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64UrlToBytes(base64Url: string): Uint8Array {
  let base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4) {
    base64 += "=";
  }
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Sign data string with HMAC-SHA256
 */
export async function signTraineePayload(dataStr: string): Promise<string> {
  const encoder = new TextEncoder();
  const dataBytes = encoder.encode(dataStr);
  const dataB64 = toBase64Url(dataBytes);

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(TRAINEE_SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const sigBuffer = await crypto.subtle.sign("HMAC", key, encoder.encode(dataB64));
  const signature = toBase64Url(new Uint8Array(sigBuffer));
  return `${dataB64}.${signature}`;
}

/**
 * Verify HMAC signature and return whether the cookie is authentic
 */
export async function verifyTraineeToken(signedCookie: string | undefined | null): Promise<boolean> {
  if (!signedCookie || typeof signedCookie !== "string") return false;
  try {
    const parts = signedCookie.split(".");
    if (parts.length !== 2) return false;
    const [dataB64, signature] = parts;

    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(TRAINEE_SECRET),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );

    const sigBuffer = await crypto.subtle.sign("HMAC", key, encoder.encode(dataB64));
    const expectedSig = toBase64Url(new Uint8Array(sigBuffer));

    if (signature.length !== expectedSig.length) return false;
    let diff = 0;
    for (let i = 0; i < signature.length; i++) {
      diff |= signature.charCodeAt(i) ^ expectedSig.charCodeAt(i);
    }
    return diff === 0;
  } catch {
    return false;
  }
}

/**
 * Verify HMAC signature and decode UTF-8 JSON payload
 */
export async function verifyAndDecodeTraineeToken<T = any>(
  signedCookie: string | undefined | null
): Promise<T | null> {
  const isValid = await verifyTraineeToken(signedCookie);
  if (!isValid || !signedCookie) return null;

  try {
    const [dataB64] = signedCookie.split(".");
    const decoder = new TextDecoder("utf-8");
    const dataBytes = fromBase64UrlToBytes(dataB64);
    const dataStr = decoder.decode(dataBytes);
    return JSON.parse(dataStr) as T;
  } catch {
    return null;
  }
}
