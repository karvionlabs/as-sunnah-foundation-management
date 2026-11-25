import QRCode from "qrcode";

export interface QrPassPayload {
  token: string;
  trackingNumber: string;
  eventSlug: string;
  candidateName: string;
}

/**
 * Generates an SVG or PNG data URL for digital entry passes
 */
export async function generateQrPassDataUrl(payload: QrPassPayload): Promise<string> {
  const qrString = JSON.stringify({
    token: payload.token,
    t: payload.trackingNumber,
    s: payload.eventSlug,
  });

  return QRCode.toDataURL(qrString, {
    errorCorrectionLevel: "H",
    margin: 2,
    width: 320,
    color: {
      dark: "#047857", // Signature As-Sunnah Green
      light: "#FFFFFF",
    },
  });
}

/**
 * Parses and verifies raw text from a scanned QR pass
 */
export function parseQrPassText(text: string): { token: string; trackingNumber?: string } | null {
  try {
    const parsed = JSON.parse(text);
    if (parsed.token) {
      return {
        token: parsed.token,
        trackingNumber: parsed.t,
      };
    }
    return null;
  } catch {
    // If raw string token is scanned
    if (text && text.trim().length > 10) {
      return { token: text.trim() };
    }
    return null;
  }
}
