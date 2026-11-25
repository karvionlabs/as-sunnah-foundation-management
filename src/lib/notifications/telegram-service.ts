/**
 * Telegram Bot API Modular Service for As-Sunnah Foundation
 * Supports @AsSunnahAlertsBot broadcast channel and individual imam notifications.
 */

export interface TelegramMessagePayload {
  chatId?: string; // e.g. "@assunnah_imams_alerts" or numeric chat_id
  text: string;
  parseMode?: "Markdown" | "HTML";
  disableWebPagePreview?: boolean;
  latitude?: number;
  longitude?: number;
  title?: string;
}

export interface TelegramSendResult {
  success: boolean;
  messageId?: string;
  chatId: string;
  simulated?: boolean;
  error?: string;
}

export class TelegramBotService {
  private botToken: string | undefined;
  private defaultChannel: string;
  private enabled: boolean = true;

  constructor() {
    this.botToken = process.env.TELEGRAM_BOT_TOKEN;
    this.defaultChannel = process.env.TELEGRAM_DEFAULT_CHANNEL_ID || "@assunnah_imams_alerts";
  }

  public isConfigured(): boolean {
    return Boolean(this.botToken);
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(status: boolean): void {
    this.enabled = status;
  }

  public async sendMessage(payload: TelegramMessagePayload): Promise<TelegramSendResult> {
    const targetChat = payload.chatId || this.defaultChannel;

    if (!this.enabled) {
      return {
        success: false,
        chatId: targetChat,
        error: "Telegram বট চ্যানেল অ্যাডমিন সেটিংস থেকে নিষ্ক্রিয় করা আছে।",
      };
    }

    if (!this.isConfigured() || process.env.NODE_ENV !== "production") {
      console.log(
        `\x1b[34m[Telegram Bot API (Simulated)]\x1b[0m Chat: ${targetChat}\nText: ${payload.text}`
      );
      return {
        success: true,
        messageId: `tg_${Date.now()}_simulated`,
        chatId: targetChat,
        simulated: true,
      };
    }

    try {
      const url = `https://api.telegram.org/bot${this.botToken}/sendMessage`;
      const formattedText = payload.title
        ? `*${payload.title}*\n\n${payload.text}`
        : payload.text;

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: targetChat,
          text: formattedText,
          parse_mode: payload.parseMode || "Markdown",
          disable_web_page_preview: payload.disableWebPagePreview || false,
        }),
      });

      const data = await response.json();
      if (!data.ok) {
        return {
          success: false,
          chatId: targetChat,
          error: data.description || "Telegram বার্তা প্রেরণে ত্রুটি",
        };
      }

      return {
        success: true,
        messageId: String(data.result?.message_id),
        chatId: targetChat,
      };
    } catch (err: any) {
      return {
        success: false,
        chatId: targetChat,
        error: err.message,
      };
    }
  }
}

export const telegramService = new TelegramBotService();
