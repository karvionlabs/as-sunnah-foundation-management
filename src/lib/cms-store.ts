import fs from "fs";
import path from "path";
import { prisma } from "@/lib/prisma";
import { MOCK_NOTICES } from "@/lib/mock-data";

export interface NoticeItem {
  id: string;
  title: string;
  category: string;
  publishDate: string;
  content: string;
  attachmentUrl?: string;
  isPinned?: boolean;
  status: "PUBLISHED" | "DRAFT" | "ARCHIVED";
  createdAt?: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  author: string;
  authorRole: string;
  publishDate: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  category: string;
  readTimeMinutes: number;
  status: "PUBLISHED" | "DRAFT";
  createdAt?: string;
}

export interface GalleryPhotoItem {
  id: string;
  category: string;
  title: string;
  image: string;
  tag: string;
  desc: string;
  aspectRatio?: string;
}

export interface GalleryVideoItem {
  id: string;
  title: string;
  duration: string;
  tag: string;
  youtubeId: string;
}

export interface KhutbahItem {
  id: string;
  topicTitle: string;
  arabicTitle: string;
  deliveryDate: string;
  pdfUrl: string;
  summary: string;
  fileSize: string;
  category: string;
  status: "PUBLISHED" | "DRAFT";
  downloadCount: number;
  createdAt?: string;
}

export interface CMSContentData {
  notices: NoticeItem[];
  khutbahs: KhutbahItem[];
  articles: ArticleItem[];
  galleryPhotos: GalleryPhotoItem[];
  galleryVideos: GalleryVideoItem[];
  lastUpdated: string;
}

const DATA_DIR = path.join(process.cwd(), ".data");
const CMS_FILE = path.join(DATA_DIR, "cms_content.json");

const DEFAULT_GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: "p1",
    category: "imam-training",
    title: "ইমাম প্রশিক্ষণ ব্যাচ ৩ — উদ্বোধনী অধিবেশন",
    image: "/images/imam-training-auditorium-session.webp",
    tag: "আস-সুন্নাহ মিলনায়তন",
    desc: "আস-সুন্নাহ মিলনায়তনে দেশব্যাপী নির্বাচিত ইমাম ও খতিবদের আবাসিক প্রশিক্ষণ অধিবেশন।",
    aspectRatio: "aspect-[16/10]",
  },
  {
    id: "p2",
    category: "field-activities",
    title: "কুমিল্লায় জুমার পর মসজিদ পরিচ্ছন্নতা অভিযান",
    image: "/images/mosque-cleanliness-campaign.webp",
    tag: "মাঠপর্যায়ের কার্যক্রম",
    desc: "জুমার নামাজের পর ইমাম ও মুসল্লিদের যৌথ অংশগ্রহণে মসজিদ চত্বর পরিচ্ছন্নতা কর্মসূচি।",
    aspectRatio: "aspect-[16/10]",
  },
  {
    id: "p3",
    category: "tree-plantation",
    title: "রংপুরে ইমামদের উদ্যোগে চারা রোপণ কর্মসূচি",
    image: "/images/tree-plantation-campaign-shaikh-ahmadullah.webp",
    tag: "বৃক্ষরোপণ",
    desc: "পরিবেশ সংরক্ষণ ও সামাজিক দায়বদ্ধতায় ইমামদের নেতৃত্বে ফলদ ও বনজ বৃক্ষরোপণ।",
    aspectRatio: "aspect-[16/10]",
  },
  {
    id: "p4",
    category: "imam-training",
    title: "সারাদেশের প্রশিক্ষণপ্রাপ্ত ইমামদের সনদ বিতরণ",
    image: "/images/certificate-distribution-shaikh-ahmadullah.webp",
    tag: "সনদপত্র প্রদান",
    desc: "শায়খ আহমাদুল্লাহর উপস্থিতিতে সফলভাবে প্রশিক্ষণ সম্পন্নকারী ইমামদের সনদ ও সম্মাননা প্রদান।",
    aspectRatio: "aspect-[16/10]",
  },
  {
    id: "p5",
    category: "imam-training",
    title: "মাদরাসা পরিচালনা কর্মশালার গ্রুপ ডিসকাশন",
    image: "/images/madrasa-management-group-discussion.webp",
    tag: "মাদরাসা সেমিনার",
    desc: "মাদরাসার আধুনিক প্রশাসন, পাঠ্যক্রম ও আর্থিক স্বচ্ছতা বিষয়ক দলগত পর্যালোচনা।",
    aspectRatio: "aspect-[16/10]",
  },
  {
    id: "p6",
    category: "halaqah",
    title: "যুবকদের নিয়ে দাওয়াতুস সুন্নাহ হালাকা অধিবেশন",
    image: "/images/dawat-us-sunnah-halaqah-session.webp",
    tag: "যুব হালাকা",
    desc: "সমকালীন প্রেক্ষাপটে তরুণ প্রজন্মকে মসজিদমুখী করা ও দাওয়াহর সঠিক রূপরেখা প্রদান।",
    aspectRatio: "aspect-[16/10]",
  },
];

