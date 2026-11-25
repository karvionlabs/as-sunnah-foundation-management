import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format numbers into Bengali numerals (e.g. 123 -> ১২৩)
export function toBengaliNumber(num: number | string | undefined | null): string {
  if (num === undefined || num === null) return "";
  const bengaliDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(num).replace(/\d/g, (digit) => bengaliDigits[parseInt(digit, 10)]);
}

// Convert Bengali numerals to English numerals (e.g. ১২৩ or ২০২৬-১১-১৭ -> 123 or 2026-11-17)
export function toEnglishNumber(num: number | string | undefined | null): string {
  if (num === undefined || num === null) return "";
  const bnToEn: Record<string, string> = {
    "০": "0", "১": "1", "২": "2", "৩": "3", "৪": "4",
    "৫": "5", "৬": "6", "৭": "7", "৮": "8", "৯": "9",
  };
  return String(num).replace(/[০-৯]/g, (digit) => bnToEn[digit] || digit);
}

// Language-aware number formatter
export function formatLocalizedNumber(num: number | string | undefined | null, lang: string): string {
  if (num === undefined || num === null) return "";
  return lang === "en" ? toEnglishNumber(num) : toBengaliNumber(num);
}

// Format date into human-readable Bengali date
export function formatBengaliDate(date: Date | string | null | undefined): string {
  if (!date) return "";
  const d = typeof date === "string" ? new Date(date) : date;
  if (isNaN(d.getTime())) return String(date);
  const months = [
    "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
    "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"
  ];
  const day = toBengaliNumber(d.getDate());
  const month = months[d.getMonth()];
  const year = toBengaliNumber(d.getFullYear());
  return `${day} ${month}, ${year}`;
}

// Format date into human-readable English date
export function formatEnglishDate(date: Date | string | null | undefined): string {
  if (!date) return "";
  const d = typeof date === "string" ? new Date(date) : date;
  if (isNaN(d.getTime())) {
    // If it's already a Bengali text date like "১৫ — ১৭ ডিসেম্বর ২০২৬", translate it
    return localizeDateText(String(date), "en");
  }
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  return `${d.getDate()} ${months[d.getMonth()]}, ${d.getFullYear()}`;
}

const BN_TO_EN_MONTHS: Record<string, string> = {
  "জানুয়ারি": "January",
  "ফেব্রুয়ারি": "February",
  "মার্চ": "March",
  "এপ্রিল": "April",
  "মে": "May",
  "জুন": "June",
  "জুলাই": "July",
  "আগস্ট": "August",
  "সেপ্টেম্বর": "September",
  "অক্টোবর": "October",
  "নভেম্বর": "November",
  "ডিসেম্বর": "December",
  "(৩ দিনব্যাপী)": "(3 Days)",
  "(২ দিনব্যাপী)": "(2 Days)",
  "দিনব্যাপী": "Days",
  "হতে": "to",
  "থেকে": "to",
};

// Translate complex date strings between Bengali and English
export function localizeDateText(text: string | undefined | null, lang: string): string {
  if (!text) return "";
  if (lang === "bn") {
    return toBengaliNumber(text);
  }

  // English translation: convert numerals and Bengali month words
  let result = toEnglishNumber(text);
  for (const [bn, en] of Object.entries(BN_TO_EN_MONTHS)) {
    result = result.replace(new RegExp(bn, "g"), en);
  }
  return result;
}

// Translate batch names e.g. "ব্যাচ ৪" -> "Batch 4", "ব্যাচ ৫" -> "Batch 5"
export function localizeBatchName(text: string | undefined | null, lang: string): string {
  if (!text) return "";
  if (lang === "en") {
    const match = text.match(/ব্যাচ\s*([০-৯\d]+)/);
    if (match) {
      return `Batch ${toEnglishNumber(match[1])}`;
    }
    return toEnglishNumber(text.replace(/ব্যাচ/g, "Batch"));
  }
  return toBengaliNumber(text);
}

