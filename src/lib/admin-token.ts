export const ADMIN_COOKIE_NAME = "asf_admin_session";
export const ADMIN_SECRET = process.env.ADMIN_JWT_SECRET || "as_sunnah_central_admin_secure_key_2026";

export interface AdminPayload {
  role: string;
  issuedAt: number;
  expiresAt: number;
}

// Convert Uint8Array to base64url
function toBase64Url(buffer: Uint8Array): string {
  let binary = "";
  const len = buffer.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(buffer[i]);
  }
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

// Convert base64url string to utf-8 text
function fromBase64Url(base64Url: string): string {
  let base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4) {
    base64 += "=";
  }
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder("utf-8").decode(bytes);
}

// Create cryptographically signed token (HMAC-SHA256 via Web Crypto API)
export async function createAdminToken(): Promise<string> {
  const payload: AdminPayload = {
    role: "ADMIN",
    issuedAt: Date.now(),
    expiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  };
  const encoder = new TextEncoder();
  const data = toBase64Url(encoder.encode(JSON.stringify(payload)));

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(ADMIN_SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const sigBuffer = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
  const signature = toBase64Url(new Uint8Array(sigBuffer));
  return `${data}.${signature}`;
}

// Verify HMAC-SHA256 signature and expiration (Edge-compatible Web Crypto API)
export async function verifyAdminToken(token: string): Promise<boolean> {
  try {
    if (!token || typeof token !== "string") return false;
    const parts = token.split(".");
    if (parts.length !== 2) return false;
    const [data, signature] = parts;

    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(ADMIN_SECRET),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );

    const sigBuffer = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
    const expectedSig = toBase64Url(new Uint8Array(sigBuffer));

    // Constant-time length and character check
    if (signature.length !== expectedSig.length) {
      return false;
    }
    let diff = 0;
    for (let i = 0; i < signature.length; i++) {
      diff |= signature.charCodeAt(i) ^ expectedSig.charCodeAt(i);
    }
    if (diff !== 0) {
      return false;
    }

    const payloadJson = fromBase64Url(data);
    const payload: AdminPayload = JSON.parse(payloadJson);
    if (payload.role !== "ADMIN" || payload.expiresAt < Date.now()) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}
