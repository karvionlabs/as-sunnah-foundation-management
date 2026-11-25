import { env } from "@/lib/env";

export interface SmsPayload {
  to: string; // Recipient phone e.g. "017XXXXXXXX" or "88017XXXXXXXX"
  message: string;
}

export interface SmsResponse {
  success: boolean;
  messageId?: string;
  error?: string;
}

/**
 * Normalizes phone numbers to standard 11-digit or 880 format
 */
export function normalizePhoneNumber(phone: string): string {
  const cleaned = phone.replace(/[^0-9]/g, "");
  if (cleaned.startsWith("880") && cleaned.length === 13) {
    return cleaned;
  }
  if (cleaned.startsWith("01") && cleaned.length === 11) {
    return `88${cleaned}`;
  }
  return cleaned;
}

/**
 * Dispatches an SMS via SSL Wireless Gateway.
 * If running in development or without valid credentials, it logs and mocks success.
 */
export async function sendSms(payload: SmsPayload): Promise<SmsResponse> {
  const targetPhone = normalizePhoneNumber(payload.to);

  // In development or when using mock keys, mock the dispatch cleanly
  if (
    process.env.NODE_ENV === "development" ||
    env.SSL_WIRELESS_API_KEY === "mock_ssl_wireless_key"
  ) {
    console.log(
      `\x1b[32m[SSL Wireless SMS Dispatch (Mock)]\x1b[0m To: ${targetPhone}\nMessage: ${payload.message}`
    );
    return {
      success: true,
      messageId: `mock_sms_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    };
  }

  try {
    const response = await fetch("https://smsplus.sslwireless.com/api/v3/send-sms", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        api_token: env.SSL_WIRELESS_API_KEY,
        sid: env.SSL_WIRELESS_SID,
        msisdn: targetPhone,
        sms: payload.message,
        csms_id: `ASF_${Date.now()}`,
      }),
    });

    const data = await response.json();
    if (data.status === "SUCCESS") {
      return { success: true, messageId: data.smsinfo?.[0]?.sms_id };
    }
    return { success: false, error: data.status_message || "SMS send failed" };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Network error";
    console.error("[SSL Wireless SMS Error]:", errorMsg);
    return { success: false, error: errorMsg };
  }
}
