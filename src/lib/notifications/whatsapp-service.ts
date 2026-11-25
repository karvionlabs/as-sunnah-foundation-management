/**
 * Meta WhatsApp Cloud API Modular Service for As-Sunnah Foundation
 * Allows sending direct template messages, custom notifications, and PDF attachments.
 */

export interface WhatsAppMessagePayload {
  to: string; // Recipient phone e.g. "88017XXXXXXXX" or "017XXXXXXXX"
  body: string;
  previewUrl?: boolean;
  documentUrl?: string;
  documentFilename?: string;
  templateName?: string;
  templateLanguage?: string;
  templateComponents?: any[];
}

export interface WhatsAppSendResult {
  success: boolean;
  messageId?: string;
  to: string;
  simulated?: boolean;
  error?: string;
}

export class WhatsAppCloudService {
  private token: string | undefined;
  private phoneNumberId: string | undefined;
  private businessAccountId: string | undefined;
  private enabled: boolean = true;

  constructor() {
    this.token = process.env.WHATSAPP_CLOUD_API_TOKEN;
    this.phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    this.businessAccountId = process.env.WHATSAPP_BUSINESS_ACCOUNT_ID;
  }

  public isConfigured(): boolean {
    return Boolean(this.token && this.phoneNumberId);
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(status: boolean): void {
    this.enabled = status;
  }

  public formatPhoneNumber(phone: string): string {
    const cleaned = phone.replace(/[^0-9]/g, "");
    if (cleaned.startsWith("880") && cleaned.length === 13) return cleaned;
    if (cleaned.startsWith("01") && cleaned.length === 11) return `88${cleaned}`;
    return cleaned;
  }

  public async sendMessage(payload: WhatsAppMessagePayload): Promise<WhatsAppSendResult> {
    if (!this.enabled) {
      return {
        success: false,
        to: payload.to,
        error: "WhatsApp চ্যানেল অ্যাডমিন সেটিংস থেকে নিষ্ক্রিয় করা আছে।",
      };
    }

    const formattedTo = this.formatPhoneNumber(payload.to);

    // If credentials not set in environment or in local development, return simulated success
    if (!this.isConfigured() || process.env.NODE_ENV !== "production") {
      console.log(
        `\x1b[32m[Meta WhatsApp Cloud API (Simulated)]\x1b[0m To: ${formattedTo}\nMessage: ${payload.body}`
      );
      return {
        success: true,
        messageId: `wamid.HBgL${Date.now()}SIMULATED`,
        to: formattedTo,
        simulated: true,
      };
    }

    try {
      const url = `https://graph.facebook.com/v19.0/${this.phoneNumberId}/messages`;
      const body = payload.documentUrl
        ? {
            messaging_product: "whatsapp",
            recipient_type: "individual",
            to: formattedTo,
            type: "document",
            document: {
              link: payload.documentUrl,
              filename: payload.documentFilename || "As-Sunnah-Notice.pdf",
              caption: payload.body,
            },
          }
        : {
            messaging_product: "whatsapp",
            recipient_type: "individual",
            to: formattedTo,
            type: "text",
            text: {
              preview_url: payload.previewUrl ?? true,
              body: payload.body,
            },
          };

      const response = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();
      if (!response.ok) {
        return {
          success: false,
          to: formattedTo,
          error: data.error?.message || "WhatsApp বার্তা প্রেরণে ত্রুটি",
        };
      }

      return {
        success: true,
        messageId: data.messages?.[0]?.id || `wamid.${Date.now()}`,
        to: formattedTo,
      };
    } catch (err: any) {
      return {
        success: false,
        to: formattedTo,
        error: err.message,
      };
    }
  }
}

export const whatsAppService = new WhatsAppCloudService();
