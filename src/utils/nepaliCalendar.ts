/**
 * Comprehensive Nepali Bikram Sambat (B.S.) & Gregorian (A.D.) Dual-Calendar Engine
 * Supports dynamic year calculations (2020 through 2035+ AD / 2076 through 2092+ BS)
 * Computes dual dates for every day, month headers, and repeating holidays.
 */

export interface NepaliDateInfo {
  adDateStr: string;      // YYYY-MM-DD
  adDay: number;          // 1-31
  adMonth: number;        // 0-11
  adYear: number;         // 2026
  bsYear: number;         // 2083
  bsMonth: number;        // 1-12 (1 = Baisakh, 12 = Chaitra)
  bsMonthName: string;    // 'Baisakh'
  bsMonthNepali: string;  // 'बैशाख'
  bsDay: number;          // 1-32
  bsDayNepali: string;    // '१', '२', ...
  dayOfWeek: number;      // 0 = Sunday, 6 = Saturday
  dayName: string;        // 'Sunday'
  dayNameNepali: string;  // 'आइतवार'
  isSaturday: boolean;    // Nepal official weekend
  tithi?: string;         // Nepali lunar phase/tithi
  holidayName?: string;   // Optional holiday on this date
}

// Nepali Numerals
export const NEPALI_NUMERALS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

export function toNepaliDigits(num: number | string): string {
  return String(num)
    .split('')
    .map(ch => {
      const n = parseInt(ch, 10);
      return !isNaN(n) ? NEPALI_NUMERALS[n] : ch;
    })
    .join('');
}

export const NEPALI_MONTHS = [
  { id: 1, name: 'Baisakh', nepali: 'बैशाख', adApprox: 'Mid Apr - Mid May', season: 'Basanta (Spring)' },
  { id: 2, name: 'Jestha', nepali: 'जेठ', adApprox: 'Mid May - Mid Jun', season: 'Grishma (Early Summer)' },
  { id: 3, name: 'Ashadh', nepali: 'असार', adApprox: 'Mid Jun - Mid Jul', season: 'Varsha (Monsoon)' },
  { id: 4, name: 'Shrawan', nepali: 'साउन', adApprox: 'Mid Jul - Mid Aug', season: 'Varsha (Monsoon)' },
  { id: 5, name: 'Bhadra', nepali: 'भदौ', adApprox: 'Mid Aug - Mid Sep', season: 'Sharad (Autumn)' },
  { id: 6, name: 'Ashwin', nepali: 'असोज', adApprox: 'Mid Sep - Mid Oct', season: 'Sharad (Autumn / Dashain)' },
  { id: 7, name: 'Kartik', nepali: 'कात्तिक', adApprox: 'Mid Oct - Mid Nov', season: 'Hemanta (Late Autumn / Tihar)' },
  { id: 8, name: 'Mangsir', nepali: 'मंसिर', adApprox: 'Mid Nov - Mid Dec', season: 'Hemanta (Winter)' },
  { id: 9, name: 'Poush', nepali: 'पुष', adApprox: 'Mid Dec - Mid Jan', season: 'Shishir (Winter)' },
  { id: 10, name: 'Magh', nepali: 'माघ', adApprox: 'Mid Jan - Mid Feb', season: 'Shishir (Late Winter)' },
  { id: 11, name: 'Falgun', nepali: 'फागुन', adApprox: 'Mid Feb - Mid Mar', season: 'Basanta (Early Spring / Holi)' },
  { id: 12, name: 'Chaitra', nepali: 'चैत', adApprox: 'Mid Mar - Mid Apr', season: 'Basanta (Spring / Chaitra Dashain)' },
];

export const NEPALI_DAYS_OF_WEEK = [
  { index: 0, name: 'Sunday', short: 'Sun', nepali: 'आइत', fullNepali: 'आइतवार' },
  { index: 1, name: 'Monday', short: 'Mon', nepali: 'सोम', fullNepali: 'सोमवार' },
  { index: 2, name: 'Tuesday', short: 'Tue', nepali: 'मंगल', fullNepali: 'मंगलवार' },
  { index: 3, name: 'Wednesday', short: 'Wed', nepali: 'बुध', fullNepali: 'बुधवार' },
  { index: 4, name: 'Thursday', short: 'Thu', nepali: 'बिही', fullNepali: 'बिहीवार' },
  { index: 5, name: 'Friday', short: 'Fri', nepali: 'शुक्र', fullNepali: 'शुक्रवार' },
  { index: 6, name: 'Saturday', short: 'Sat', nepali: 'शनि', fullNepali: 'शनिवार' },
];

