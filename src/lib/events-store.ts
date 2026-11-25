import fs from "fs";
import path from "path";
import { MOCK_EVENTS, MockEvent, CustomQuestion } from "@/lib/mock-data";
import { prisma } from "@/lib/prisma";

const DATA_DIR = path.join(process.cwd(), ".data");
const EVENTS_FILE = path.join(DATA_DIR, "events.json");

declare global {
  // eslint-disable-next-line no-var
  var __ASF_EVENTS_DB__: Map<string, MockEvent> | undefined;
}

function loadInitialEvents(): Map<string, MockEvent> {
  const map = new Map<string, MockEvent>();

  // 1. Try loading from .data/events.json
  try {
    if (fs.existsSync(EVENTS_FILE)) {
      const content = fs.readFileSync(EVENTS_FILE, "utf-8");
      const parsed: MockEvent[] = JSON.parse(content);
      if (Array.isArray(parsed) && parsed.length > 0) {
        parsed.forEach((e) => map.set(e.slug, e));
        return map;
      }
    }
  } catch (err) {
    console.warn("Failed to load .data/events.json:", (err as Error).message);
  }

  // 2. Fallback to MOCK_EVENTS
  MOCK_EVENTS.forEach((e) => {
    map.set(e.slug, JSON.parse(JSON.stringify(e)));
  });

  return map;
}

if (!globalThis.__ASF_EVENTS_DB__) {
  globalThis.__ASF_EVENTS_DB__ = loadInitialEvents();
}

export const EVENTS_DB = globalThis.__ASF_EVENTS_DB__!;

function persistEventsToFile() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const all = Array.from(EVENTS_DB.values());
    fs.writeFileSync(EVENTS_FILE, JSON.stringify(all, null, 2), "utf-8");
  } catch (err) {
    console.warn("Failed to write to .data/events.json:", (err as Error).message);
  }
}

export function getAllEvents(): MockEvent[] {
  // Always refresh from file if file modified on disk
  try {
    if (fs.existsSync(EVENTS_FILE)) {
      const content = fs.readFileSync(EVENTS_FILE, "utf-8");
      const parsed: MockEvent[] = JSON.parse(content);
      if (Array.isArray(parsed) && parsed.length > 0) {
        EVENTS_DB.clear();
        parsed.forEach((e) => EVENTS_DB.set(e.slug, e));
      }
    }
  } catch {}

  return Array.from(EVENTS_DB.values());
}

export function getEventBySlug(slug: string): MockEvent | undefined {
  getAllEvents(); // reload latest
  return EVENTS_DB.get(slug);
}

export function saveEvent(event: MockEvent): MockEvent {
  EVENTS_DB.set(event.slug, event);
  persistEventsToFile();

  // Async sync to Prisma if DB is available
  if (process.env.DATABASE_URL) {
    prisma.event
      .upsert({
        where: { slug: event.slug },
        create: {
          title: event.title,
          slug: event.slug,
          category: event.category,
          bannerImage: event.bannerImage,
          description: event.description,
          curriculum: event.curriculum || null,
          targetAudience: event.targetAudience || null,
          requirements: event.requirements || null,
          seatCapacity: event.seatCapacity,
          applicationStart: new Date(event.applicationStart || Date.now()),
          applicationEnd: new Date(event.applicationEnd || Date.now()),
          eventStartDate: new Date(event.eventStartDate || Date.now()),
          eventEndDate: new Date(event.eventEndDate || Date.now()),
          venue: event.venue,
          isUpcoming: event.isUpcoming,
          isCompleted: event.isCompleted,
          customFormSchema: (event.customQuestions as any) ?? undefined,
        },
        update: {
          title: event.title,
          category: event.category,
          bannerImage: event.bannerImage,
          description: event.description,
          curriculum: event.curriculum || null,
          targetAudience: event.targetAudience || null,
          requirements: event.requirements || null,
          seatCapacity: event.seatCapacity,
          applicationStart: new Date(event.applicationStart || Date.now()),
          applicationEnd: new Date(event.applicationEnd || Date.now()),
          eventStartDate: new Date(event.eventStartDate || Date.now()),
          eventEndDate: new Date(event.eventEndDate || Date.now()),
          venue: event.venue,
          isUpcoming: event.isUpcoming,
          isCompleted: event.isCompleted,
          customFormSchema: (event.customQuestions as any) ?? undefined,
        },
      })
      .catch((err) => {
        // Silently catch Prisma offline error
      });
  }

  return event;
}

export function updateEventCustomQuestions(
  slug: string,
  customQuestions: CustomQuestion[]
): MockEvent | undefined {
  const event = EVENTS_DB.get(slug);
  if (!event) return undefined;
  event.customQuestions = customQuestions;
  EVENTS_DB.set(slug, event);
  persistEventsToFile();
  return event;
}
