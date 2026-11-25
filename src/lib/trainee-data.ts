export interface TrainedImam {
  id: string;
  name: string;
  phone: string;
  mosqueName: string;
  division: string;
  district: string;
  upazila: string;
  totalPoints: number;
  internalStars: number;
  daysInactive: number;
  isRedFlagged: boolean;
  lastActive: string;
  batch: string;
}

export const MOCK_TRAINED_IMAMS: TrainedImam[] = [
  {
    id: "trn_user",
    name: "মুহাম্মদ আসাদুল্লাহ",
    phone: "01884636312",
    mosqueName: "বায়তুল জান্নাত জামে মসজিদ",
    division: "ঢাকা",
    district: "ঢাকা",
    upazila: "বাড্ডা / আফতাবনগর",
    totalPoints: 220,
    internalStars: 5,
    daysInactive: 1,
    isRedFlagged: false,
    lastActive: "আজকে সক্রিয় (খুতবা ও ফিল্ডওয়ার্ক)",
    batch: "ব্যাচ ৩",
  },
  {
    id: "trn_1",
    name: "মাওলানা আব্দুর রহমান",
    phone: "01711000001",
    mosqueName: "বায়তুল আমান জামে মসজিদ",
    division: "চট্টগ্রাম",
    district: "কুমিল্লা",
    upazila: "কুমিল্লা সদর",
    totalPoints: 260,
    internalStars: 5,
    daysInactive: 1,
    isRedFlagged: false,
    lastActive: "আজ সকালে (পরিচ্ছন্নতা অভিযান)",
    batch: "ব্যাচ ৩",
  },
  {
    id: "trn_2",
    name: "মুফতি জহিরুল ইসলাম",
    phone: "01811000002",
    mosqueName: "চান্দগাঁও কেন্দ্রীয় জামে মসজিদ",
    division: "চট্টগ্রাম",
    district: "চট্টগ্রাম",
    upazila: "চান্দগাঁও",
    totalPoints: 180,
    internalStars: 4,
    daysInactive: 2,
    isRedFlagged: false,
    lastActive: "গতকাল (খুতবা ডাউনলোড)",
    batch: "ব্যাচ ৩",
  },
  {
    id: "trn_3",
    name: "হাফেজ মাওলানা জাকারিয়া",
    phone: "01911000003",
    mosqueName: "শাহপরাণ জামে মসজিদ",
    division: "সিলেট",
    district: "সিলেট",
    upazila: "শাহপরাণ",
    totalPoints: 110,
    internalStars: 3,
    daysInactive: 4,
    isRedFlagged: false,
    lastActive: "৪ দিন আগে (যুব হালাকা)",
    batch: "ব্যাচ ৩",
  },
  {
    id: "trn_4",
    name: "মাওলানা আনোয়ার হোসেন",
    phone: "01511000004",
    mosqueName: "কাশিমনগর বাইতুর রহমান মসজিদ",
    division: "চট্টগ্রাম",
    district: "ফেনী",
    upazila: "ফেনী সদর",
    totalPoints: 15,
    internalStars: 1,
    daysInactive: 64,
    isRedFlagged: true,
    lastActive: "৬৪ দিন পূর্বে",
    batch: "ব্যাচ ২",
  },
  {
    id: "trn_5",
    name: "মাওলানা কায়সার হামিদ",
    phone: "01711000088",
    mosqueName: "রৌমারী কেন্দ্রীয় জামে মসজিদ",
    division: "রংপুর",
    district: "কুড়িগ্রাম",
    upazila: "রৌমারী",
    totalPoints: 20,
    internalStars: 2,
    daysInactive: 72,
    isRedFlagged: true,
    lastActive: "৭২ দিন পূর্বে",
    batch: "ব্যাচ ১",
  },
  {
    id: "trn_6",
    name: "মুফতি মাহমুদুল হাসান",
    phone: "01712000002",
    mosqueName: "মিঠাপুকুর কেন্দ্রীয় জামে মসজিদ",
    division: "রংপুর",
    district: "রংপুর",
    upazila: "মিঠাপুকুর",
    totalPoints: 140,
    internalStars: 4,
    daysInactive: 3,
    isRedFlagged: false,
    lastActive: "৩ দিন আগে (বৃক্ষরোপণ)",
    batch: "ব্যাচ ৩",
  },
  {
    id: "trn_7",
    name: "মাওলানা তারেক মনোয়ার",
    phone: "01611000099",
    mosqueName: "দারুল উলুম জামে মসজিদ",
    division: "সিলেট",
    district: "সিলেট",
    upazila: "কোতোয়ালী",
    totalPoints: 195,
    internalStars: 5,
    daysInactive: 1,
    isRedFlagged: false,
    lastActive: "আজ সকালে",
    batch: "ব্যাচ ২",
  },
  {
    id: "trn_8",
    name: "মাওলানা মুস্তাফিজুর রহমান",
    phone: "01713000055",
    mosqueName: "চকবাজার শাহী মসজিদ",
    division: "চট্টগ্রাম",
    district: "চট্টগ্রাম",
    upazila: "চকবাজার",
    totalPoints: 210,
    internalStars: 5,
    daysInactive: 2,
    isRedFlagged: false,
    lastActive: "গতকাল",
    batch: "ব্যাচ ৩",
  },
  {
    id: "trn_9",
    name: "মাওলানা সাখাওয়াতুল্লাহ",
    phone: "01714000044",
    mosqueName: "মিরপুর বায়তুল ফালাহ জামে মসজিদ",
    division: "ঢাকা",
    district: "ঢাকা",
    upazila: "মিরপুর",
    totalPoints: 230,
    internalStars: 5,
    daysInactive: 1,
    isRedFlagged: false,
    lastActive: "আজ দুপুর",
    batch: "ব্যাচ ১",
  },
  {
    id: "trn_10",
    name: "হাফেজ মাওলানা নূরুল ইসলাম",
    phone: "01815000033",
    mosqueName: "উত্তরা ৩ নং সেক্টর জামে মসজিদ",
    division: "ঢাকা",
    district: "ঢাকা",
    upazila: "উত্তরা",
    totalPoints: 175,
    internalStars: 4,
    daysInactive: 5,
    isRedFlagged: false,
    lastActive: "৫ দিন আগে",
    batch: "ব্যাচ ২",
  },
];