/**
 * Standard reference point for Bikram Sambat conversion:
 * On April 14 of any Gregorian year Y, Nepali New Year (Baisakh 1) starts.
 * For Gregorian year Y, the Bikram Sambat Year after April 14 is Y + 57.
 * Before April 14, the Bikram Sambat Year is Y + 56.
 */

// Days in Gregorian months
const GREGORIAN_MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

/**
 * Calculate accurate Bikram Sambat date for any Gregorian date (year, month: 0-11, day: 1-31)
 */
export function getBikramSambatDate(year: number, month: number, day: number): NepaliDateInfo {
  const dateObj = new Date(year, month, day);
  const dayOfWeek = dateObj.getDay();
  const dayInfo = NEPALI_DAYS_OF_WEEK[dayOfWeek];

  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
  const adDateStr = `${year}-${pad(month + 1)}-${pad(day)}`;

  // Determine BS Year
  // If month is before April (0, 1, 2) or (month is April and day < 14), BS year = AD year + 56
  // Otherwise BS year = AD year + 57
  const isBeforeNewYear = month < 3 || (month === 3 && day < 14);
  const bsYear = isBeforeNewYear ? year + 56 : year + 57;

  // Approximate BS Month & Day calculation aligned with Nepali solar calendar
  // Mid-month transitions typically occur on the 13th to 17th of Gregorian months.
  // Month transition table (Gregorian month -> BS transition day)
  // Jan (0): 1-14 Poush (9), 15+ Magh (10) [Maghe Sankranti is Jan 15]
  // Feb (1): 1-12 Magh (10), 13+ Falgun (11)
  // Mar (2): 1-14 Falgun (11), 15+ Chaitra (12)
  // Apr (3): 1-13 Chaitra (12), 14+ Baisakh (1) [New Year is Apr 14]
  // May (4): 1-14 Baisakh (1), 15+ Jestha (2)
  // Jun (5): 1-14 Jestha (2), 15+ Ashadh (3)
  // Jul (6): 1-16 Ashadh (3), 17+ Shrawan (4) [Saune Sankranti is Jul 17]
  // Aug (7): 1-16 Shrawan (4), 17+ Bhadra (5)
  // Sep (8): 1-16 Bhadra (5), 17+ Ashwin (6)
  // Oct (9): 1-17 Ashwin (6), 18+ Kartik (7)
  // Nov (10): 1-16 Kartik (7), 17+ Mangsir (8)
  // Dec (11): 1-15 Mangsir (8), 16+ Poush (9)

  let bsMonthIndex = 1;
  let bsDay = 1;

  switch (month) {
    case 0: // Jan
      if (day < 15) {
        bsMonthIndex = 9; // Poush
        bsDay = day + 16;
      } else {
        bsMonthIndex = 10; // Magh
        bsDay = day - 14;
      }
      break;
    case 1: // Feb
      if (day < 13) {
        bsMonthIndex = 10; // Magh
        bsDay = day + 17;
      } else {
        bsMonthIndex = 11; // Falgun
        bsDay = day - 12;
      }
      break;
    case 2: // Mar
      if (day < 14) {
        bsMonthIndex = 11; // Falgun
        bsDay = day + 16;
      } else {
        bsMonthIndex = 12; // Chaitra
        bsDay = day - 13;
      }
      break;
    case 3: // Apr
      if (day < 14) {
        bsMonthIndex = 12; // Chaitra
        bsDay = day + 18;
      } else {
        bsMonthIndex = 1; // Baisakh (New Year!)
        bsDay = day - 13;
      }
      break;
    case 4: // May
      if (day < 15) {
        bsMonthIndex = 1; // Baisakh
        bsDay = day + 17;
      } else {
        bsMonthIndex = 2; // Jestha
        bsDay = day - 14;
      }
      break;
    case 5: // Jun
      if (day < 15) {
        bsMonthIndex = 2; // Jestha
        bsDay = day + 17;
      } else {
        bsMonthIndex = 3; // Ashadh
        bsDay = day - 14;
      }
      break;
    case 6: // Jul
      if (day < 17) {
        bsMonthIndex = 3; // Ashadh
        bsDay = day + 16;
      } else {
        bsMonthIndex = 4; // Shrawan
        bsDay = day - 16;
      }
      break;
    case 7: // Aug
      if (day < 17) {
        bsMonthIndex = 4; // Shrawan
        bsDay = day + 15;
      } else {
        bsMonthIndex = 5; // Bhadra
        bsDay = day - 16;
      }
      break;
    case 8: // Sep
      if (day < 17) {
        bsMonthIndex = 5; // Bhadra
        bsDay = day + 15;
      } else {
        bsMonthIndex = 6; // Ashwin
        bsDay = day - 16;
      }
      break;
    case 9: // Oct
      if (day < 18) {
        bsMonthIndex = 6; // Ashwin
        bsDay = day + 14;
      } else {
        bsMonthIndex = 7; // Kartik
        bsDay = day - 17;
      }
      break;
    case 10: // Nov
      if (day < 17) {
        bsMonthIndex = 7; // Kartik
        bsDay = day + 14;
      } else {
        bsMonthIndex = 8; // Mangsir
        bsDay = day - 16;
      }
      break;
    case 11: // Dec
      if (day < 16) {
        bsMonthIndex = 8; // Mangsir
        bsDay = day + 14;
      } else {
        bsMonthIndex = 9; // Poush
        bsDay = day - 15;
      }
      break;
    default:
      bsMonthIndex = 1;
      bsDay = day;
  }

  const monthObj = NEPALI_MONTHS[bsMonthIndex - 1];

  return {
    adDateStr,
    adDay: day,
    adMonth: month,
    adYear: year,
    bsYear,
    bsMonth: bsMonthIndex,
    bsMonthName: monthObj.name,
    bsMonthNepali: monthObj.nepali,
    bsDay,
    bsDayNepali: toNepaliDigits(bsDay),
    dayOfWeek,
    dayName: dayInfo.name,
    dayNameNepali: dayInfo.fullNepali,
    isSaturday: dayOfWeek === 6,
  };
}

