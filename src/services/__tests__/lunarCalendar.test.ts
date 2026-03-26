import {
  convertLunarToSolar,
  convertSolarToLunar,
  getLunarMonthsForYear,
  resolveLunarSelectionForYear,
} from '../lunar/lunarCalendar';
import {
  LEAP_MONTH_FALLBACK_CASES,
  LUNAR_CLAMP_CASES,
  LUNAR_FIXTURES,
} from '../lunar/lunarFixtures';

describe('lunarCalendar service', () => {
  it('covers 20+ known Vietnamese lunar fixtures with round-trip conversions', () => {
    expect(LUNAR_FIXTURES.length).toBeGreaterThan(20);

    for (const fixture of LUNAR_FIXTURES) {
      const result = convertLunarToSolar(fixture.lunar, fixture.lunar.lunarYear);

      expect(result.solarDate).toEqual(fixture.expectedSolar);
      expect(result.resolved.didClampDay).toBe(false);

      const roundTrip = convertSolarToLunar(fixture.expectedSolar);

      expect(roundTrip).toMatchObject(fixture.lunar);
    }
  });

  it('clamps invalid lunar days to the last valid day of the month', () => {
    for (const fixture of LUNAR_CLAMP_CASES) {
      const resolved = resolveLunarSelectionForYear(fixture.input, fixture.input.lunarYear);
      const result = convertLunarToSolar(fixture.input, fixture.input.lunarYear);

      expect(resolved.lunarDay).toBe(fixture.expectedClampedDay);
      expect(resolved.didClampDay).toBe(true);
      expect(result.resolved.lunarDay).toBe(fixture.expectedClampedDay);
      expect(result.solarDate).toEqual(fixture.expectedSolar);
    }
  });

  it('falls back to the regular month when the selected year lacks a leap month', () => {
    for (const fixture of LEAP_MONTH_FALLBACK_CASES) {
      const result = convertLunarToSolar(fixture.input, fixture.input.lunarYear);

      expect(result.resolved.didFallbackLeapMonth).toBe(true);
      expect(result.resolved.isLeapMonth).toBe(false);
      expect(result.resolved.lunarMonth).toBe(fixture.fallbackMonth);
      expect(result.solarDate).toEqual(fixture.expectedSolar);
    }
  });

  it('derives 29-day and 30-day months from year metadata', () => {
    const months2023 = getLunarMonthsForYear(2023);
    const monthLengths = months2023.map((entry) => entry.maxDay);

    expect(monthLengths).toContain(29);
    expect(monthLengths).toContain(30);
    expect(months2023.some((entry) => entry.lunarMonth === 2 && entry.isLeapMonth)).toBe(true);
  });
});