const DEFAULT_GALLERY_VIDEOS: GalleryVideoItem[] = [
  {
    id: "v1",
    title: "ইমাম ও খতিব প্রশিক্ষণ কর্মশালা — সমাপনী আলোচনা ও দিকনির্দেশনা",
    duration: "১৮:৪৫ মিনিট",
    tag: "প্রশিক্ষণ অধিবেশন",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    id: "v2",
    title: "জুমার খুতবায় সমকালীন বিষয়ের উপস্থাপন শৈলী — শায়খ আহমাদুল্লাহ",
    duration: "২৫:৩০ মিনিট",
    tag: "খুতবা গাইড",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    id: "v3",
    title: "দেশব্যাপী ৬৪ জেলায় মসজিদ পরিচ্ছন্নতা ও ইমামদের সামাজিক ভূমিকা",
    duration: "১২:১০ মিনিট",
    tag: "ডকুমেন্টারি",
    youtubeId: "dQw4w9WgXcQ",
  },
];

declare global {
  // eslint-disable-next-line no-var
  var __ASF_CMS_DB__: CMSContentData | undefined;
}

function loadInitialCMS(): CMSContentData {
  try {
    if (fs.existsSync(CMS_FILE)) {
      const content = fs.readFileSync(CMS_FILE, "utf-8");
      const parsed = JSON.parse(content);
      return {
        notices: Array.isArray(parsed.notices) ? parsed.notices : [],
        khutbahs: Array.isArray(parsed.khutbahs) ? parsed.khutbahs : [],
        articles: Array.isArray(parsed.articles) ? parsed.articles : [],
        galleryPhotos: Array.isArray(parsed.galleryPhotos) && parsed.galleryPhotos.length > 0 ? parsed.galleryPhotos : DEFAULT_GALLERY_PHOTOS,
        galleryVideos: Array.isArray(parsed.galleryVideos) && parsed.galleryVideos.length > 0 ? parsed.galleryVideos : DEFAULT_GALLERY_VIDEOS,
        lastUpdated: parsed.lastUpdated || new Date().toISOString(),
      };
    }
  } catch (err) {
    console.warn("Failed to load cms_content.json:", (err as Error).message);
  }

  return {
    notices: MOCK_NOTICES.map((n) => ({
      id: n.id,
      title: n.title,
      category: n.category,
      publishDate: n.date,
      content: "",
      attachmentUrl: n.pdfUrl,
      isPinned: n.isPinned,
      status: "PUBLISHED",
      createdAt: new Date().toISOString(),
    })),
    khutbahs: [],
    articles: [
      {
        id: "art-01",
        title: "সমকালীন সমাজে মসজিদের সামাজিক ভূমিকা ও ইমামদের নাগরিক দায়িত্ব",
        author: "শায়খ আহমাদুল্লাহ",
        authorRole: "চেয়ারম্যান, আস-সুন্নাহ ফাউন্ডেশন",
        publishDate: "১৫ নভেম্বর ২০২৬",
        excerpt: "মসজিদ কেবল পাঁচ ওয়াক্ত নামাজের স্থান নয়, বরং রাসুলুল্লাহ (সা.)-এর যুগে এটি ছিল সমাজ বিনির্মাণ, পরামর্শ সভা ও আর্তমানবতার সেবাকেন্দ্র।",
        content: "রাসুলুল্লাহ (সা.) যখন মদিনায় হিজরত করেছিলেন, তখন সর্বপ্রথম কাজ ছিল মসজিদে নববী প্রতিষ্ঠা...",
        imageUrl: "/images/mosque-social-role-seminar.webp",
        category: "সমাজ ও সংস্কার",
        readTimeMinutes: 6,
        status: "PUBLISHED",
        createdAt: "2026-11-15T10:00:00.000Z",
      },
      {
        id: "art-02",
        title: "জুমার খুতবায় ডেঙ্গু প্রতিরোধ ও সামাজিক পরিচ্ছন্নতার গুরুত্ব তুলে ধরা",
        author: "মুফতি সাইফুল ইসলাম",
        authorRole: "শিক্ষা ও দাওয়াহ পরিচালক",
        publishDate: "১২ নভেম্বর ২০২৬",
        excerpt: "মসজিদের খুতবা সমাজের সর্বাধিক প্রভাবশালী প্রচারমাধ্যম। জনস্বাস্থ্য সচেতনতায় খতিবগণের কার্যকর পদক্ষেপের রূপরেখা।",
        content: "প্রতি সপ্তাহে লাখ লাখ মুসল্লি মসজিদে সমবেত হন। এই সুযোগে সামাজিক সচেতনতা ও জনস্বাস্থ্য সুরক্ষায় ইসলামের নির্দেশনা তুলে ধরা প্রতিটি খতিবের দায়িত্ব...",
        imageUrl: "/images/dengue-prevention-cleanliness-seminar.webp",
        category: "দাওয়াহ গাইড",
        readTimeMinutes: 5,
        status: "PUBLISHED",
        createdAt: "2026-11-12T10:00:00.000Z",
      },
    ],
    galleryPhotos: DEFAULT_GALLERY_PHOTOS,
    galleryVideos: DEFAULT_GALLERY_VIDEOS,
    lastUpdated: new Date().toISOString(),
  };
}

