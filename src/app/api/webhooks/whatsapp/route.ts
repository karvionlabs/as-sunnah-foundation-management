import { NextResponse } from "next/server";
import crypto from "crypto";
import { z } from "zod";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import {
  updateWhatsAppDeliveryStatus,
  getAllWhatsAppDeliveryLogs,
  getWhatsAppMessageStatus,
  handleIncomingWhatsAppMessage,
  getTraineeWhatsAppOptIn,
  getAllTraineeWhatsAppOptIns,
} from "@/lib/notifications/whatsapp-store";

// ==============================================================================
// 1. Zod Validation Schemas for Meta WhatsApp Business Webhooks
// ==============================================================================

const metaStatusSchema = z.object({
  id: z.string(), // Meta wamid (e.g. "wamid.HBgL...")
  status: z.enum(["sent", "delivered", "read", "failed"]),
  timestamp: z.union([z.string(), z.number()]),
  recipient_id: z.string().optional(),
  pricing: z
    .object({
      billable: z.boolean().optional(),
      pricing_model: z.string().optional(),
      category: z.string().optional(),
    })
    .optional(),
  conversation: z
    .object({
      id: z.string().optional(),
      expiration_timestamp: z.string().optional(),
      origin: z
        .object({
          type: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  errors: z
    .array(
      z.object({
        code: z.union([z.number(), z.string()]).optional(),
        title: z.string().optional(),
        message: z.string().optional(),
        error_data: z.any().optional(),
      })
    )
    .optional(),
});

const metaWebhookPayloadSchema = z.object({
  object: z.string(),
  entry: z
    .array(
      z.object({
        id: z.string(),
        changes: z
          .array(
            z.object({
              value: z.object({
                messaging_product: z.string().optional(),
                metadata: z
                  .object({
                    display_phone_number: z.string().optional(),
                    phone_number_id: z.string().optional(),
                  })
                  .optional(),
                statuses: z.array(metaStatusSchema).optional(),
                messages: z.array(z.any()).optional(),
              }),
              field: z.string().optional(),
            })
          )
          .optional(),
      })
    )
    .optional(),
});

// ==============================================================================
// 2. Security Helpers: HMAC-SHA256 Signature Verification
// ==============================================================================

function verifyMetaSignature(rawBody: string, signatureHeader: string | null): boolean {
  const appSecret = process.env.WHATSAPP_APP_SECRET;

  // If app secret is not configured or in local development placeholder, allow requests with warning
  if (!appSecret || appSecret === "your_meta_whatsapp_app_secret_here") {
    return true;
  }

  if (!signatureHeader || !signatureHeader.startsWith("sha256=")) {
    return false;
  }

  try {
    const signature = signatureHeader.replace("sha256=", "").trim();
    const computedHmac = crypto
      .createHmac("sha256", appSecret)
      .update(rawBody, "utf8")
      .digest("hex");

    const sigBuf = Buffer.from(signature, "hex");
    const hmacBuf = Buffer.from(computedHmac, "hex");

    if (sigBuf.length !== hmacBuf.length) {
      return false;
    }

    return crypto.timingSafeEqual(sigBuf, hmacBuf);
  } catch (err) {
    console.error("[WhatsAppWebhook] Signature verification error:", err);
    return false;
  }
}

// ==============================================================================
// 3. GET Handler: Meta Webhook Subscription Verification Handshake
// ==============================================================================

export async function GET(req: Request) {
  const url = new URL(req.url);
  const ip = getClientIp(req);

  // Rate limit GET verification requests: 30 requests per minute
  const limiter = rateLimit(`wa-webhook-get-${ip}`, { limit: 30, windowMs: 60000 });
  if (!limiter.success) {
    return new Response("Too Many Requests", { status: 429 });
  }

  const mode = url.searchParams.get("hub.mode");
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");

  // Read webhook inspection / status check parameter (for admin or testing)
  const inspectWamid = url.searchParams.get("wamid");
  const listAll = url.searchParams.get("list");
  const checkPhone = url.searchParams.get("check_phone") || url.searchParams.get("phone");
  const listOptIns = url.searchParams.get("optins");

  if (inspectWamid) {
    const record = await getWhatsAppMessageStatus(inspectWamid);
    return NextResponse.json({ success: true, record });
  }

  if (listAll === "true") {
    const logs = await getAllWhatsAppDeliveryLogs();
    return NextResponse.json({ success: true, count: logs.length, logs });
  }

  if (checkPhone) {
    const optIn = await getTraineeWhatsAppOptIn(checkPhone);
    return NextResponse.json({ success: true, optIn });
  }

  if (listOptIns === "true") {
    const optins = await getAllTraineeWhatsAppOptIns();
    return NextResponse.json({ success: true, count: optins.length, optins });
  }

  // Verification Token from .env (with secure default fallback)
  const expectedVerifyToken =
    process.env.WHATSAPP_VERIFY_TOKEN || "as_sunnah_whatsapp_webhook_token_2026";

  if (mode === "subscribe" && token === expectedVerifyToken) {
    console.log("[WhatsAppWebhook] Meta verification handshake succeeded!");
    return new Response(challenge || "OK", {
      status: 200,
      headers: {
        "Content-Type": "text/plain",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  console.warn(`[WhatsAppWebhook] Verification token mismatch. Expected: ${expectedVerifyToken}, received: ${token}`);
  return NextResponse.json(
    {
      success: false,
      error: "Verification token mismatch or invalid hub.mode",
    },
    { status: 403 }
  );
}

// ==============================================================================
// 4. POST Handler: Meta WhatsApp Delivery Status & Message Event Processing
// ==============================================================================

export async function POST(req: Request) {
  const ip = getClientIp(req);

  // Rate Limiting: 120 requests/minute per IP to handle legitimate Meta webhooks while preventing DDoS
  const limiter = rateLimit(`wa-webhook-post-${ip}`, { limit: 120, windowMs: 60000 });
  if (!limiter.success) {
    return NextResponse.json(
      { success: false, error: "Rate limit exceeded. Please retry shortly." },
      { status: 429 }
    );
  }

  let rawBody = "";
  try {
    rawBody = await req.text();
  } catch (err: any) {
    return NextResponse.json({ success: false, error: "Invalid body" }, { status: 400 });
  }

  // Verify Meta HMAC-SHA256 signature if app secret is set
  const signatureHeader = req.headers.get("x-hub-signature-256");
  const isSignatureValid = verifyMetaSignature(rawBody, signatureHeader);

  if (!isSignatureValid) {
    console.warn(`[WhatsAppWebhook] Invalid X-Hub-Signature-256 header from IP ${ip}`);
    return NextResponse.json(
      { success: false, error: "Unauthorized: Invalid signature" },
      { status: 401 }
    );
  }

  let jsonPayload: any;
  try {
    jsonPayload = JSON.parse(rawBody);
  } catch (err) {
    return NextResponse.json({ success: false, error: "Invalid JSON format" }, { status: 400 });
  }

  // Safe schema validation
  const parseResult = metaWebhookPayloadSchema.safeParse(jsonPayload);
  if (!parseResult.success) {
    console.warn(
      "[WhatsAppWebhook] Payload structure not strictly matching Meta schema, parsing best-effort:",
      parseResult.error.errors[0]?.message
    );
  }

  const payload = parseResult.success ? parseResult.data : jsonPayload;

  // Process delivery status updates & incoming messages
  let updatedCount = 0;
  const processedStatuses: any[] = [];
  const processedIncomingMessages: any[] = [];

  try {
    const entries = Array.isArray(payload?.entry) ? payload.entry : [];

    for (const entry of entries) {
      const changes = Array.isArray(entry.changes) ? entry.changes : [];
      for (const change of changes) {
        const value = change.value;
        if (!value) continue;

        // 1. Process Status Updates: "sent" | "delivered" | "read" | "failed"
        if (Array.isArray(value.statuses)) {
          for (const statusItem of value.statuses) {
            const wamid = statusItem.id;
            const status = statusItem.status;
            const timestamp = statusItem.timestamp;
            const recipientPhone = statusItem.recipient_id;
            const pricingCategory = statusItem.pricing?.category;

            let errorCode: string | number | undefined;
            let errorMessage: string | undefined;

            if (Array.isArray(statusItem.errors) && statusItem.errors.length > 0) {
              const firstErr = statusItem.errors[0];
              errorCode = firstErr.code;
              errorMessage = firstErr.message || firstErr.title;
            }

            // Update database and in-memory delivery store
            const updatedRecord = await updateWhatsAppDeliveryStatus({
              wamid,
              status,
              recipientPhone,
              timestamp,
              errorCode,
              errorMessage,
              pricingCategory,
              rawPayload: statusItem,
            });

            updatedCount++;
            processedStatuses.push({
              wamid: updatedRecord.wamid,
              status: updatedRecord.status,
              recipient: updatedRecord.recipientPhone,
              updatedAt: updatedRecord.updatedAt,
            });

            console.log(
              `\x1b[32m[WhatsApp Webhook Status Update]\x1b[0m WAMID: ${wamid} | Status: ${status.toUpperCase()} | Recipient: ${recipientPhone || "N/A"}`
            );
          }
        }

        // 2. Process incoming messages from Imams (24-hr Free Customer Service Window & Auto-reply)
        if (Array.isArray(value.messages)) {
          for (const msg of value.messages) {
            const fromPhone = msg.from;
            const bodyText = msg.text?.body || "";
            const incomingResult = await handleIncomingWhatsAppMessage({
              from: fromPhone,
              messageId: msg.id,
              body: bodyText,
              timestamp: msg.timestamp,
            });

            processedIncomingMessages.push({
              from: fromPhone,
              phone: incomingResult.optInRecord.phone,
              name: incomingResult.optInRecord.name,
              lastIncomingWhatsappAt: incomingResult.optInRecord.lastIncomingWhatsappAt,
              freeWindowExpiresAt: incomingResult.optInRecord.freeWindowExpiresAt,
              autoReplySent: incomingResult.autoReplySent,
              autoReplyMessageId: incomingResult.autoReplyMessageId,
            });

            console.log(
              `\x1b[34m[WhatsApp Incoming Message & Opt-In Handled]\x1b[0m From: ${fromPhone} | AutoReply: ${
                incomingResult.autoReplySent ? "SENT" : "FAILED"
              }`
            );
          }
        }
      }
    }

    // Always acknowledge Meta with 200 OK so webhooks are marked successfully delivered
    return NextResponse.json({
      success: true,
      message: "Meta WhatsApp Webhook processed successfully",
      processedStatusesCount: updatedCount,
      processedIncomingCount: processedIncomingMessages.length,
      updates: processedStatuses,
      incomingMessages: processedIncomingMessages,
    });
  } catch (error: any) {
    console.error("[WhatsAppWebhook] Processing exception:", error);
    // Return 200 to avoid infinite retry loops from Meta for corrupted payloads, but log error
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Internal error processing webhook",
      },
      { status: 200 }
    );
  }
}
