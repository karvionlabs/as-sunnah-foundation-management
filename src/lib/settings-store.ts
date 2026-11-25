import fs from 'fs';
import path from 'path';
import { prisma } from "@/lib/prisma";

export interface FeatureFlagItem {
  id: string;
  key: string;
  name: string;
  description: string | null;
  isEnabled: boolean;
  category: "MODULE" | "INTEGRATION" | "PORTAL" | string;
  metadata?: Record<string, unknown> | null;
  updatedBy?: string | null;
  updatedAt: string;
}

export interface SystemSettingItem {
  id: string;
  key: string;
  value: string;
  valueType: "STRING" | "BOOLEAN" | "NUMBER" | "JSON";
  category: string;
  description: string | null;
  isPublic: boolean;
  updatedBy?: string | null;
  updatedAt: string;
}

// -------------------------------------------------------------
// Initial Seed Data for Feature Flags and System Settings
// -------------------------------------------------------------
const INITIAL_FEATURE_FLAGS: FeatureFlagItem[] = [
  {
    id: "flag_payment_gateway",
    key: "payment_gateway",
    name: "অনলাইন পেমেন্ট ও অনুদান গেটওয়ে",
    description: "বিকাশ, নগদ ও ভিসা/মাস্টারকার্ডের মাধ্যমে অনুদান ও কর্মশালা রেজিস্ট্রেশন ফি গ্রহণ মডিউল",
    isEnabled: false,
    category: "MODULE",
    metadata: {
      providers: ["bKash", "Nagad", "SSLCommerz"],
      activeProvider: "bKash",
      allowDonations: true,
      allowRegistrationFees: true,
    },
    updatedBy: "System Seeder",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "flag_live_webinar",
    key: "live_webinar",
    name: "আস-সুন্নাহ লাইভ ভার্চুয়াল ওয়েবিনার",
    description: "শায়খ আহমাদুল্লাহ ও আন্তর্জাতিক স্কলারদের লাইভ আলোচনা, প্রশ্নোত্তর ও ভার্চুয়াল কনফারেন্স মডিউল",
    isEnabled: false,
    category: "MODULE",
    metadata: {
      upcomingTitle: "শায়খ আহমাদুল্লাহর সাথে উন্মুক্ত প্রশ্নোত্তর ও সরাসরি নসিহত",
      platform: "Zoom & WebRTC Live",
      meetingTime: "প্রতি মাসের শেষ শুক্রবার রাত ৯:০০ মিনিট",
      joinUrl: "https://zoom.us/j/assunnah-live",
    },
    updatedBy: "System Seeder",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "flag_bot_notifications",
    key: "bot_notifications",
    name: "হোয়াটসঅ্যাপ ও টেলিগ্রাম অটোমেশন বট",
    description: "ইমাম ও সাধারণ অংশগ্রহণকারীদের নিকট তাৎক্ষণিক নোটিফিকেশন, জুমার খুতবা ও হালাকা অ্যালার্ট প্রেরণ",
    isEnabled: true,
    category: "INTEGRATION",
    metadata: {
      channels: ["whatsapp", "telegram"],
      whatsappNumber: "+8801700000000",
      telegramBotUsername: "@assunnah_foundation_bot",
    },
    updatedBy: "System Seeder",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "flag_public_hall_booking",
    key: "public_hall_booking",
    name: "আস-সুন্নাহ অডিটোরিয়াম ও মিলনায়তন বুকিং",
    description: "ইসলামিক গবেষণা ও দাওয়াহ সেমিনারের জন্য আস-সুন্নাহ কমপ্লেক্স কনফারেন্স রুম রিকোয়েস্ট",
    isEnabled: false,
    category: "MODULE",
    metadata: {
      hallCapacity: 350,
      location: "আফতাবনগর, ঢাকা",
    },
    updatedBy: "System Seeder",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "flag_interactive_dawah_qna",
    key: "interactive_dawah_qna",
    name: "দাওয়াতুস সুন্নাহ প্রশ্নোত্তর ও ফতোয়া পোর্টাল",
    description: "সাধারণ নাগরিক ও প্রশিক্ষণপ্রাপ্ত ইমামদের সমকালীন ফিকহি ও সমাজকল্যাণমূলক প্রশ্নোত্তর ফোরাম",
    isEnabled: false,
    category: "PORTAL",
    metadata: {
      moderationRequired: true,
    },
    updatedBy: "System Seeder",
    updatedAt: new Date().toISOString(),
  },
];

