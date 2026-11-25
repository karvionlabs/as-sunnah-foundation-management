export interface StoredApplicant {
  name: string;
  phone: string;
  age: string;
  education: string;
  division: string;
  district: string;
  upazila: string;
  mosqueName: string;
  designation: string;
  eventSlug?: string;
  customAnswers?: Record<string, string>;
  trackingNumber?: string;
  submittedAt?: string;
}

// Global in-memory applicants database (persists across API calls in the same server runtime)
declare global {
  // eslint-disable-next-line no-var
  var __ASF_APPLICANTS_DB__: Map<string, StoredApplicant> | undefined;
}

if (!globalThis.__ASF_APPLICANTS_DB__) {
  globalThis.__ASF_APPLICANTS_DB__ = new Map<string, StoredApplicant>([
    [
      "01884636312",
      {
        name: "মুহাম্মদ আসাদুল্লাহ",
        phone: "01884636312",
        age: "৩৪",
        education: "দাওরায়ে হাদিস / মাস্টার্স",
        division: "ঢাকা",
        district: "ঢাকা",
        upazila: "বাড্ডা",
        mosqueName: "বায়তুল জান্নাত জামে মসজিদ, ঢাকা",
        designation: "খতিব ও সিনিয়র পেশ ইমাম",
      },
    ],
    [
      "01711000001",
      {
        name: "মাওলানা আব্দুর রহমান",
        phone: "01711000001",
        age: "৩৬",
        education: "দাওরায়ে হাদিস / মাস্টার্স",
        division: "চট্টগ্রাম",
        district: "কুমিল্লা",
        upazila: "কুমিল্লা সদর",
        mosqueName: "বায়তুল আমান জামে মসজিদ, কুমিল্লা",
        designation: "খতিব ও পেশ ইমাম",
        customAnswers: {
          "আপনি কি আপনার মসজিদে নিয়মিত জুমার খুতবা প্রদান করেন?": "হ্যাঁ, প্রতি জুমায় নিয়মিত",
          "আপনার মসজিদে জুমার দিন আনুমানিক কতজন মুসল্লি উপস্থিত হন?": "৪৫০",
        },
      },
    ],
    [
      "01712000002",
      {
        name: "মুফতি মাহমুদুল হাসান",
        phone: "01712000002",
        age: "৩২",
        education: "দাওরায়ে হাদিস ও ইফতা",
        division: "রংপুর",
        district: "রংপুর",
        upazila: "মিঠাপুকুর",
        mosqueName: "মিঠাপুকুর কেন্দ্রীয় জামে মসজিদ",
        designation: "পেশ ইমাম",
      },
    ],
    [
      "01819000003",
      {
        name: "মাওলানা জাকারিয়া হোসাইন",
        phone: "01819000003",
        age: "৪০",
        education: "দাওরায়ে হাদিস / মাস্টার্স",
        division: "সিলেট",
        district: "সিলেট",
        upazila: "শাহপরাণ",
        mosqueName: "শাহপরাণ জামিয়া আরাবিয়া মসজিদ",
        designation: "খতিব ও শিক্ষক",
      },
    ],
  ]);
}

export const APPLICANTS_DB = globalThis.__ASF_APPLICANTS_DB__;
