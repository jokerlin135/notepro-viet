import type { LunarSelection, SolarDate } from './lunarCalendar';

export type LunarFixture = {
  expectedSolar: SolarDate;
  id: string;
  label: string;
  lunar: LunarSelection & {
    lunarYear: number;
  };
  tags: Array<'boundary' | 'festival' | 'leap' | 'tet'>;
};

export type LunarClampCase = {
  expectedClampedDay: number;
  expectedSolar: SolarDate;
  id: string;
  input: LunarSelection & {
    lunarYear: number;
  };
};

export type LeapMonthFallbackCase = {
  expectedSolar: SolarDate;
  fallbackMonth: number;
  id: string;
  input: LunarSelection & {
    lunarYear: number;
  };
};

export const LUNAR_FIXTURES: LunarFixture[] = [
  {
    expectedSolar: { day: 25, month: 1, year: 2020 },
    id: 'tet-2020',
    label: 'Tết 2020',
    lunar: { isLeapMonth: false, lunarDay: 1, lunarMonth: 1, lunarYear: 2020 },
    tags: ['festival', 'tet'],
  },
  {
    expectedSolar: { day: 12, month: 2, year: 2021 },
    id: 'tet-2021',
    label: 'Tết 2021',
    lunar: { isLeapMonth: false, lunarDay: 1, lunarMonth: 1, lunarYear: 2021 },
    tags: ['festival', 'tet'],
  },
  {
    expectedSolar: { day: 1, month: 2, year: 2022 },
    id: 'tet-2022',
    label: 'Tết 2022',
    lunar: { isLeapMonth: false, lunarDay: 1, lunarMonth: 1, lunarYear: 2022 },
    tags: ['festival', 'tet'],
  },
  {
    expectedSolar: { day: 22, month: 1, year: 2023 },
    id: 'tet-2023',
    label: 'Tết 2023',
    lunar: { isLeapMonth: false, lunarDay: 1, lunarMonth: 1, lunarYear: 2023 },
    tags: ['festival', 'tet'],
  },
  {
    expectedSolar: { day: 10, month: 2, year: 2024 },
    id: 'tet-2024',
    label: 'Tết 2024',
    lunar: { isLeapMonth: false, lunarDay: 1, lunarMonth: 1, lunarYear: 2024 },
    tags: ['festival', 'tet'],
  },
  {
    expectedSolar: { day: 29, month: 1, year: 2025 },
    id: 'tet-2025',
    label: 'Tết 2025',
    lunar: { isLeapMonth: false, lunarDay: 1, lunarMonth: 1, lunarYear: 2025 },
    tags: ['festival', 'tet'],
  },
  {
    expectedSolar: { day: 17, month: 2, year: 2026 },
    id: 'tet-2026',
    label: 'Tết 2026',
    lunar: { isLeapMonth: false, lunarDay: 1, lunarMonth: 1, lunarYear: 2026 },
    tags: ['festival', 'tet'],
  },
  {
    expectedSolar: { day: 6, month: 2, year: 2027 },
    id: 'tet-2027',
    label: 'Tết 2027',
    lunar: { isLeapMonth: false, lunarDay: 1, lunarMonth: 1, lunarYear: 2027 },
    tags: ['festival', 'tet'],
  },
  {
    expectedSolar: { day: 26, month: 1, year: 2028 },
    id: 'tet-2028',
    label: 'Tết 2028',
    lunar: { isLeapMonth: false, lunarDay: 1, lunarMonth: 1, lunarYear: 2028 },
    tags: ['festival', 'tet'],
  },
  {
    expectedSolar: { day: 1, month: 10, year: 2020 },
    id: 'mid-autumn-2020',
    label: 'Tết Trung Thu 2020',
    lunar: { isLeapMonth: false, lunarDay: 15, lunarMonth: 8, lunarYear: 2020 },
    tags: ['festival'],
  },
  {
    expectedSolar: { day: 21, month: 9, year: 2021 },
    id: 'mid-autumn-2021',
    label: 'Tết Trung Thu 2021',
    lunar: { isLeapMonth: false, lunarDay: 15, lunarMonth: 8, lunarYear: 2021 },
    tags: ['festival'],
  },
  {
    expectedSolar: { day: 10, month: 9, year: 2022 },
    id: 'mid-autumn-2022',
    label: 'Tết Trung Thu 2022',
    lunar: { isLeapMonth: false, lunarDay: 15, lunarMonth: 8, lunarYear: 2022 },
    tags: ['festival'],
  },
  {
    expectedSolar: { day: 29, month: 9, year: 2023 },
    id: 'mid-autumn-2023',
    label: 'Tết Trung Thu 2023',
    lunar: { isLeapMonth: false, lunarDay: 15, lunarMonth: 8, lunarYear: 2023 },
    tags: ['festival'],
  },
  {
    expectedSolar: { day: 17, month: 9, year: 2024 },
    id: 'mid-autumn-2024',
    label: 'Tết Trung Thu 2024',
    lunar: { isLeapMonth: false, lunarDay: 15, lunarMonth: 8, lunarYear: 2024 },
    tags: ['festival'],
  },
  {
    expectedSolar: { day: 6, month: 10, year: 2025 },
    id: 'mid-autumn-2025',
    label: 'Tết Trung Thu 2025',
    lunar: { isLeapMonth: false, lunarDay: 15, lunarMonth: 8, lunarYear: 2025 },
    tags: ['festival'],
  },
  {
    expectedSolar: { day: 25, month: 9, year: 2026 },
    id: 'mid-autumn-2026',
    label: 'Tết Trung Thu 2026',
    lunar: { isLeapMonth: false, lunarDay: 15, lunarMonth: 8, lunarYear: 2026 },
    tags: ['festival'],
  },
  {
    expectedSolar: { day: 2, month: 9, year: 2020 },
    id: 'vu-lan-2020',
    label: 'Vu Lan 2020',
    lunar: { isLeapMonth: false, lunarDay: 15, lunarMonth: 7, lunarYear: 2020 },
    tags: ['festival'],
  },
  {
    expectedSolar: { day: 22, month: 8, year: 2021 },
    id: 'vu-lan-2021',
    label: 'Vu Lan 2021',
    lunar: { isLeapMonth: false, lunarDay: 15, lunarMonth: 7, lunarYear: 2021 },
    tags: ['festival'],
  },
  {
    expectedSolar: { day: 12, month: 8, year: 2022 },
    id: 'vu-lan-2022',
    label: 'Vu Lan 2022',
    lunar: { isLeapMonth: false, lunarDay: 15, lunarMonth: 7, lunarYear: 2022 },
    tags: ['festival'],
  },
  {
    expectedSolar: { day: 30, month: 8, year: 2023 },
    id: 'vu-lan-2023',
    label: 'Vu Lan 2023',
    lunar: { isLeapMonth: false, lunarDay: 15, lunarMonth: 7, lunarYear: 2023 },
    tags: ['festival'],
  },
  {
    expectedSolar: { day: 18, month: 8, year: 2024 },
    id: 'vu-lan-2024',
    label: 'Vu Lan 2024',
    lunar: { isLeapMonth: false, lunarDay: 15, lunarMonth: 7, lunarYear: 2024 },
    tags: ['festival'],
  },
  {
    expectedSolar: { day: 6, month: 9, year: 2025 },
    id: 'vu-lan-2025',
    label: 'Vu Lan 2025',
    lunar: { isLeapMonth: false, lunarDay: 15, lunarMonth: 7, lunarYear: 2025 },
    tags: ['festival'],
  },
  {
    expectedSolar: { day: 27, month: 8, year: 2026 },
    id: 'vu-lan-2026',
    label: 'Vu Lan 2026',
    lunar: { isLeapMonth: false, lunarDay: 15, lunarMonth: 7, lunarYear: 2026 },
    tags: ['festival'],
  },
  {
    expectedSolar: { day: 25, month: 1, year: 2022 },
    id: 'tao-quan-2021',
    label: 'Ông Táo năm âm 2021',
    lunar: { isLeapMonth: false, lunarDay: 23, lunarMonth: 12, lunarYear: 2021 },
    tags: ['boundary', 'festival'],
  },
  {
    expectedSolar: { day: 14, month: 1, year: 2023 },
    id: 'tao-quan-2022',
    label: 'Ông Táo năm âm 2022',
    lunar: { isLeapMonth: false, lunarDay: 23, lunarMonth: 12, lunarYear: 2022 },
    tags: ['boundary', 'festival'],
  },
  {
    expectedSolar: { day: 2, month: 2, year: 2024 },
    id: 'tao-quan-2023',
    label: 'Ông Táo năm âm 2023',
    lunar: { isLeapMonth: false, lunarDay: 23, lunarMonth: 12, lunarYear: 2023 },
    tags: ['boundary', 'festival'],
  },
  {
    expectedSolar: { day: 22, month: 1, year: 2025 },
    id: 'tao-quan-2024',
    label: 'Ông Táo năm âm 2024',
    lunar: { isLeapMonth: false, lunarDay: 23, lunarMonth: 12, lunarYear: 2024 },
    tags: ['boundary', 'festival'],
  },
  {
    expectedSolar: { day: 10, month: 2, year: 2026 },
    id: 'tao-quan-2025',
    label: 'Ông Táo năm âm 2025',
    lunar: { isLeapMonth: false, lunarDay: 23, lunarMonth: 12, lunarYear: 2025 },
    tags: ['boundary', 'festival'],
  },
  {
    expectedSolar: { day: 22, month: 3, year: 2023 },
    id: 'leap-month-start-2023',
    label: 'Tháng 2 nhuận âm lịch 2023 bắt đầu',
    lunar: { isLeapMonth: true, lunarDay: 1, lunarMonth: 2, lunarYear: 2023 },
    tags: ['leap'],
  },
  {
    expectedSolar: { day: 25, month: 7, year: 2025 },
    id: 'leap-month-start-2025',
    label: 'Tháng 6 nhuận âm lịch 2025 bắt đầu',
    lunar: { isLeapMonth: true, lunarDay: 1, lunarMonth: 6, lunarYear: 2025 },
    tags: ['leap'],
  },
];

export const LUNAR_CLAMP_CASES: LunarClampCase[] = [
  {
    expectedClampedDay: 29,
    expectedSolar: { day: 16, month: 4, year: 2026 },
    id: 'clamp-2026-month-2',
    input: { isLeapMonth: false, lunarDay: 30, lunarMonth: 2, lunarYear: 2026 },
  },
  {
    expectedClampedDay: 29,
    expectedSolar: { day: 19, month: 4, year: 2023 },
    id: 'clamp-2023-leap-month-2',
    input: { isLeapMonth: true, lunarDay: 30, lunarMonth: 2, lunarYear: 2023 },
  },
];

export const LEAP_MONTH_FALLBACK_CASES: LeapMonthFallbackCase[] = [
  {
    expectedSolar: { day: 10, month: 3, year: 2024 },
    fallbackMonth: 2,
    id: 'fallback-2024-month-2',
    input: { isLeapMonth: true, lunarDay: 1, lunarMonth: 2, lunarYear: 2024 },
  },
  {
    expectedSolar: { day: 14, month: 7, year: 2026 },
    fallbackMonth: 6,
    id: 'fallback-2026-month-6',
    input: { isLeapMonth: true, lunarDay: 1, lunarMonth: 6, lunarYear: 2026 },
  },
];
