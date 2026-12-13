import type { LanguageCode } from '../types/client';

export interface ConakryOpenStatus {
  isOpen: boolean;
  isOnCall?: boolean;
  label: string;
}

const DAY_INDEX_MAP: Record<string, number> = {
  dim: 0,
  dimanche: 0,
  sun: 0,
  mon: 1,
  lun: 1,
  lundi: 1,
  tue: 2,
  mar: 2,
  mardi: 2,
  wed: 3,
  mer: 3,
  mercredi: 3,
  thu: 4,
  jeu: 4,
  jeudi: 4,
  fri: 5,
  ven: 5,
  vendredi: 5,
  sat: 6,
  sam: 6,
  samedi: 6,
};

const SHORT_DAY_FR = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
const SHORT_DAY_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface ScheduleWindow {
  days: number[];
  startMinutes: number;
  endMinutes: number;
  startFormattedFr: string;
  startFormattedEn: string;
}

function expandDayRange(startDay: number, endDay: number): number[] {
  const result: number[] = [];
  let cursor = startDay;
  for (let i = 0; i < 7; i += 1) {
    result.push(cursor);
    if (cursor === endDay) break;
    cursor = (cursor + 1) % 7;
  }
  return result;
}

function parseTimeToMinutes(hourStr: string, minuteStr?: string): number {
  const hour = Number.parseInt(hourStr, 10);
  const minute = minuteStr ? Number.parseInt(minuteStr, 10) : 0;
  return hour * 60 + minute;
}

function formatMinutes(minutes: number, lang: LanguageCode): string {
  const hh = String(Math.floor(minutes / 60)).padStart(2, '0');
  const mm = String(minutes % 60).padStart(2, '0');
  return lang === 'en' ? `${hh}:${mm}` : `${hh}h${mm}`;
}

export function getConakryClockParts(now: Date = new Date()): {
  dayIndex: number;
  minutesOfDay: number;
} {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Africa/Conakry',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const weekday = parts.find((p) => p.type === 'weekday')?.value?.toLowerCase().slice(0, 3) ?? '';
    const hourPart = parts.find((p) => p.type === 'hour')?.value ?? '0';
    const minutePart = parts.find((p) => p.type === 'minute')?.value ?? '0';
    const dayIndex = DAY_INDEX_MAP[weekday] ?? now.getUTCDay();
    const hour = Number.parseInt(hourPart, 10) % 24;
    const minute = Number.parseInt(minutePart, 10);
    return {
      dayIndex,
      minutesOfDay: hour * 60 + minute,
    };
  } catch {
    return {
      dayIndex: now.getUTCDay(),
      minutesOfDay: now.getUTCHours() * 60 + now.getUTCMinutes(),
    };
  }
}

function parseScheduleWindows(hoursText: string): ScheduleWindow[] {
  const windows: ScheduleWindow[] = [];
  const normalized = hoursText
    .replace(/[–—−]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();

  // Match patterns like:
  // "Lun - Sam · 08h00 - 18h00" or "Sam · 08h30 - 13h00" or "Lun - Ven 08:00 - 17:30"
  const pattern =
    /\b(dim(?:anche)?|lun(?:di)?|mar(?:di)?|mer(?:credi)?|jeu(?:di)?|ven(?:dredi)?|sam(?:edi)?|sun|mon|tue|wed|thu|fri|sat)(?:\s*-\s*(dim(?:anche)?|lun(?:di)?|mar(?:di)?|mer(?:credi)?|jeu(?:di)?|ven(?:dredi)?|sam(?:edi)?|sun|mon|tue|wed|thu|fri|sat))?\s*[·:,]?\s*(\d{1,2})\s*[h:]\s*(\d{2})?\s*-\s*(\d{1,2})\s*[h:]\s*(\d{2})?/gi;

  let match: RegExpExecArray | null = pattern.exec(normalized);
  while (match !== null) {
    const startKey = match[1].toLowerCase().slice(0, 3);
    const endKey = match[2] ? match[2].toLowerCase().slice(0, 3) : startKey;
    const startDay = DAY_INDEX_MAP[startKey];
    const endDay = DAY_INDEX_MAP[endKey];

    if (startDay !== undefined && endDay !== undefined) {
      const startMinutes = parseTimeToMinutes(match[3], match[4]);
      const endMinutes = parseTimeToMinutes(match[5], match[6]);
      if (endMinutes > startMinutes) {
        windows.push({
          days: expandDayRange(startDay, endDay),
          startMinutes,
          endMinutes,
          startFormattedFr: formatMinutes(startMinutes, 'fr'),
          startFormattedEn: formatMinutes(startMinutes, 'en'),
        });
      }
    }
    match = pattern.exec(normalized);
  }

  return windows;
}

export function getConakryOpenStatus(
  hoursText: string,
  lang: LanguageCode = 'fr',
  now: Date = new Date()
): ConakryOpenStatus {
  const isEn = lang === 'en';
  const clean = hoursText.trim();
  const hasAlwaysOpen = /24h\/24|24\/7/i.test(clean);
  const hasAstreinte = /astreinte/i.test(clean);

  if (hasAlwaysOpen && !hasAstreinte) {
    return {
      isOpen: true,
      label: isEn ? 'Open 24/7' : 'Ouvert 24h/24',
    };
  }

  const windows = parseScheduleWindows(clean);
  if (windows.length === 0) {
    return {
      isOpen: true,
      label: isEn ? 'Open' : 'Ouvert',
    };
  }

  const { dayIndex, minutesOfDay } = getConakryClockParts(now);

  for (const win of windows) {
    if (win.days.includes(dayIndex) && minutesOfDay >= win.startMinutes && minutesOfDay < win.endMinutes) {
      return {
        isOpen: true,
        label: isEn ? 'Open now' : 'Ouvert maintenant',
      };
    }
  }

  if (hasAlwaysOpen && hasAstreinte) {
    return {
      isOpen: true,
      isOnCall: true,
      label: isEn ? '24/7 On-Call' : 'Astreinte 24/7',
    };
  }

  // Find next opening window (later today or upcoming days)
  for (let offset = 0; offset < 7; offset += 1) {
    const candidateDay = (dayIndex + offset) % 7;
    const dayWindows = windows
      .filter((w) => w.days.includes(candidateDay))
      .sort((a, b) => a.startMinutes - b.startMinutes);

    for (const win of dayWindows) {
      if (offset === 0 && win.startMinutes <= minutesOfDay) {
        continue;
      }
      const timeLabel = isEn ? win.startFormattedEn : win.startFormattedFr;
      if (offset === 0) {
        return {
          isOpen: false,
          label: isEn ? `Closed · Opens ${timeLabel}` : `Fermé · Ouvre à ${timeLabel}`,
        };
      }
      const dayLabel = isEn ? SHORT_DAY_EN[candidateDay] : SHORT_DAY_FR[candidateDay];
      return {
        isOpen: false,
        label: isEn
          ? `Closed · Opens ${dayLabel} ${timeLabel}`
          : `Fermé · Ouvre ${dayLabel} ${timeLabel}`,
      };
    }
  }

  return {
    isOpen: false,
    label: isEn ? 'Closed' : 'Fermé',
  };
}
