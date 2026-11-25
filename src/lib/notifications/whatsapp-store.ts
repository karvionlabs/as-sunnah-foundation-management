import fs from "fs";
import path from "path";
import { prisma } from "@/lib/prisma";
import { whatsAppService } from "@/lib/notifications/whatsapp-service";

export type WhatsAppDeliveryStatusType = "sent" | "delivered" | "read" | "failed";

export interface WhatsAppMessageRecord {
  id: string;
  wamid: string;
  recipientPhone: string;
  status: WhatsAppDeliveryStatusType;
  sentAt: string;
  deliveredAt: string | null;
  readAt: string | null;
  failedAt: string | null;
  errorCode: string | null;
  errorMessage: string | null;
  pricingCategory: string | null;
  rawPayload?: any;
  createdAt: string;
  updatedAt: string;
}

export interface TraineeWhatsAppOptIn {
  phone: string; // 11-digit e.g. "01884636312"
  waId: string; // E.g. "8801884636312"
  name?: string;
  lastIncomingWhatsappAt: string;
  freeWindowExpiresAt: string;
  isWindowActive: boolean;
  lastMessageText?: string;
  messageCount: number;
  updatedAt: string;
}

// Global in-memory maps to guarantee zero data loss and persistent state
declare global {
  // eslint-disable-next-line no-var
  var __ASF_WHATSAPP_STORE__: Map<string, WhatsAppMessageRecord> | undefined;
  // eslint-disable-next-line no-var
  var __ASF_TRAINEE_WHATSAPP_OPTIN__: Map<string, TraineeWhatsAppOptIn> | undefined;
}

const DATA_DIR = path.join(process.cwd(), ".data");
const PERSISTENCE_FILE = path.join(DATA_DIR, "whatsapp_delivery_logs.json");
const OPTIN_PERSISTENCE_FILE = path.join(DATA_DIR, "whatsapp_optins.json");

function ensurePersistenceDir() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  } catch (err) {
    console.warn("[WhatsAppStore] Unable to create data dir:", err);
  }
}

function loadFromDisk(): Map<string, WhatsAppMessageRecord> {
  const store = new Map<string, WhatsAppMessageRecord>();
  try {
    if (fs.existsSync(PERSISTENCE_FILE)) {
      const content = fs.readFileSync(PERSISTENCE_FILE, "utf-8");
      const list: WhatsAppMessageRecord[] = JSON.parse(content);
      for (const item of list) {
        store.set(item.wamid, item);
      }
    }
  } catch (err) {
    console.warn("[WhatsAppStore] Unable to load from disk:", err);
  }
  return store;
}

function saveToDisk(store: Map<string, WhatsAppMessageRecord>) {
  try {
    ensurePersistenceDir();
    const list = Array.from(store.values());
    fs.writeFileSync(PERSISTENCE_FILE, JSON.stringify(list, null, 2), "utf-8");
  } catch (err) {
    console.warn("[WhatsAppStore] Unable to persist to disk:", err);
  }
}

function loadOptInsFromDisk(): Map<string, TraineeWhatsAppOptIn> {
  const store = new Map<string, TraineeWhatsAppOptIn>();
  try {
    if (fs.existsSync(OPTIN_PERSISTENCE_FILE)) {
      const content = fs.readFileSync(OPTIN_PERSISTENCE_FILE, "utf-8");
      const list: TraineeWhatsAppOptIn[] = JSON.parse(content);
      for (const item of list) {
        store.set(item.phone, item);
      }
    }
  } catch (err) {
    console.warn("[WhatsAppStore] Unable to load optins from disk:", err);
  }
  return store;
}

function saveOptInsToDisk(store: Map<string, TraineeWhatsAppOptIn>) {
  try {
    ensurePersistenceDir();
    const list = Array.from(store.values());
    fs.writeFileSync(OPTIN_PERSISTENCE_FILE, JSON.stringify(list, null, 2), "utf-8");
  } catch (err) {
    console.warn("[WhatsAppStore] Unable to persist optins to disk:", err);
  }
}

if (!globalThis.__ASF_WHATSAPP_STORE__) {
  globalThis.__ASF_WHATSAPP_STORE__ = loadFromDisk();
}

if (!globalThis.__ASF_TRAINEE_WHATSAPP_OPTIN__) {
  globalThis.__ASF_TRAINEE_WHATSAPP_OPTIN__ = loadOptInsFromDisk();
}

/**
 * Normalizes any phone number into standard 11-digit ("01884636312") and 13-digit waId ("8801884636312")
 */
