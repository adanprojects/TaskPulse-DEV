import { describe, expect, it } from 'vitest';
import { getNextOccurrenceDate } from '../../backend/api/services/recurrence.service';

describe('weekly recurrence', () => {
  it('preserves the event time for a later selected weekday', () => {
    const monday = new Date(2026, 5, 1, 14, 35);
    const result = getNextOccurrenceDate(monday, { pattern: 'weekly', days: ['Wednesday'] });
    expect(result).toEqual(new Date(2026, 5, 3, 14, 35));
  });

  it('preserves the event time when wrapping into the next week', () => {
    const friday = new Date(2026, 5, 5, 9, 15);
    const result = getNextOccurrenceDate(friday, { pattern: 'weekly', days: ['Monday'] });
    expect(result).toEqual(new Date(2026, 5, 8, 9, 15));
  });

  it('returns null instead of an invalid date when no weekday is recognised', () => {
    const result = getNextOccurrenceDate(new Date(2026, 5, 1, 14, 35), {
      pattern: 'weekly', days: ['not-a-day'],
    });
    expect(result).toBeNull();
  });
});
