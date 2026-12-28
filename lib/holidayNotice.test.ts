import { describe, expect, it } from 'vitest';
import { getHolidayNotice } from './holidayNotice';

describe('getHolidayNotice', () => {
  it('shows the notice starting December 23 in Paris', () => {
    expect(getHolidayNotice(new Date('2026-12-23T12:00:00+01:00'))).toContain(
      "L'association est actuellement en vacances",
    );
  });

  it('shows the notice through January 4 in Paris', () => {
    expect(getHolidayNotice(new Date('2027-01-04T12:00:00+01:00'))).toContain(
      "retour le 4 janvier",
    );
  });

  it('does not show the notice before December 23 or after January 4', () => {
    expect(getHolidayNotice(new Date('2026-12-22T12:00:00+01:00'))).toBe('');
    expect(getHolidayNotice(new Date('2027-01-05T12:00:00+01:00'))).toBe('');
  });
});