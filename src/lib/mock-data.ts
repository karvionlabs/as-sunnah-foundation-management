export interface CustomQuestion {
  id: string;
  question: string;
  type: "text" | "number" | "dropdown";
  options?: string[];
  required: boolean;
}

export interface MockEvent {
  id: string;
  title: string;
  slug: string;
  category: string;
  bannerImage: string;
  description: string;
  curriculum: string;
  targetAudience: string;
  requirements: string;
  seatCapacity: number;
  applicationStart: string;
  applicationEnd: string;
  eventStartDate: string;
  eventEndDate: string;
  venue: string;
  isUpcoming: boolean;
  isCompleted: boolean;
  participantCount?: number;
  batchNumber?: string;
  scheduleTime?: string;
  customQuestions?: CustomQuestion[];
}

export const MOCK_EVENTS: MockEvent[] = [
  {
    id: "evt_1",
    title: "দেশব্যাপী ইমাম ও খতিবদের আধুনিক দক্ষতা উন্নয়ন কর্মশালা (ব্যাচ ৫)",
    slug: "imam-training-batch-4",
    category: "ইমাম প্রশিক্ষণ",
    bannerImage: "/images/imam-training-group.webp",
    description: "সমকালীন চ্যালেঞ্জ মোকাবেলায় ইমামদের সামাজিক নেতৃত্ব, আধুনিক প্রযুক্তি ও যোগাযোগের দক্ষতা বৃদ্ধি এবং সমাজকল্যাণে তাদের কার্যকর সম্পৃক্ততা নিশ্চিত করার লক্ষ্যে ৩ দিনব্যাপী নিবিড় আবাসিক প্রশিক্ষণ।",
    curriculum: "১. সমকালীন প্রেক্ষাপটে খুতবার বিষয়বস্তু নির্বাচন ও উপস্থাপনা শৈলী\n২. পারিবারিক ও সামাজিক বিরোধ মীমাংসায় ইমামদের ভূমিকা\n৩. সোশ্যাল মিডিয়া সচেতনতা ও দাওয়াহর আধুনিক প্ল্যাটফর্ম\n৪. আস-সুন্নাহ সমাজসেবা ও ত্রাণ কার্যক্রমে সমন্বয়",
    targetAudience: "সারাদেশের জুমার মসজিদের নির্বাচিত খতিব ও সহকারী ইমামগণ",
    requirements: "১. বয়স: ২৫ থেকে ৫০ বছর\n২. দাওরায়ে হাদিস অথবা কামিল ডিগ্রিধারী\n৩. নিয়মিত জুমার খুতবা প্রদানকারী",
    seatCapacity: 160,
    applicationStart: "2026-12-01",
    applicationEnd: "2026-12-08",
    eventStartDate: "2026-12-18",
    eventEndDate: "2026-12-20",
    venue: "আস-সুন্নাহ মিলনায়তন, আফতাবনগর, বাড্ডা, ঢাকা",
    isUpcoming: true,
    isCompleted: false,
    participantCount: 0,
    batchNumber: "ব্যাচ ৫",
    scheduleTime: "সকাল ৯:০০ - বিকাল ৫:০০ (৩ দিনব্যাপী)",
    customQuestions: [
      {
        id: "cq_nid",
        question: "জাতীয় পরিচয়পত্র নম্বর (NID)",
        type: "text",
        required: true,
      },
      {
        id: "cq_mosqueDetails",
        question: "বর্তমান মসজিদের নাম ও ঠিকানা",
        type: "text",
        required: true,
      },
      {
        id: "cq_experienceYears",
        question: "ইমামতির অভিজ্ঞতা (বছর)",
        type: "number",
        required: true,
      },
      {
        id: "cq_followsSyllabus",
        question: "খুতবায় কি আস-সুন্নাহ ফাউন্ডেশনের সিলেবাস অনুসরণ করেন?",
        type: "dropdown",
        options: ["হ্যাঁ, নিয়মিত", "মাঝে মাঝে", "এখনও শুরু করিনি"],
        required: true,
      },
    ],
  },
  {
    id: "evt_2",
    title: "মাদরাসা পরিচালনা ও আর্থিক শৃঙ্খলা বিষয়ক জাতীয় সেমিনার",
    slug: "madrasa-management-seminar",
    category: "মাদ্রাসা পরিচালনা",
    bannerImage: "/images/madrasa-management-orientation.webp",
    description: "কওমি ও আলিয়া মাদ্রাসাসমূহের আধুনিক প্রশাসনিক ব্যবস্থাপনা, হিসাবরক্ষণ পদ্ধতি এবং শিক্ষকদের পেশাগত মানোন্নয়ন বিষয়ক বিশেষ কর্মশালা।",
    curriculum: "১. প্রাতিষ্ঠানিক সুশাসন ও স্বচ্ছতা\n২. আধুনিক ডিজিটাল হিসাবরক্ষণ\n৩. আবাসিক শিক্ষার্থীদের মানসিক স্বাস্থ্য ও পুষ্টি",
    targetAudience: "মাদ্রাসার মুহতামিম, অধ্যক্ষ ও পরিচালনা কমিটির দায়িত্বশীলবৃন্দ",
    requirements: "মাদ্রাসার দায়িত্বশীল পদে কমপক্ষে ৩ বছরের অভিজ্ঞতা",
    seatCapacity: 200,
    applicationStart: "2026-11-15",
    applicationEnd: "2026-12-20",
    eventStartDate: "2026-12-28",
    eventEndDate: "2026-12-29",
    venue: "আস-সুন্নাহ অডিটোরিয়াম, ঢাকা",
    isUpcoming: true,
    isCompleted: false,
    participantCount: 0,
    batchNumber: "সেমিনার ২০২৬",
    scheduleTime: "সকাল ৯:০০ - বিকাল ৫:০০ (২ দিনব্যাপী)",
    customQuestions: [
      {
        id: "cq_m1",
        question: "আপনার মাদ্রাসায় মোট শিক্ষার্থী (আবাসিক ও অনাবাসিক) সংখ্যা কত?",
        type: "number",
        required: true,
      },
      {
        id: "cq_m2",
        question: "মাদ্রাসার হিসাবরক্ষণে কি কোনো কম্পিউটার বা সফটওয়্যার ব্যবহার করা হয়?",
        type: "dropdown",
        options: ["হ্যাঁ, আধুনিক সফটওয়্যার", "সাধারণ এক্সেল বা কম্পিউটার", "না, সম্পূর্ণ সনাতন খাতা"],
        required: true,
      },
    ],
  },
  {
    id: "evt_3",
    title: "ইমাম প্রশিক্ষণ ও সমাজসেবা নেতৃত্ব কর্মশালা (ব্যাচ ৩)",
    slug: "imam-training-batch-3",
    category: "ইমাম প্রশিক্ষণ",
    bannerImage: "/images/certificate-distribution-shaikh-ahmadullah.webp",
    description: "সফলভাবে সম্পন্ন হওয়া ৩ দিনব্যাপী আবাসিক প্রশিক্ষণ যেখানে সারা দেশের ৬৪ জেলা থেকে নির্বাচিত ইমামগণ অংশগ্রহণ করেন।",
    curriculum: "সম্পন্ন কোর্স কারিকুলাম ও সার্টিফিকেট বিতরণ",
    targetAudience: "নির্বাচিত ইমামগণ",
    requirements: "নিয়মিত ইমামতি",
    seatCapacity: 120,
    applicationStart: "2026-08-01",
    applicationEnd: "2026-08-25",
    eventStartDate: "2026-09-05",
    eventEndDate: "2026-09-07",
    venue: "আস-সুন্নাহ মিলনায়তন, ঢাকা",
    isUpcoming: false,
    isCompleted: true,
    participantCount: 120,
    batchNumber: "ব্যাচ ৩",
    scheduleTime: "সকাল ৯:০০ - বিকাল ৫:০০ (৩ দিনব্যাপী)",
    customQuestions: [],
  },
];