export const BANGLADESH_DIVISIONS: Record<string, string[]> = {
  "ঢাকা": ["ঢাকা", "গাজীপুর", "নারায়ণগঞ্জ", "নরসিংদী", "টাঙ্গাইল", "ফরিদপুর", "মানিকগঞ্জ"],
  "চট্টগ্রাম": ["চট্টগ্রাম", "কুমিল্লা", "ফেনী", "নোয়াখালী", "কক্সবাজার", "ব্রাহ্মণবাড়িয়া", "চাঁদপুর"],
  "সিলেট": ["সিলেট", "মৌলভীবাজার", "হবিগঞ্জ", "সুনামগঞ্জ"],
  "রাজশাহী": ["রাজশাহী", "বগুড়া", "পাবনা", "সিরাজগঞ্জ", "নওগাঁ", "নাটোর"],
  "রংপুর": ["রংপুর", "কুড়িগ্রাম", "দিনাজপুর", "গাইবান্ধা", "নীলফামারী"],
  "খুলনা": ["খুলনা", "যশোর", "কুষ্টিয়া", "বাগেরহাট", "সাতক্ষীরা"],
  "বরিশাল": ["বরিশাল", "পটুয়াখালী", "ভোলা", "পিরোজপুর"],
  "ময়মনসিংহ": ["ময়মনসিংহ", "জামালপুর", "নেত্রকোণা", "শেরপুর"],
};

export function getImamsByDistrict(district: string): TrainedImam[] {
  const norm = district.trim().toLowerCase();
  return MOCK_TRAINED_IMAMS.filter((imam) => imam.district.toLowerCase().includes(norm) || norm.includes(imam.district.toLowerCase()));
}

export function getImamsByDivisionDistrictUpazila(division?: string, district?: string, upazila?: string): TrainedImam[] {
  return MOCK_TRAINED_IMAMS.filter((imam) => {
    if (division && imam.division !== division) return false;
    if (district && !imam.district.includes(district) && !district.includes(imam.district)) return false;
    if (upazila && upazila.trim()) {
      return imam.upazila.includes(upazila.trim()) || upazila.trim().includes(imam.upazila);
    }
    return true;
  });
}