const INITIAL_SYSTEM_SETTINGS: SystemSettingItem[] = [
  {
    id: "set_emergency_relief",
    key: "emergency_relief_banner",
    value: "true",
    valueType: "BOOLEAN",
    category: "EMERGENCY",
    description: "জাতীয় দুর্যোগ বা বন্যা পরিস্থিতিতে হোমপেজে জরুরি ত্রাণ সহায়তা আবেদন ও ডোনেশন ব্যানার প্রদর্শন",
    isPublic: true,
    updatedBy: "Admin",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "set_banner_alert_text",
    key: "banner_alert_text",
    value: "দেশব্যাপী ইমাম ও খতিবদের আধুনিক দক্ষতা উন্নয়ন কর্মশালা (ব্যাচ ৫) এর আবেদন শুরু হয়েছে — আসন সীমিত!",
    valueType: "STRING",
    category: "COMMUNICATION",
    description: "ওয়েবসাইটের নোটিশ বার ও টপ হেডারে চলমান প্রধান স্ক্রোলিং ঘোষণা",
    isPublic: true,
    updatedBy: "Admin",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "set_contact_hotline",
    key: "contact_hotline",
    value: "+৮৮০ ৯৬১০-০০১০৮৯",
    valueType: "STRING",
    category: "GENERAL",
    description: "আস-সুন্নাহ ফাউন্ডেশন কেন্দ্রীয় সমন্বয় হটলাইন ও সাপোর্ট নম্বর",
    isPublic: true,
    updatedBy: "Admin",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "set_maintenance_mode",
    key: "maintenance_mode",
    value: "false",
    valueType: "BOOLEAN",
    category: "GENERAL",
    description: "সাইট সাময়িক রক্ষণাবেক্ষণ মোড চালু/বন্ধ",
    isPublic: true,
    updatedBy: "Admin",
    updatedAt: new Date().toISOString(),
  },
];

// Global persistent in-memory maps
declare global {
  // eslint-disable-next-line no-var
  var __ASF_FLAGS_DB__: Map<string, FeatureFlagItem> | undefined;
  // eslint-disable-next-line no-var
  var __ASF_SETTINGS_DB__: Map<string, SystemSettingItem> | undefined;
}

if (!globalThis.__ASF_FLAGS_DB__) {
  const flagsMap = new Map<string, FeatureFlagItem>();
  INITIAL_FEATURE_FLAGS.forEach((f) => flagsMap.set(f.key, f));
  globalThis.__ASF_FLAGS_DB__ = flagsMap;
}

if (!globalThis.__ASF_SETTINGS_DB__) {
  const settingsMap = new Map<string, SystemSettingItem>();
  INITIAL_SYSTEM_SETTINGS.forEach((s) => settingsMap.set(s.key, s));
  globalThis.__ASF_SETTINGS_DB__ = settingsMap;
}

const FLAGS_DB = globalThis.__ASF_FLAGS_DB__!;
const SETTINGS_DB = globalThis.__ASF_SETTINGS_DB__!;

// -------------------------------------------------------------
// Database Connector & Store Functions
// -------------------------------------------------------------

/**
 * Fetch all feature flags (with Prisma database synchronization if available)
 */
export async function getAllFeatureFlags(): Promise<FeatureFlagItem[]> {
  try {
    if (process.env.DATABASE_URL) {
      const dbFlags = await prisma.featureFlag.findMany({
        orderBy: { createdAt: "asc" },
      });
      if (dbFlags.length > 0) {
        return dbFlags.map((f) => ({
          id: f.id,
          key: f.key,
          name: f.name,
          description: f.description,
          isEnabled: f.isEnabled,
          category: f.category,
          metadata: (f.metadata as Record<string, unknown>) ?? null,
          updatedBy: f.updatedBy,
          updatedAt: f.updatedAt.toISOString(),
        }));
      }
    }
  } catch (err) {
    // Graceful fallback to persistent memory store if DB is offline
    console.warn("Prisma featureFlag query unavailable, using resilient store:", (err as Error).message);
  }

  return Array.from(FLAGS_DB.values());
}

/**
 * Get a specific feature flag by key
 */
export async function getFeatureFlag(key: string): Promise<FeatureFlagItem | undefined> {
  try {
    if (process.env.DATABASE_URL) {
      const dbFlag = await prisma.featureFlag.findUnique({ where: { key } });
      if (dbFlag) {
        return {
          id: dbFlag.id,
          key: dbFlag.key,
          name: dbFlag.name,
          description: dbFlag.description,
          isEnabled: dbFlag.isEnabled,
          category: dbFlag.category,
          metadata: (dbFlag.metadata as Record<string, unknown>) ?? null,
          updatedBy: dbFlag.updatedBy,
          updatedAt: dbFlag.updatedAt.toISOString(),
        };
      }
    }
  } catch {
    // Fall through to memory store
  }

  return FLAGS_DB.get(key);
}

/**
 * Toggle or update a feature flag
 */
