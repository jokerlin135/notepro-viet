import { getLunarDate, getSolarDate, getYearInfo } from '@dqcai/vn-lunar';

export type SolarDate = {
  day: number;
  month: number;
  year: number;
};

export type LunarSelection = {
  lunarDay: number;
  lunarMonth: number;
  isLeapMonth: boolean;
};

export type LunarDateValue = LunarSelection & {
  lunarYear: number;
};

export type ResolvedLunarSelection = LunarDateValue & {
  maxDay: number;
  didClampDay: boolean;
  didFallbackLeapMonth: boolean;
};

export type LunarConversionResult = {
  resolved: ResolvedLunarSelection;
  solarDate: SolarDate;
};

export type LunarMonthInfo = {
  isLeapMonth: boolean;
  lunarMonth: number;
  lunarYear: number;
  maxDay: number;
  startJd: number;
};

type YearInfoEntry = {
  day: number;
  jd: number;
  leap: boolean;
  month: number;
  year: number;
};

const lunarMonthCache = new Map<number, LunarMonthInfo[]>();

export function toSolarDate(date: Date): SolarDate {
  return {
    day: date.getDate(),
    month: date.getMonth() + 1,
    year: date.getFullYear(),
  };
}

export function formatSolarDate(date: SolarDate): string {
  return [date.day, date.month, date.year].map((value, index) => {
    if (index === 2) {
      return `${value}`;
    }

    return `${value}`.padStart(2, '0');
  }).join('/');
}

export function getCurrentSolarYear(now: Date = new Date()): number {
  return now.getFullYear();
}

export function getCurrentLunarDate(now: Date = new Date()): LunarDateValue {
  return convertSolarToLunar(toSolarDate(now));
}

export function getLunarMonthsForYear(lunarYear: number): LunarMonthInfo[] {
  const cachedMonths = lunarMonthCache.get(lunarYear);
  if (cachedMonths != null) {
    return cachedMonths;
  }

  const rawMonths = getYearInfo(lunarYear) as YearInfoEntry[];
  const nextYearFirstMonth = getSolarDate(1, 1, lunarYear + 1);

  const months = rawMonths.map((entry, index) => {
    const nextStartJd = rawMonths[index + 1]?.jd ?? nextYearFirstMonth.jd;

    return {
      isLeapMonth: entry.leap,
      lunarMonth: entry.month,
      lunarYear: entry.year,
      maxDay: nextStartJd - entry.jd,
      startJd: entry.jd,
    };
  });

  lunarMonthCache.set(lunarYear, months);

  return months;
}

export function hasLeapMonthForYear(lunarMonth: number, lunarYear: number): boolean {
  return getLunarMonthsForYear(lunarYear).some(
    (entry) => entry.lunarMonth === lunarMonth && entry.isLeapMonth
  );
}

export function getLunarMonthInfo(
  lunarMonth: number,
  lunarYear: number,
  isLeapMonth: boolean
): LunarMonthInfo | undefined {
  return getLunarMonthsForYear(lunarYear).find(
    (entry) => entry.lunarMonth === lunarMonth && entry.isLeapMonth === isLeapMonth
  );
}

export function getMaxLunarDay(
  lunarMonth: number,
  lunarYear: number,
  isLeapMonth: boolean
): number {
  const monthInfo =
    getLunarMonthInfo(lunarMonth, lunarYear, isLeapMonth) ??
    getLunarMonthInfo(lunarMonth, lunarYear, false);

  if (monthInfo == null) {
    throw new Error(`Unsupported lunar month ${lunarMonth}/${lunarYear}`);
  }

  return monthInfo.maxDay;
}

export function resolveLunarSelectionForYear(
  selection: LunarSelection,
  lunarYear: number
): ResolvedLunarSelection {
  const supportsLeapMonth = hasLeapMonthForYear(selection.lunarMonth, lunarYear);
  const resolvedLeapMonth = selection.isLeapMonth && supportsLeapMonth;
  const maxDay = getMaxLunarDay(selection.lunarMonth, lunarYear, resolvedLeapMonth);
  const lunarDay = Math.max(1, Math.min(selection.lunarDay, maxDay));

  return {
    didClampDay: lunarDay !== selection.lunarDay,
    didFallbackLeapMonth: selection.isLeapMonth && !resolvedLeapMonth,
    isLeapMonth: resolvedLeapMonth,
    lunarDay,
    lunarMonth: selection.lunarMonth,
    lunarYear,
    maxDay,
  };
}

export function convertLunarToSolar(
  selection: LunarSelection,
  lunarYear: number
): LunarConversionResult {
  const resolved = resolveLunarSelectionForYear(selection, lunarYear);
  const solar = getSolarDate(
    resolved.lunarDay,
    resolved.lunarMonth,
    resolved.lunarYear,
    resolved.isLeapMonth
  );

  return {
    resolved,
    solarDate: {
      day: solar.day,
      month: solar.month,
      year: solar.year,
    },
  };
}

export function convertSolarToLunar(solarDate: SolarDate): LunarDateValue {
  const lunarDate = getLunarDate(solarDate.day, solarDate.month, solarDate.year);

  return {
    isLeapMonth: lunarDate.leap,
    lunarDay: lunarDate.day,
    lunarMonth: lunarDate.month,
    lunarYear: lunarDate.year,
  };
}