export const MOCK_TRAINERS = [
  {
    id: "trn_1",
    name: "শায়খ আহমাদুল্লাহ",
    title: "চেয়ারম্যান, আস-সুন্নাহ ফাউন্ডেশন",
    bio: "বিশিষ্ট ইসলামী চিন্তাবিদ, লেখক ও দাঈ। সমকালীন সমাজসেবা ও গবেষণামূলক দাওয়াহ কার্যক্রমে অগ্রণী ভূমিকা পালন করছেন।",
    avatarUrl: "/images/shaikh-ahmadullah-portrait.webp",
  },
  {
    id: "trn_2",
    name: "ড. খোন্দকার আব্দুল্লাহ জাহাঙ্গীর (রহ.)",
    title: "অনুপ্রেরণা ও তাত্ত্বিক উপদেষ্টা",
    bio: "তাঁর দাওয়াহ ও হাদিস গবেষণা আস-সুন্নাহ ফাউন্ডেশনের প্রশিক্ষণ কারিকুলামের মূল ভিত্তি হিসেবে পরিচালিত হয়।",
    avatarUrl: "/images/dr-abdullah-jahangir-portrait.webp",
  },
  {
    id: "trn_3",
    name: "মুফতি সাইফুল ইসলাম",
    title: "সিনিয়র প্রশিক্ষক ও খুতবা নিরীক্ষক",
    bio: "দারুল উলুম দেওবন্দের ফাজিল ও সমকালীন ফিকহ গবেষক। জুমার খুতবা ও সামাজিক সচেতনতামূলক মডিউল পরিচালক।",
    avatarUrl: "/images/mufti-saiful-islam-portrait.webp",
  },
];

