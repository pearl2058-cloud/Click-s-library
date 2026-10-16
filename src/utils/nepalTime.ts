/**
 * Nepal Standard Time (NPT) & Real-time Business Hours Engine
 * NPT is UTC + 5:45 (Nepal has a fixed 5 hour 45 minute offset with no Daylight Saving Time).
 */

export interface NepalTimeState {
  formattedTime: string;
  formattedDate: string;
  dayName: string;
  hours: number;
  minutes: number;
  isNight: boolean;
}

/**
 * Returns current date and time in Nepal Standard Time (UTC+5:45)
 */
export function getNepalTime(): NepalTimeState {
  const now = new Date();
  // UTC time in ms
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  // Nepal is UTC + 5 hours 45 minutes = (5 * 60 + 45) * 60 * 1000 ms = 20,700,000 ms
  const nepalMs = utcMs + (5 * 60 + 45) * 60 * 1000;
  const nepalDate = new Date(nepalMs);

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayName = days[nepalDate.getDay()];

  const hours = nepalDate.getHours();
  const minutes = nepalDate.getMinutes();

  const ampm = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  const displayMinutes = minutes < 10 ? `0${minutes}` : minutes;

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const formattedDate = `${nepalDate.getDate()} ${months[nepalDate.getMonth()]} ${nepalDate.getFullYear()}`;
  const formattedTime = `${displayHours}:${displayMinutes} ${ampm}`;

  return {
    formattedTime,
    formattedDate,
    dayName,
    hours,
    minutes,
    isNight: hours < 6 || hours >= 21,
  };
}

export interface BusinessStatus {
  isOpen: boolean;
  isOpen24Hours: boolean;
  statusText: string;
  badgeColor: 'emerald' | 'amber' | 'rose' | 'indigo';
  closesAt?: string;
  opensAt?: string;
}

/**
 * Parses time string like "09:00 AM" or "06:30 PM" into minutes from midnight (0-1439)
 */
export function parseTimeString(timeStr: string): number | null {
  if (!timeStr) return null;
  const clean = timeStr.trim().toUpperCase();
  const match = clean.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/);
  if (!match) return null;

  let hour = parseInt(match[1], 10);
  const minute = parseInt(match[2], 10);
  const ampm = match[3];

  if (ampm === 'PM' && hour < 12) hour += 12;
  if (ampm === 'AM' && hour === 12) hour = 0;

  return hour * 60 + minute;
}

/**
 * Calculates whether a business is currently open in Nepal Standard Time
 */
export function calculateRealtimeStatus(
  openingHours: {
    open: string;
    close: string;
    days: string;
    isOpen24Hours?: boolean;
  },
  override?: 'auto' | 'open' | 'closed' | 'busy' | 'emergency-only'
): BusinessStatus {
  if (override === 'closed') {
    return {
      isOpen: false,
      isOpen24Hours: false,
      statusText: 'Temporarily Closed (Updated by Owner)',
      badgeColor: 'rose',
    };
  }

  if (override === 'busy') {
    return {
      isOpen: true,
      isOpen24Hours: Boolean(openingHours.isOpen24Hours),
      statusText: 'Open • High Traffic / Rush Hours Active',
      badgeColor: 'amber',
    };
  }

  if (override === 'emergency-only') {
    return {
      isOpen: true,
      isOpen24Hours: true,
      statusText: 'Open for Emergency Patients Only',
      badgeColor: 'indigo',
    };
  }

  if (override === 'open') {
    return {
      isOpen: true,
      isOpen24Hours: Boolean(openingHours.isOpen24Hours),
      statusText: 'Open Now (Confirmed Live by Owner)',
      badgeColor: 'emerald',
    };
  }

  if (openingHours.isOpen24Hours) {
    return {
      isOpen: true,
      isOpen24Hours: true,
      statusText: 'Open 24/7 (Emergency / Inpatient Active)',
      badgeColor: 'emerald',
    };
  }

  const nepal = getNepalTime();
  const currentMinutes = nepal.hours * 60 + nepal.minutes;
  const currentDay = nepal.dayName;

  // Check if today is a working day
  const daysLower = openingHours.days.toLowerCase();
  let isWorkingDay = true;

  if (daysLower.includes('sunday - friday') || daysLower.includes('sun - fri')) {
    // In Nepal, Saturday is the official weekly weekend holiday!
    if (currentDay === 'Saturday') {
      isWorkingDay = false;
    }
  } else if (daysLower.includes('monday - friday') || daysLower.includes('mon - fri')) {
    if (currentDay === 'Saturday' || currentDay === 'Sunday') {
      isWorkingDay = false;
    }
  } else if (daysLower.includes('sunday - thursday')) {
    if (currentDay === 'Friday' || currentDay === 'Saturday') {
      isWorkingDay = false;
    }
  }

  const openMinutes = parseTimeString(openingHours.open);
  const closeMinutes = parseTimeString(openingHours.close);

  if (openMinutes === null || closeMinutes === null) {
    return {
      isOpen: true,
      isOpen24Hours: false,
      statusText: `Open Today • ${openingHours.open} - ${openingHours.close}`,
      badgeColor: 'emerald',
    };
  }

  if (!isWorkingDay) {
    return {
      isOpen: false,
      isOpen24Hours: false,
      statusText: 'Closed Today (Weekly Holiday)',
      badgeColor: 'rose',
      opensAt: `Sunday at ${openingHours.open}`,
    };
  }

  if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
    // Closes in less than 45 minutes?
    const minutesLeft = closeMinutes - currentMinutes;
    if (minutesLeft <= 45) {
      return {
        isOpen: true,
        isOpen24Hours: false,
        statusText: `Closing Soon (${minutesLeft}m left)`,
        badgeColor: 'amber',
        closesAt: openingHours.close,
      };
    }

    return {
      isOpen: true,
      isOpen24Hours: false,
      statusText: `Open Now • Closes ${openingHours.close}`,
      badgeColor: 'emerald',
      closesAt: openingHours.close,
    };
  }

  if (currentMinutes < openMinutes) {
    return {
      isOpen: false,
      isOpen24Hours: false,
      statusText: `Closed Now • Opens today at ${openingHours.open}`,
      badgeColor: 'rose',
      opensAt: openingHours.open,
    };
  }

  return {
    isOpen: false,
    isOpen24Hours: false,
    statusText: `Closed for the day • Opens at ${openingHours.open}`,
    badgeColor: 'rose',
    opensAt: openingHours.open,
  };
}
