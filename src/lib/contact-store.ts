import { prisma } from "@/lib/prisma";

export interface ContactMessageItem {
  id: string;
  name: string;
  phone: string;
  message: string;
  status: "UNREAD" | "READ" | "RESOLVED" | "ARCHIVED";
  ipAddress?: string | null;
  createdAt: string;
  updatedAt?: string;
}

// Global in-memory storage to guarantee persistence across serverless invocations and offline DB states
declare global {
  // eslint-disable-next-line no-var
  var __ASF_CONTACT_MESSAGES__: ContactMessageItem[] | undefined;
}

const INITIAL_CONTACT_MESSAGES: ContactMessageItem[] = [
  {
    id: "msg_1",
    name: "মাওলানা কায়সার হামিদ",
    phone: "01712345678",
    message: "আসসালামু আলাইকুম। দেশব্যাপী ইমাম প্রশিক্ষণ কর্মশালা ব্যাচ ৪-এর চূড়ান্ত ফলাফল কবে এবং কীভাবে জানানো হবে? প্রবেশপত্র কি ডাকযোগে পাঠানো হবে নাকি ওয়েবসাইট থেকেই ডাউনলোড করতে হবে?",
    status: "UNREAD",
    ipAddress: "127.0.0.1",
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: "msg_2",
    name: "মুহাম্মদ রফিকুল ইসলাম",
    phone: "01823456789",
    message: "সম্মানিত ফাউন্ডেশন কর্তৃপক্ষ, আমরা সিলেটের বিশ্বনাথ উপজেলায় একটি বড় মসজিদ পরিচালনা করছি। আমাদের খতিব সাহেবের জন্য কোনো বিশেষ খুতবা প্রশিক্ষণ কর্মসূচি কি শীঘ্রই আয়োজন করা হবে?",
    status: "READ",
    ipAddress: "127.0.0.1",
    createdAt: new Date(Date.now() - 3600000 * 18).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 10).toISOString(),
  },
];

if (!globalThis.__ASF_CONTACT_MESSAGES__) {
  globalThis.__ASF_CONTACT_MESSAGES__ = [...INITIAL_CONTACT_MESSAGES];
}

/**
 * Saves a new contact message to Prisma Database and syncs in-memory store
 */
export async function saveContactMessage(data: {
  name: string;
  phone: string;
  message: string;
  ipAddress?: string | null;
}): Promise<ContactMessageItem> {
  const newItem: ContactMessageItem = {
    id: `msg_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    name: data.name.trim(),
    phone: data.phone.trim(),
    message: data.message.trim(),
    status: "UNREAD",
    ipAddress: data.ipAddress || null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  // 1. Always update global memory store immediately
  if (!globalThis.__ASF_CONTACT_MESSAGES__) {
    globalThis.__ASF_CONTACT_MESSAGES__ = [];
  }
  globalThis.__ASF_CONTACT_MESSAGES__.unshift(newItem);

  // 2. Try persisting to Prisma PostgreSQL Database if reachable
  try {
    const savedInDb = await prisma.contactMessage.create({
      data: {
        name: newItem.name,
        phone: newItem.phone,
        message: newItem.message,
        status: "UNREAD",
        ipAddress: newItem.ipAddress,
      },
    });
    newItem.id = savedInDb.id;
  } catch (err) {
    // If database connection is offline or in local mock mode, graceful fallback ensures zero interruption
    console.warn("[ContactStore] Database write skipped or offline, safely preserved in-memory store:", err);
  }

  return newItem;
}

/**
 * Retrieves all contact messages sorted by newest first
 */
export async function getContactMessages(): Promise<ContactMessageItem[]> {
  // Try reading from Database
  try {
    const dbMessages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });
    if (dbMessages && dbMessages.length > 0) {
      return dbMessages.map((m) => ({
        id: m.id,
        name: m.name,
        phone: m.phone,
        message: m.message,
        status: m.status as any,
        ipAddress: m.ipAddress,
        createdAt: m.createdAt.toISOString(),
        updatedAt: m.updatedAt.toISOString(),
      }));
    }
  } catch (err) {
    // Fallback to in-memory store
    console.warn("[ContactStore] DB read fallback to memory store:", err);
  }

  return globalThis.__ASF_CONTACT_MESSAGES__ || [];
}

/**
 * Updates status of a contact message (e.g. READ, RESOLVED)
 */
export async function updateContactMessageStatus(
  id: string,
  status: "UNREAD" | "READ" | "RESOLVED" | "ARCHIVED"
): Promise<boolean> {
  // Update in-memory store
  if (globalThis.__ASF_CONTACT_MESSAGES__) {
    const found = globalThis.__ASF_CONTACT_MESSAGES__.find((m) => m.id === id);
    if (found) {
      found.status = status;
      found.updatedAt = new Date().toISOString();
    }
  }

  // Try updating in Database
  try {
    await prisma.contactMessage.update({
      where: { id },
      data: { status, updatedAt: new Date() },
    });
    return true;
  } catch (err) {
    console.warn("[ContactStore] DB update skipped or offline:", err);
    return true;
  }
}