export const MOCK_STATS = {
  imamTrained: 650,
  madrasaLeaders: 220,
  totalBeneficiaries: 1850,
  districtsCovered: 64,
  activeKhutbahReaders: 480,
  cleanMosquesCount: 310,
};

export const MOCK_NOTICES = [
  {
    "id": "not-1795517923547",
    "title": "দেশব্যাপী ইমাম ও খতিব প্রশিক্ষণ (ব্যাচ ৫) এর অনলাইন রেজিস্ট্রেশন শুরু",
    "date": "২০২৬-১১-২৪",
    "category": "প্রশিক্ষণ বিজ্ঞপ্তি",
    "isPinned": true,
    "pdfUrl": "/documents/notice-batch-5.pdf",
    "slug": "notice-not-1795517923547"
  },
  {
    "id": "not-01",
    "title": "দেশব্যাপী ইমাম ও খতিব প্রশিক্ষণ (ব্যাচ ৪) এর আবেদন গ্রহণ সংক্রান্ত জরুরি বিজ্ঞপ্তি",
    "date": "২০২৬-১১-১০",
    "category": "প্রশিক্ষণ বিজ্ঞপ্তি",
    "isPinned": true,
    "pdfUrl": "/documents/sample-notice.pdf",
    "slug": "notice-not-01"
  },
  {
    "id": "not-02",
    "title": "কওমি ও আলিয়া মাদরাসা মুহতামিম ও শিক্ষক সম্মেলন ২০২৬-এর তারিখ পুনর্নির্ধারণ",
    "date": "২০২৬-১১-০৫",
    "category": "প্রশাসনিক নোটিশ",
    "isPinned": false,
    "pdfUrl": "/documents/madrasa-seminar-notice.pdf",
    "slug": "notice-not-02"
  },
  {
    "id": "not-03",
    "title": "আস-সুন্নাহ শীতকালীন কম্বল ও ত্রাণ বিতরণ কার্যক্রম ২০২৬-এর মাঠপর্যায়ের ভলান্টিয়ার তালিকা",
    "date": "২০২৬-১১-০১",
    "category": "ত্রাণ কার্যক্রম",
    "isPinned": false,
    "pdfUrl": "/documents/winter-relief-volunteers.pdf",
    "slug": "notice-not-03"
  }
];

export const MOCK_LIVE_FEED = [
  {
    id: "feed_1",
    imamName: "মাওলানা আব্দুর রহমান",
    district: "কুমিল্লা সদর",
    mosqueName: "বায়তুল আমান জামে মসজিদ",
    activityType: "মসজিদ ও এলাকা পরিচ্ছন্নতা অভিযান",
    points: 20,
    photoUrl: "/images/mosque-cleanliness-campaign.webp",
    description: "জুমার নামাজের পর মুসল্লি ও যুবকদের নিয়ে মসজিদ চত্বর ও ড্রেন পরিষ্কার-পরিচ্ছন্নতা অভিযান সম্পন্ন করা হয়েছে।",
    timeAgo: "১০ মিনিট আগে",
    currentTotalPoints: 80,
  },
  {
    id: "feed_2",
    imamName: "মুফতি মাহমুদুল হাসান",
    district: "রংপুর",
    mosqueName: "মিঠাপুকুর কেন্দ্রীয় জামে মসজিদ",
    activityType: "বৃক্ষরোপণ কর্মসূচি",
    points: 20,
    photoUrl: "/images/tree-plantation-campaign-shaikh-ahmadullah.webp",
    description: "মসজিদের আশপাশে ও মাদ্রাসার মাঠে ফলজ ও বনজ ৫০টি চারা রোপণ করা হয়েছে।",
    timeAgo: "৪৫ মিনিট আগে",
    currentTotalPoints: 140,
  },
  {
    id: "feed_3",
    imamName: "হাফেজ মাওলানা জাকারিয়া",
    district: "সিলেট",
    mosqueName: "শাহপরাণ জামে মসজিদ",
    activityType: "দাওয়াতুস সুন্নাহ হালাকা",
    points: 15,
    photoUrl: "/images/dawat-us-sunnah-halaqah-session.webp",
    description: "যুবকদের নিয়ে সাপ্তাহিক বিশুদ্ধ কুরআন তিলাওয়াত ও সুন্নাহ ভিত্তিক জীবনযাপনের হালাকা অনুষ্ঠিত হলো।",
    timeAgo: "২ ঘণ্টা আগে",
    currentTotalPoints: 95,
  },
];