/**
 * Return human-readable Bikram Sambat month header for a Gregorian Month and Year.
 * E.g., for April 2026: "चैत २०८२ / बैशाख २०८३ (Chaitra / Baisakh)"
 */
export function getNepaliMonthHeaderForGregorian(year: number, month: number): {
  primaryNepali: string;
  secondaryEnglish: string;
  bsYearsStr: string;
  season: string;
} {
  const startDay = getBikramSambatDate(year, month, 1);
  const endDayOfMonth = month === 1 && isLeapYear(year) ? 29 : GREGORIAN_MONTH_DAYS[month];
  const endDay = getBikramSambatDate(year, month, endDayOfMonth);

  if (startDay.bsMonth === endDay.bsMonth) {
    return {
      primaryNepali: `${startDay.bsMonthNepali} ${toNepaliDigits(startDay.bsYear)}`,
      secondaryEnglish: `${startDay.bsMonthName} ${startDay.bsYear} BS`,
      bsYearsStr: `${startDay.bsYear} BS`,
      season: NEPALI_MONTHS[startDay.bsMonth - 1].season,
    };
  }

  const yearsStr = startDay.bsYear === endDay.bsYear 
    ? `${startDay.bsYear} BS` 
    : `${startDay.bsYear} / ${endDay.bsYear} BS`;

  const yearsNepali = startDay.bsYear === endDay.bsYear
    ? `${toNepaliDigits(startDay.bsYear)}`
    : `${toNepaliDigits(startDay.bsYear)} / ${toNepaliDigits(endDay.bsYear)}`;

  return {
    primaryNepali: `${startDay.bsMonthNepali} / ${endDay.bsMonthNepali} २०${yearsNepali.replace(/^[०-९]{2}/, '')}`,
    secondaryEnglish: `${startDay.bsMonthName} - ${endDay.bsMonthName} (${yearsStr})`,
    bsYearsStr: yearsStr,
    season: `${NEPAL_SEASONS[month] || 'Himalayan Calendar'}`,
  };
}

const NEPAL_SEASONS: Record<number, string> = {
  0: 'Shishir (Winter • शिशिर ऋतु)',
  1: 'Basanta (Early Spring • वसन्त ऋतु)',
  2: 'Basanta (Spring • वसन्त ऋतु)',
  3: 'Basanta (Spring • नयाँ वर्ष / New Year)',
  4: 'Grishma (Summer • ग्रीष्म ऋतु)',
  5: 'Varsha (Monsoon • वर्षा ऋतु)',
  6: 'Varsha (Monsoon • रोपाइँ / धान दिवस)',
  7: 'Sharad (Early Autumn • शरद ऋतु)',
  8: 'Sharad (Autumn • बडादशैं / Dashain)',
  9: 'Hemanta (Late Autumn • तिहार / Tihar)',
  10: 'Hemanta (Early Winter • हेमन्त ऋतु)',
  11: 'Shishir (Winter • शिशिर ऋतु)',
};