if (!globalThis.__ASF_CMS_DB__) {
  globalThis.__ASF_CMS_DB__ = loadInitialCMS();
}

export const CMS_DB = globalThis.__ASF_CMS_DB__!;

function persistCMSToFile() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    CMS_DB.lastUpdated = new Date().toISOString();
    fs.writeFileSync(CMS_FILE, JSON.stringify(CMS_DB, null, 2), "utf-8");
  } catch (err) {
    console.warn("Failed to write to .data/cms_content.json:", (err as Error).message);
  }
}

export function reloadCMS(): CMSContentData {
  try {
    if (fs.existsSync(CMS_FILE)) {
      const content = fs.readFileSync(CMS_FILE, "utf-8");
      const parsed = JSON.parse(content);
      if (parsed) {
        if (Array.isArray(parsed.notices)) CMS_DB.notices = parsed.notices;
        if (Array.isArray(parsed.khutbahs)) CMS_DB.khutbahs = parsed.khutbahs;
        if (Array.isArray(parsed.articles)) CMS_DB.articles = parsed.articles;
        if (Array.isArray(parsed.galleryPhotos)) CMS_DB.galleryPhotos = parsed.galleryPhotos;
        if (Array.isArray(parsed.galleryVideos)) CMS_DB.galleryVideos = parsed.galleryVideos;
        CMS_DB.lastUpdated = parsed.lastUpdated || new Date().toISOString();
      }
    }
  } catch {}
  return CMS_DB;
}

export function getAllNotices(): NoticeItem[] {
  reloadCMS();
  return CMS_DB.notices;
}

export function getAllArticles(): ArticleItem[] {
  reloadCMS();
  return CMS_DB.articles;
}

export function getAllGalleryPhotos(): GalleryPhotoItem[] {
  reloadCMS();
  return CMS_DB.galleryPhotos;
}

export function getAllGalleryVideos(): GalleryVideoItem[] {
  reloadCMS();
  return CMS_DB.galleryVideos;
}

export function getAllKhutbahs(): KhutbahItem[] {
  reloadCMS();
  return CMS_DB.khutbahs;
}

export function saveNotice(notice: NoticeItem): NoticeItem {
  reloadCMS();
  const idx = CMS_DB.notices.findIndex((n) => n.id === notice.id);
  if (idx >= 0) {
    CMS_DB.notices[idx] = notice;
  } else {
    CMS_DB.notices.unshift(notice);
  }
  persistCMSToFile();

  if (process.env.DATABASE_URL) {
    prisma.notice
      .upsert({
        where: { slug: notice.id },
        create: {
          title: notice.title,
          slug: notice.id,
          content: notice.content,
          isUrgent: Boolean(notice.isPinned),
        },
        update: {
          title: notice.title,
          content: notice.content,
          isUrgent: Boolean(notice.isPinned),
        },
      })
      .catch(() => {});
  }

  return notice;
}

export function saveArticle(article: ArticleItem): ArticleItem {
  reloadCMS();
  const idx = CMS_DB.articles.findIndex((a) => a.id === article.id);
  if (idx >= 0) {
    CMS_DB.articles[idx] = article;
  } else {
    CMS_DB.articles.unshift(article);
  }
  persistCMSToFile();
  return article;
}

export function saveGalleryPhoto(photo: GalleryPhotoItem): GalleryPhotoItem {
  reloadCMS();
  const idx = CMS_DB.galleryPhotos.findIndex((p) => p.id === photo.id);
  if (idx >= 0) {
    CMS_DB.galleryPhotos[idx] = photo;
  } else {
    CMS_DB.galleryPhotos.unshift(photo);
  }
  persistCMSToFile();
  return photo;
}