export async function updateFeatureFlag(
  key: string,
  updates: Partial<Omit<FeatureFlagItem, "id" | "key">>
): Promise<FeatureFlagItem> {
  const initial = INITIAL_FEATURE_FLAGS.find((f) => f.key === key);
  const existing = FLAGS_DB.get(key) || {
    id: `flag_${key}`,
    key,
    name: initial?.name || key,
    description: initial?.description || "",
    isEnabled: initial?.isEnabled || false,
    category: initial?.category || "MODULE",
    metadata: initial?.metadata || null,
    updatedBy: "Admin",
    updatedAt: new Date().toISOString(),
  };

  const cleanedUpdates: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(updates)) {
    if (v !== undefined) {
      cleanedUpdates[k] = v;
    }
  }

  const updated: FeatureFlagItem = {
    ...existing,
    name: (cleanedUpdates.name as string) || existing.name || initial?.name || key,
    description: (cleanedUpdates.description as string) || existing.description || initial?.description || "",
    category: (cleanedUpdates.category as string) || existing.category || initial?.category || "MODULE",
    ...cleanedUpdates,
    updatedAt: new Date().toISOString(),
  };

  FLAGS_DB.set(key, updated);

  try {
    if (process.env.DATABASE_URL) {
      await prisma.featureFlag.upsert({
        where: { key },
        create: {
          key,
          name: updated.name,
          description: updated.description,
          isEnabled: updated.isEnabled,
          category: updated.category,
          metadata: (updated.metadata as any) ?? undefined,
          updatedBy: updated.updatedBy,
        },
        update: {
          name: updated.name,
          description: updated.description,
          isEnabled: updated.isEnabled,
          category: updated.category,
          metadata: (updated.metadata as any) ?? undefined,
          updatedBy: updated.updatedBy,
        },
      });
    }
  } catch (err) {
    console.warn("Prisma updateFeatureFlag sync bypassed:", (err as Error).message);
  }

  return updated;
}

/**
 * Fetch all system settings
 */
export async function getAllSystemSettings(publicOnly = false): Promise<SystemSettingItem[]> {
  try {
    if (process.env.DATABASE_URL) {
      const dbSettings = await prisma.systemSetting.findMany({
        where: publicOnly ? { isPublic: true } : undefined,
        orderBy: { createdAt: "asc" },
      });
      if (dbSettings.length > 0) {
        return dbSettings.map((s) => ({
          id: s.id,
          key: s.key,
          value: s.value,
          valueType: s.valueType as SystemSettingItem["valueType"],
          category: s.category,
          description: s.description,
          isPublic: s.isPublic,
          updatedBy: s.updatedBy,
          updatedAt: s.updatedAt.toISOString(),
        }));
      }
    }
  } catch {
    // Fall through to memory store
  }

  // Merge from .data/system_settings.json if present
  try {
    const jsonPath = path.join(process.cwd(), '.data', 'system_settings.json');
    if (fs.existsSync(jsonPath)) {
      const content = fs.readFileSync(jsonPath, 'utf-8');
      const parsed = JSON.parse(content);
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v === 'string') {
          SETTINGS_DB.set(k, {
            id: `set_${k}`,
            key: k,
            value: v,
            valueType: 'STRING',
            category: 'CMS',
            description: '',
            isPublic: true,
            updatedAt: new Date().toISOString(),
          });
        }
      }
    }
  } catch {}

  const all = Array.from(SETTINGS_DB.values());
  return publicOnly ? all.filter((s) => s.isPublic) : all;
}

/**
 * Get single setting value by key
 */
export async function getSystemSettingValue(key: string, defaultValue = ""): Promise<string> {
  try {
    const jsonPath = path.join(process.cwd(), '.data', 'system_settings.json');
    if (fs.existsSync(jsonPath)) {
      const content = fs.readFileSync(jsonPath, 'utf-8');
      const parsed = JSON.parse(content);
      if (typeof parsed[key] === 'string') return parsed[key];
    }
  } catch {}

  try {
    if (process.env.DATABASE_URL) {
      const dbSetting = await prisma.systemSetting.findUnique({ where: { key } });
      if (dbSetting) return dbSetting.value;
    }
  } catch {
    // Fall through
  }

  return SETTINGS_DB.get(key)?.value ?? defaultValue;
}

/**
 * Update system setting value
 */
export async function updateSystemSetting(
  key: string,
  value: string,
  updatedBy = "Admin"
): Promise<SystemSettingItem> {
  const existing = SETTINGS_DB.get(key) || {
    id: `set_${key}`,
    key,
    value,
    valueType: "STRING",
    category: "GENERAL",
    description: "",
    isPublic: true,
    updatedBy,
    updatedAt: new Date().toISOString(),
  };

  const updated: SystemSettingItem = {
    ...existing,
    value,
    updatedBy,
    updatedAt: new Date().toISOString(),
  };

  SETTINGS_DB.set(key, updated);

  try {
    if (process.env.DATABASE_URL) {
      await prisma.systemSetting.upsert({
        where: { key },
        create: {
          key,
          value,
          valueType: updated.valueType,
          category: updated.category,
          description: updated.description,
          isPublic: updated.isPublic,
          updatedBy,
        },
        update: {
          value,
          updatedBy,
        },
      });
    }
  } catch (err) {
    console.warn("Prisma updateSystemSetting sync bypassed:", (err as Error).message);
  }

  return updated;
}