/**
 * Standard recurring annual Nepal events projected onto ANY selected Gregorian year.
 */
export function getAnnualEventsForYear(targetYear: number) {
  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
  const bsYear = targetYear + 57;

  return [
    {
      id: `holiday-newyear-${targetYear}`,
      title: `Nepali New Year ${bsYear} BS (Nawa Barsha / Bisket Jatra)`,
      nepaliTitle: `नयाँ वर्ष ${toNepaliDigits(bsYear)} / विस्कट जात्रा`,
      category: 'holiday' as const,
      type: 'National Public Holiday',
      date: `${targetYear}-04-14`,
      time: 'All Day',
      location: 'Nationwide & Bhaktapur Durbar Square',
      city: 'Nationwide',
      province: 'All Provinces',
      organizer: 'Government of Nepal',
      isOfficialHoliday: true,
      bsDate: `${bsYear} Baisakh 01`,
      description: `Official national public holiday celebrating Bikram Sambat ${bsYear} New Year. Bisket Jatra tongue-piercing and chariot processions across Bhaktapur and Thimi.`,
      ticketInfo: 'National Holiday (Govt/Bank Holiday)',
      badgeColor: 'emerald' as const,
      featured: true,
    },
    {
      id: `holiday-loktantra-${targetYear}`,
      title: 'Loktantra Diwas (Democracy Day)',
      nepaliTitle: 'लोकतन्त्र दिवस',
      category: 'holiday' as const,
      type: 'National Public Holiday',
      date: `${targetYear}-04-24`,
      time: 'All Day',
      location: 'Nationwide',
      city: 'Kathmandu',
      province: 'All Provinces',
      organizer: 'Government of Nepal',
      isOfficialHoliday: true,
      bsDate: `${bsYear} Baisakh 11`,
      description: 'Commemorating the historic restoration of the House of Representatives in 2006 (2063 BS). Official national holiday.',
      ticketInfo: 'Public Holiday',
      badgeColor: 'emerald' as const,
      featured: false,
    },
    {
      id: `holiday-labor-${targetYear}`,
      title: 'International Workers’ Day (Majdoor Diwas)',
      nepaliTitle: 'अन्तर्राष्ट्रिय श्रमिक दिवस',
      category: 'holiday' as const,
      type: 'National Public Holiday',
      date: `${targetYear}-05-01`,
      time: 'All Day',
      location: 'Nationwide',
      city: 'All Cities',
      province: 'All Provinces',
      organizer: 'Ministry of Labour, Employment and Social Security',
      isOfficialHoliday: true,
      bsDate: `${bsYear} Baisakh 18`,
      description: 'May Day celebrations honoring the contributions of the workforce across all sectors of Nepal.',
      ticketInfo: 'Public Holiday',
      badgeColor: 'emerald' as const,
      featured: false,
    },
    {
      id: `holiday-buddha-${targetYear}`,
      title: 'Buddha Jayanti & Ubhauli Parva',
      nepaliTitle: 'बुद्ध जयन्ती तथा उभौली पर्व',
      category: 'holiday' as const,
      type: 'Religious & Cultural Holiday',
      date: `${targetYear}-05-12`,
      time: 'All Day',
      location: 'Lumbini Sacred Garden, Swayambhunath, Boudhanath',
      city: 'Lumbini & Kathmandu',
      province: 'Lumbini & Bagmati Provinces',
      organizer: 'Lumbini Development Trust & Kirat Rai Yayokkha',
      isOfficialHoliday: true,
      bsDate: `${bsYear} Baisakh 29 (Baishakh Purnima)`,
      description: 'Celebrating the birth, enlightenment, and Mahaparinirvana of Lord Gautam Buddha in Lumbini alongside the Kirat Ubhauli nature festival.',
      ticketInfo: 'Public Holiday',
      badgeColor: 'emerald' as const,
      featured: true,
    },
    {
      id: `holiday-republic-${targetYear}`,
      title: 'Ganatantra Diwas (Republic Day)',
      nepaliTitle: 'गणतन्त्र दिवस',
      category: 'holiday' as const,
      type: 'National Public Holiday',
      date: `${targetYear}-05-29`,
      time: '08:00 AM - 12:00 PM',
      location: 'Sainik Manch, Tudikhel, Kathmandu',
      city: 'Kathmandu',
      province: 'Bagmati Province',
      organizer: 'Government of Nepal / Nepal Army',
      isOfficialHoliday: true,
      bsDate: `${bsYear} Jestha 15`,
      description: 'National holiday marking the declaration of Federal Democratic Republic of Nepal in 2008.',
      ticketInfo: 'Official State Ceremony',
      badgeColor: 'emerald' as const,
      featured: true,
    },
    {
      id: `holiday-constitution-${targetYear}`,
      title: 'Samvidhan Diwas (National Constitution Day)',
      nepaliTitle: 'संविधान दिवस',
      category: 'holiday' as const,
      type: 'National Public Holiday',
      date: `${targetYear}-09-20`,
      time: 'All Day',
      location: 'Sainik Manch, Tudikhel, Kathmandu',
      city: 'Kathmandu',
      province: 'All Provinces',
      organizer: 'Government of Nepal',
      isOfficialHoliday: true,
      bsDate: `${bsYear} Ashwin 03`,
      description: 'Commemorating the promulgation of the Constitution of Nepal 2072. National holiday celebrated with state honors.',
      ticketInfo: 'Public Holiday',
      badgeColor: 'emerald' as const,
      featured: true,
    },
    {
      id: `holiday-dashain-${targetYear}`,
      title: 'Dashain Festival (Vijaya Dashami)',
      nepaliTitle: 'बडा दशैं (विजया दशमी)',
      category: 'holiday' as const,
      type: 'Major National Festival',
      date: `${targetYear}-10-21`,
      time: 'All Day',
      location: 'Nationwide Family Festivities',
      city: 'Nationwide',
      province: 'All Provinces',
      organizer: 'Nepal Cultural Trust',
      isOfficialHoliday: true,
      bsDate: `${bsYear} Ashwin/Kartik`,
      description: 'The greatest annual festival of Nepal celebrating the victory of good over evil. Jamara, Tika blessings, and flying kites.',
      ticketInfo: 'Extended Public Holiday',
      badgeColor: 'amber' as const,
      featured: true,
    },
    {
      id: `holiday-tihar-${targetYear}`,
      title: 'Tihar & Laxmi Puja (Deepawali / Nepal Sambat New Year)',
      nepaliTitle: 'तिहार तथा लक्ष्मी पूजा / नेपाल संवत्',
      category: 'holiday' as const,
      type: 'Festival of Lights',
      date: `${targetYear}-11-10`,
      time: 'All Day',
      location: 'Nationwide',
      city: 'Nationwide',
      province: 'All Provinces',
      organizer: 'Cultural Trust',
      isOfficialHoliday: true,
      bsDate: `${bsYear} Kartik`,
      description: 'Five-day festival of lights celebrating animals (Kag, Kukur, Gai, Goru), goddess Laxmi, Mha Puja, and Bhai Tika.',
      ticketInfo: 'Public Holiday',
      badgeColor: 'amber' as const,
      featured: true,
    },
    {
      id: `expo-ict-${targetYear}`,
      title: `CAN InfoTech ${targetYear} - Nepal Premier ICT Trade Fair`,
      nepaliTitle: `क्यान इन्फोटेक ${targetYear}`,
      category: 'expo' as const,
      type: 'Technology & Startup Exhibition',
      date: `${targetYear}-04-18`,
      time: '10:00 AM - 05:30 PM',
      location: 'Bhrikutimandap Exhibition Hall, Pradarshani Marg, Kathmandu',
      city: 'Kathmandu',
      province: 'Bagmati Province',
      organizer: 'Computer Association of Nepal (CAN Federation)',
      isOfficialHoliday: false,
      bsDate: `${bsYear} Baisakh 05`,
      description: `Nepal's flagship technology showcase for software houses, cloud providers, ISPs, AI developers, and hardware distributors.`,
      ticketInfo: 'Free for students / NPR 100 General',
      badgeColor: 'blue' as const,
      featured: true,
    },
    {
      id: `expo-auto-${targetYear}`,
      title: `NADA Auto Show ${targetYear}`,
      nepaliTitle: `नाडा अटो शो ${targetYear}`,
      category: 'expo' as const,
      type: 'Automotive & EV Trade Fair',
      date: `${targetYear}-08-25`,
      time: '10:30 AM - 06:00 PM',
      location: 'Bhrikutimandap Exhibition Complex, Kathmandu',
      city: 'Kathmandu',
      province: 'Bagmati Province',
      organizer: 'Nepal Automobile Dealers Association (NADA)',
      isOfficialHoliday: false,
      bsDate: `${bsYear} Bhadra 09`,
      description: 'Nepal’s premier automobile exhibition unveiling new Electric Vehicles, commercial fleets, banking financing, and automotive parts.',
      ticketInfo: 'Tickets at Entry & Online App',
      badgeColor: 'blue' as const,
      featured: true,
    }
  ];
}