// Translate dynamic event titles while preserving dynamic batch numbers (e.g. ব্যাচ ৫ -> Batch 5)
export function localizeEventTitle(title: string | undefined | null, lang: string): string {
  if (!title) return "";
  if (lang === "bn") return title;

  // Check if title mentions Batch
  const batchMatch = title.match(/[\(（]?ব্যাচ\s*([০-৯\d]+)[\)）]?/);
  const batchSuffix = batchMatch ? ` (Batch ${toEnglishNumber(batchMatch[1])})` : "";

  if (title.includes("ইমাম ও খতিব") || title.includes("ইমাম প্রশিক্ষণ")) {
    return `Nationwide Imam & Khatib Modern Skills Development Workshop${batchSuffix}`;
  }
  if (title.includes("মাদরাসা পরিচালনা") || title.includes("মাদ্রাসা")) {
    return `National Seminar on Madrasa Administration & Financial Discipline${batchSuffix}`;
  }
  if (title.includes("ত্রাণ") || title.includes("শীতবস্ত্র")) {
    return `Winter Relief & Food Assistance Program in Flood-affected Areas${batchSuffix}`;
  }
  if (title.includes("হিফজ") || title.includes("কুরআন")) {
    return `National Hifzul Quran Teacher Workshop${batchSuffix}`;
  }

  return toEnglishNumber(title);
}

// Translate dynamic event descriptions
export function localizeEventDescription(desc: string | undefined | null, lang: string): string {
  if (!desc) return "";
  if (lang === "bn") return desc;

  if (desc.includes("সমকালীন চ্যালেঞ্জ") || desc.includes("আবাসিক প্রশিক্ষণ")) {
    return "A 3-day intensive residential workshop aimed at developing contemporary leadership, modern technology, and communication skills for Imams and Khatibs nationwide.";
  }
  if (desc.includes("মাদরাসা") || desc.includes("প্রশাসনিক ব্যবস্থাপনা")) {
    return "Specialized seminar focused on institutional administration, accounting & financial transparency, and pedagogical skill development for Madrasa rectors.";
  }
  if (desc.includes("সফলভাবে সম্পন্ন") || desc.includes("সার্টিফিকেট")) {
    return "Successfully concluded 3-day residential training attended by selected Imams and Khatibs from across 64 districts nationwide.";
  }
  if (desc.includes("৩ দিনব্যাপী পূর্ণাঙ্গ আবাসিক প্রশিক্ষণ")) {
    return "3-day comprehensive residential training. Proceed directly to the dedicated form to submit personal and institutional details.";
  }
  return desc;
}

// Translate venue names
export function localizeVenue(venue: string | undefined | null, lang: string): string {
  if (!venue) return "";
  if (lang === "bn") return venue;

  if (venue.includes("আফতাবনগর") || venue.includes("বাড্ডা") || venue.includes("আস-সুন্নাহ মিলনায়তন")) {
    return "As-Sunnah Auditorium, Aftabnagar, Dhaka";
  }
  if (venue.includes("আস-সুন্নাহ অডিটোরিয়াম") || venue.includes("অডিটোরিয়াম")) {
    return "As-Sunnah Auditorium, Dhaka";
  }
  if (venue.includes("কুড়িগ্রাম") || venue.includes("লালমনিরহাট")) {
    return "Kurigram, Lalmonirhat & Jamalpur Districts";
  }
  return venue;
}

// Translate notices
export function localizeNoticeTitle(title: string | undefined | null, lang: string): string {
  if (!title) return "";
  if (lang === "bn") return title;

  const batchMatch = title.match(/[\(（]?ব্যাচ\s*([০-৯\d]+)[\)）]?/);
  const batchSuffix = batchMatch ? ` (Batch ${toEnglishNumber(batchMatch[1])})` : "";

  if (title.includes("ইমাম ও খতিব") || title.includes("রেজিস্ট্রেশন") || title.includes("আবেদন")) {
    return `Online Registration Open for Nationwide Imam & Khatib Modern Skills Workshop${batchSuffix}`;
  }
  if (title.includes("মাদরাসা") || title.includes("মুহতামিম") || title.includes("তারিখ পুনর্নির্ধারণ")) {
    return "Rescheduling of National Seminar for Qawmi & Alia Madrasa Principals & Teachers 2026";
  }
  if (title.includes("কম্বল") || title.includes("ত্রাণ") || title.includes("ভলান্টিয়ার তালিকা")) {
    return "Field Volunteer Roster for As-Sunnah Winter Blanket & Humanitarian Relief 2026";
  }
  return toEnglishNumber(title);
}

