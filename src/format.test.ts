import { describe, expect, it } from 'vitest';
import { formatDuration, formatTokens } from './format';

describe('formatDuration', () => {
  it.each([
    [0, '0s'],
    [999, '0s'],
    [35_000, '35s'],
    [60_000, '1m 0s'],
    [275_000, '4m 35s'],
    [3_875_000, '1h 4m 35s'],
    [-5, '0s'],
  ])('%d -> %s', (ms, expected) => {
    expect(formatDuration(ms)).toBe(expected);
  });
});

describe('formatTokens', () => {
  it.each([
    [0, '0'],
    [842, '842'],
    [1_000, '1k'],
    [15_500, '15.5k'],
    [15_549, '15.5k'],
    [999_949, '999.9k'],
    [999_950, '1m'],
    [1_250_000, '1.3m'],
  ])('%d -> %s', (count, expected) => {
    expect(formatTokens(count)).toBe(expected);
  });
});