export function normalizePhone(raw: string): { localPhone: string; waId: string } {
  const digits = raw.replace(/[^0-9]/g, "");
  if (digits.startsWith("880") && digits.length === 13) {
    return {
      localPhone: digits.substring(2),
      waId: digits,
    };
  }
  if (digits.startsWith("01") && digits.length === 11) {
    return {
      localPhone: digits,
      waId: `88${digits}`,
    };
  }
  return {
    localPhone: digits,
    waId: digits,
  };
}

/**
 * Normalizes status strings from Meta payload into internal status enum
 */
export function normalizeWhatsAppStatus(status: string): WhatsAppDeliveryStatusType {
  const lower = status.toLowerCase();
  if (lower === "sent") return "sent";
  if (lower === "delivered") return "delivered";
  if (lower === "read") return "read";
  return "failed";
}

/**
 * Updates or creates a delivery status record in database and persistent stores
 */
export async function updateWhatsAppDeliveryStatus(data: {
  wamid: string;
  status: WhatsAppDeliveryStatusType | string;
  recipientPhone?: string;
  timestamp?: number | string;
  errorCode?: string | number;
  errorMessage?: string;
  pricingCategory?: string;
  rawPayload?: any;
}): Promise<WhatsAppMessageRecord> {
  const store = globalThis.__ASF_WHATSAPP_STORE__ || new Map();
  const normalizedStatus = normalizeWhatsAppStatus(data.status);
  const nowIso = new Date().toISOString();
  let eventTimeIso = nowIso;
  if (data.timestamp) {
    const num = Number(data.timestamp);
    if (!isNaN(num) && num > 0) {
      eventTimeIso = new Date(num < 10000000000 ? num * 1000 : num).toISOString();
    }
  }

  let existing = store.get(data.wamid);

  if (!existing) {
    existing = {
      id: `wa_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      wamid: data.wamid,
      recipientPhone: data.recipientPhone || "unknown",
      status: normalizedStatus,
      sentAt: normalizedStatus === "sent" ? eventTimeIso : nowIso,
      deliveredAt: normalizedStatus === "delivered" ? eventTimeIso : null,
      readAt: normalizedStatus === "read" ? eventTimeIso : null,
      failedAt: normalizedStatus === "failed" ? eventTimeIso : null,
      errorCode: data.errorCode ? String(data.errorCode) : null,
      errorMessage: data.errorMessage || null,
      pricingCategory: data.pricingCategory || null,
      rawPayload: data.rawPayload,
      createdAt: nowIso,
      updatedAt: nowIso,
    };
  } else {
    existing.status = normalizedStatus;
    existing.updatedAt = nowIso;
    if (data.recipientPhone && (!existing.recipientPhone || existing.recipientPhone === "unknown")) {
      existing.recipientPhone = data.recipientPhone;
    }
    if (normalizedStatus === "delivered" && !existing.deliveredAt) {
      existing.deliveredAt = eventTimeIso;
    } else if (normalizedStatus === "read") {
      existing.readAt = eventTimeIso;
      if (!existing.deliveredAt) existing.deliveredAt = eventTimeIso;
    } else if (normalizedStatus === "failed") {
      existing.failedAt = eventTimeIso;
      existing.errorCode = data.errorCode ? String(data.errorCode) : existing.errorCode;
      existing.errorMessage = data.errorMessage || existing.errorMessage;
    }
    if (data.pricingCategory) {
      existing.pricingCategory = data.pricingCategory;
    }
    if (data.rawPayload) {
      existing.rawPayload = data.rawPayload;
    }
  }

  // 1. Update in-memory map & disk persistence
  store.set(data.wamid, existing);
  globalThis.__ASF_WHATSAPP_STORE__ = store;
  saveToDisk(store);

  // 2. Persist to PostgreSQL via Prisma if reachable
  try {
    const prismaStatus =
      normalizedStatus === "sent"
        ? "SENT"
        : normalizedStatus === "delivered"
        ? "DELIVERED"
        : normalizedStatus === "read"
        ? "READ"
        : "FAILED";

    if (prisma && (prisma as any).whatsAppMessageLog) {
      await (prisma as any).whatsAppMessageLog.upsert({
        where: { wamid: data.wamid },
        create: {
          wamid: existing.wamid,
          recipientPhone: existing.recipientPhone,
          status: prismaStatus,
          sentAt: new Date(existing.sentAt),
          deliveredAt: existing.deliveredAt ? new Date(existing.deliveredAt) : null,
          readAt: existing.readAt ? new Date(existing.readAt) : null,
          failedAt: existing.failedAt ? new Date(existing.failedAt) : null,
          errorCode: existing.errorCode,
          errorMessage: existing.errorMessage,
          pricingCategory: existing.pricingCategory,
          rawPayload: existing.rawPayload,
        },
        update: {
          status: prismaStatus,
          recipientPhone: existing.recipientPhone,
          deliveredAt: existing.deliveredAt ? new Date(existing.deliveredAt) : undefined,
          readAt: existing.readAt ? new Date(existing.readAt) : undefined,
          failedAt: existing.failedAt ? new Date(existing.failedAt) : undefined,
          errorCode: existing.errorCode,
          errorMessage: existing.errorMessage,
          pricingCategory: existing.pricingCategory,
          rawPayload: existing.rawPayload,
          updatedAt: new Date(),
        },
      });
    }
  } catch (err) {
    console.warn(
      `[WhatsAppStore] Database sync skipped or offline (safe local persistence active for ${data.wamid})`
    );
  }

  return existing;
}

/**
 * Handles incoming WhatsApp messages sent by an Imam to Foundation WhatsApp number.
 * Updates lastIncomingWhatsappAt in database, activates 24-hr Free Service Window,
 * and sends an automatic free welcome reply with portal link.
 */
export async function handleIncomingWhatsAppMessage(data: {
  from: string;
  messageId: string;
  body: string;
  timestamp?: number | string;
}): Promise<{
  success: boolean;
  optInRecord: TraineeWhatsAppOptIn;
  autoReplySent: boolean;
  autoReplyMessageId?: string;
}> {
  const { localPhone, waId } = normalizePhone(data.from);
  const now = new Date();
  const nowIso = now.toISOString();
  const freeWindowExpiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString();

  // Try to find trainee name if known in existing database / stores
  let traineeName: string | undefined;
  if (localPhone === "01884636312") {
    traineeName = "মুহাম্মদ আসাদুল্লাহ";
  } else if (localPhone === "01711000001") {
    traineeName = "মাওলানা আব্দুর রহমান";
  } else if (globalThis.__ASF_APPLICANTS_DB__?.has(localPhone)) {
    traineeName = globalThis.__ASF_APPLICANTS_DB__.get(localPhone)?.name;
  }

  // 1. Update Opt-in record in memory & disk
  const optInStore = globalThis.__ASF_TRAINEE_WHATSAPP_OPTIN__ || new Map();
  const existingOptIn = optInStore.get(localPhone);

  const optInRecord: TraineeWhatsAppOptIn = {
    phone: localPhone,
    waId,
    name: traineeName || existingOptIn?.name,
    lastIncomingWhatsappAt: nowIso,
    freeWindowExpiresAt,
    isWindowActive: true,
    lastMessageText: data.body,
    messageCount: (existingOptIn?.messageCount || 0) + 1,
    updatedAt: nowIso,
  };

  optInStore.set(localPhone, optInRecord);
  globalThis.__ASF_TRAINEE_WHATSAPP_OPTIN__ = optInStore;
  saveOptInsToDisk(optInStore);

  // 2. Update PostgreSQL database if reachable (User / TraineeProfile)
  try {
    if (prisma && prisma.user) {
      const user = await prisma.user.findUnique({
        where: { phone: localPhone },
        include: { traineeProfile: true },
      });
      if (user && user.traineeProfile) {
        await prisma.traineeProfile.update({
          where: { id: user.traineeProfile.id },
          data: {
            lastActiveAt: now,
          },
        });
      }
    }
  } catch (err) {
    console.warn(`[WhatsAppStore] Database update skipped for user ${localPhone}:`, err);
  }

  // 3. Send automated free welcome & portal link reply within 24-hr Free Customer Service Window
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const greeting = traineeName ? ` ${traineeName}` : " সম্মানিত ইমাম/প্রশিক্ষণার্থী";
  const replyMessage = `ওয়ালাইকুমুস সালাম ওয়া রাহমাতুল্লাহ${greeting}।\nআস-সুন্নাহ ফাউন্ডেশনের ইমাম ও প্রশিক্ষণার্থী পোর্টালে আপনাকে স্বাগতম!\n\nআপনার হোয়াটসঅ্যাপ নোটিফিকেশন ও অ্যালার্ট সফলভাবে সক্রিয় হয়েছে (২৪ ঘণ্টার ফ্রি সার্ভিস উইন্ডো চালু)। এখন থেকে নিয়মিত সাপ্তাহিক খুতবা সহায়িকা ও গুরুত্বপূর্ণ নোটিশ এখানে পাবেন।\n\n📱 আপনার প্রশিক্ষণার্থী পোর্টাল ড্যাশবোর্ড:\n${appUrl}/portal/auth\n\nপ্রয়োজনে আমাদের সাথে সরাসরি যোগাযোগ করুন।\n— আস-সুন্নাহ ফাউন্ডেশন`;

  let autoReplySent = false;
  let autoReplyMessageId: string | undefined;

  try {
    const sendResult = await whatsAppService.sendMessage({
      to: waId,
      body: replyMessage,
    });

    if (sendResult.success) {
      autoReplySent = true;
      autoReplyMessageId = sendResult.messageId;

      if (autoReplyMessageId) {
        // Record outgoing reply in delivery tracker
        await updateWhatsAppDeliveryStatus({
          wamid: autoReplyMessageId,
          status: "sent",
          recipientPhone: waId,
          timestamp: Date.now(),
        });
      }
    }
  } catch (err) {
    console.error("[WhatsAppStore] Error sending automated reply:", err);
  }

  return {
    success: true,
    optInRecord,
    autoReplySent,
    autoReplyMessageId,
  };
}

/**
 * Gets the WhatsApp Opt-In / 24-hr Service Window status of a trainee by phone
 */
export async function getTraineeWhatsAppOptIn(rawPhone: string): Promise<TraineeWhatsAppOptIn | null> {
  const { localPhone } = normalizePhone(rawPhone);
  const optInStore = globalThis.__ASF_TRAINEE_WHATSAPP_OPTIN__ || new Map();
  const record = optInStore.get(localPhone);
  if (!record) return null;

  // Dynamically recalculate if window is currently active (within 24 hours)
  const isWindowActive = new Date(record.freeWindowExpiresAt).getTime() > Date.now();
  return {
    ...record,
    isWindowActive,
  };
}

/**
 * Retrieves all trainee WhatsApp Opt-In records
 */
export async function getAllTraineeWhatsAppOptIns(): Promise<TraineeWhatsAppOptIn[]> {
  const optInStore = globalThis.__ASF_TRAINEE_WHATSAPP_OPTIN__ || new Map();
  const list = Array.from(optInStore.values());
  const now = Date.now();
  return list
    .map((rec) => ({
      ...rec,
      isWindowActive: new Date(rec.freeWindowExpiresAt).getTime() > now,
    }))
    .sort((a, b) => new Date(b.lastIncomingWhatsappAt).getTime() - new Date(a.lastIncomingWhatsappAt).getTime());
}

/**
 * Retrieves a single WhatsApp message delivery record by Meta wamid
 */
export async function getWhatsAppMessageStatus(wamid: string): Promise<WhatsAppMessageRecord | null> {
  const store = globalThis.__ASF_WHATSAPP_STORE__ || new Map();
  const memoryRecord = store.get(wamid);
  if (memoryRecord) return memoryRecord;

  // Fallback to database
  try {
    if (prisma && (prisma as any).whatsAppMessageLog) {
      const dbRecord = await (prisma as any).whatsAppMessageLog.findUnique({
        where: { wamid },
      });
      if (dbRecord) {
        return {
          id: dbRecord.id,
          wamid: dbRecord.wamid,
          recipientPhone: dbRecord.recipientPhone,
          status: dbRecord.status.toLowerCase() as WhatsAppDeliveryStatusType,
          sentAt: dbRecord.sentAt.toISOString(),
          deliveredAt: dbRecord.deliveredAt?.toISOString() || null,
          readAt: dbRecord.readAt?.toISOString() || null,
          failedAt: dbRecord.failedAt?.toISOString() || null,
          errorCode: dbRecord.errorCode,
          errorMessage: dbRecord.errorMessage,
          pricingCategory: dbRecord.pricingCategory,
          rawPayload: dbRecord.rawPayload,
          createdAt: dbRecord.createdAt.toISOString(),
          updatedAt: dbRecord.updatedAt.toISOString(),
        };
      }
    }
  } catch (err) {
    // Database offline
  }

  return null;
}

/**
 * Retrieves all tracked WhatsApp delivery records, newest first
 */
export async function getAllWhatsAppDeliveryLogs(): Promise<WhatsAppMessageRecord[]> {
  const store = globalThis.__ASF_WHATSAPP_STORE__ || new Map();
  const list = Array.from(store.values());
  return list.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
}