export function localizeNoticeContent(content: string | undefined | null, lang: string): string {
  if (!content) return "";
  if (lang === "bn") return content;

  if (content.includes("আবেদন গ্রহণ শুরু") || content.includes("আবেদন সম্পন্ন করুন") || content.includes("অনলাইন আবেদন")) {
    return "Online applications for the Imam Training Batch by As-Sunnah Foundation are now open. Apply early as seats are limited.";
  }
  if (content.includes("মুহতামিম") || content.includes("২৮-২৯ ডিসেম্বর")) {
    return "Honorable Principals and educators are informed that the administrative governance and accounting seminar will take place on December 28-29, 2026 at As-Sunnah Auditorium.";
  }
  if (content.includes("শীতার্তদের") || content.includes("কম্বল ও শীতবস্ত্র")) {
    return "The field volunteer roster of registered Imams across 64 districts has been finalized for winter clothing and blanket distribution in northern districts.";
  }
  return content;
}

// Translate articles
export function localizeArticleTitle(title: string | undefined | null, lang: string): string {
  if (!title) return "";
  if (lang === "bn") return title;

  if (title.includes("মসজিদের সামাজিক ভূমিকা") || title.includes("নাগরিক দায়িত্ব")) {
    return "The Social Role of Mosques & Civic Responsibilities of Imams in Contemporary Society";
  }
  if (title.includes("ডেঙ্গু প্রতিরোধ") || title.includes("সামাজিক পরিচ্ছন্নতা")) {
    return "Highlighting Dengue Prevention & Public Sanitation in Friday Sermons";
  }
  return title;
}

export function localizeArticleExcerpt(excerpt: string | undefined | null, lang: string): string {
  if (!excerpt) return "";
  if (lang === "bn") return excerpt;

  if (excerpt.includes("মসজিদ কেবল") || excerpt.includes("সমাজ বিনির্মাণ")) {
    return "The mosque is not merely a venue for five daily prayers; in the Prophetic era, it was the epicenter of community leadership, consultation, and humanitarian welfare.";
  }
  if (excerpt.includes("পরিচ্ছন্নতা ঈমানের অঙ্গ") || excerpt.includes("সামাজিক আন্দোলন") || excerpt.includes("প্রচারমাধ্যম")) {
    return "Cleanliness is an integral part of faith—practical guidelines on how esteemed Khatibs can turn Friday sermons into a grassroots movement for public health.";
  }
  return excerpt;
}

export function localizeArticleAuthor(author: string | undefined | null, lang: string): string {
  if (!author) return "";
  if (lang === "bn") return author;

  if (author.includes("শায়খ আহমাদুল্লাহ")) return "Shaikh Ahmadullah";
  if (author.includes("সাইফুল ইসলাম")) return "Mufti Saiful Islam";
  return author;
}

// Translate gallery items
export function localizeGalleryTag(tag: string | undefined | null, lang: string): string {
  if (!tag) return "";
  if (lang === "bn") return tag;

  if (tag.includes("মিলনায়তন") || tag.includes("অডিটোরিয়াম")) return "As-Sunnah Auditorium";
  if (tag.includes("মাঠপর্যায়")) return "Field Activities";
  if (tag.includes("পরিবেশ") || tag.includes("বৃক্ষরোপণ")) return "Tree Plantation & Environment";
  return tag;
}

export function localizeGalleryTitle(title: string | undefined | null, lang: string): string {
  if (!title) return "";
  if (lang === "bn") return title;

  if (title.includes("ব্যাচ ৩") || title.includes("সমাপনী") || title.includes("উদ্বোধনী")) {
    return "Imam Training Batch 3 — Orientation & Certificate Session";
  }
  if (title.includes("পরিচ্ছন্নতা অভিযান") || title.includes("কুমিল্লা")) {
    return "Post-Jumu'ah Mosque Sanitation Drive in Cumilla";
  }
  if (title.includes("চারা রোপণ") || title.includes("বৃক্ষরোপণ") || title.includes("রংপুর")) {
    return "Sapling Plantation Program Led by Imams in Rangpur";
  }
  return title;
}
