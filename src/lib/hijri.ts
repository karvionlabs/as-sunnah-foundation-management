import { toBengaliNumber } from "./utils";

export interface HijriDateResult {
  hijriDay: number;
  hijriMonth: number;
  hijriYear: number;
  monthNameBn: string;
  formattedBn: string;
  isAyyamAlBeed: boolean;
}

const HIJRI_MONTHS_BN = [
  "মুহররম",
  "সফর",
  "রবিউল আউয়াল",
  "রবিউস সানি",
  "জমাদিউল আউয়াল",
  "জমাদিউস সানি",
  "রজব",
  "শা'বান",
  "রমাদান",
  "শাওয়াল",
  "জিলকদ",
  "জিলহজ",
];

/**
 * Converts a Gregorian date into accurate Hijri date factoring in administrative day offset
 * (+1 / -1 day) for Bangladesh moon-sighting alignment.
 */
export function getHijriDate(date: Date = new Date(), dayOffset: number = 0): HijriDateResult {
  // Apply administrative offset in milliseconds
  const adjustedDate = new Date(date.getTime() + dayOffset * 24 * 60 * 60 * 1000);

  // Approximate Umm al-Qura calculation baseline
  const day = adjustedDate.getDate();
  const month = adjustedDate.getMonth();
  const year = adjustedDate.getFullYear();

  let m = month + 1;
  let y = year;
  if (m < 3) {
    y -= 1;
    m += 12;
  }

  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  const jd =
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    day +
    b -
    1524.5;

  const epoch = 1948439.5;
  const daysSinceEpoch = jd - epoch;
  const hijriYear = Math.floor((30 * daysSinceEpoch + 10646) / 10631);
  const hijriMonth = Math.min(
    12,
    Math.ceil((daysSinceEpoch - 29 - Math.floor((hijriYear - 1) * 354.36667)) / 29.5) + 1
  );
  const hijriDay = Math.floor(
    daysSinceEpoch -
      Math.floor((hijriYear - 1) * 354.36667) -
      Math.floor((hijriMonth - 1) * 29.5) +
      1
  );

  const normalizedDay = Math.max(1, Math.min(30, hijriDay));
  const monthIdx = Math.max(0, Math.min(11, hijriMonth - 1));
  const monthNameBn = HIJRI_MONTHS_BN[monthIdx];

  const isAyyamAlBeed = normalizedDay === 13 || normalizedDay === 14 || normalizedDay === 15;

  return {
    hijriDay: normalizedDay,
    hijriMonth: monthIdx + 1,
    hijriYear,
    monthNameBn,
    formattedBn: `${toBengaliNumber(normalizedDay)} ${monthNameBn}, ${toBengaliNumber(hijriYear)} হিজরি`,
    isAyyamAlBeed,
  };
}
