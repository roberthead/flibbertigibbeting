import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ProgressLine } from './ProgressLine';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const line = () => screen.getByRole('status').textContent;

describe('ProgressLine', () => {
  it('renders the full line', () => {
    render(<ProgressLine verb="Mustering" elapsedMs={275_000} tokens={15_500} animate={false} />);
    expect(line()).toBe('✶ Mustering… (4m 35s · ↓ 15.5k tokens)');
  });

  it('omits tokens when not provided, and the parens when there is no meta', () => {
    const { rerender } = render(<ProgressLine verb="Mulling" elapsedMs={5_000} animate={false} />);
    expect(line()).toBe('✶ Mulling… (5s)');
    rerender(<ProgressLine verb="Mulling" hideElapsed animate={false} />);
    expect(line()).toBe('✶ Mulling…');
  });

  it('shows an up arrow for sent tokens', () => {
    render(<ProgressLine elapsedMs={0} tokens={300} tokenDirection="up" animate={false} />);
    expect(line()).toBe('✶ Working… (0s · ↑ 300 tokens)');
  });

  it('counts elapsed time from startedAt', () => {
    render(<ProgressLine verb="Noodling" startedAt={Date.now() - 60_000} animate={false} />);
    expect(line()).toContain('(1m 0s)');
    act(() => {
      vi.advanceTimersByTime(5_000);
    });
    expect(line()).toContain('(1m 5s)');
  });

  it('animates the spinner without changing the verb text', () => {
    render(<ProgressLine verb="Noodling" frames={['a', 'b', 'c']} intervalMs={100} animate />);
    const seen: (string | null)[] = [line()];
    for (let i = 0; i < 4; i++) {
      act(() => {
        vi.advanceTimersByTime(100);
      });
      seen.push(line());
    }
    expect(seen.map((s) => s?.[0])).toEqual(['a', 'b', 'c', 'b', 'a']);
    expect(seen.every((s) => s?.includes('Noodling…'))).toBe(true);
  });
});
