import { useEffect, useState, useSyncExternalStore } from 'react';
import type { CSSProperties } from 'react';
import { formatDuration, formatTokens } from './format';

export const DEFAULT_FRAMES = ['·', '✢', '✳', '✶', '✻', '✽'];

export interface ProgressLineProps {
  /** The activity word, without the ellipsis. */
  verb?: string;
  /** When the work started. Defaults to mount time. Ignored if `elapsedMs` is set. */
  startedAt?: number | Date;
  /** Controlled elapsed time; when set, the component does not compute it. */
  elapsedMs?: number;
  /** Hide the elapsed time. */
  hideElapsed?: boolean;
  /** Token count; omitted from the line when undefined. */
  tokens?: number;
  /** `down` renders ↓ (received), `up` renders ↑ (sent). */
  tokenDirection?: 'down' | 'up';
  /** Spinner glyphs, played forward then backward. */
  frames?: string[];
  /** Milliseconds per animation frame. */
  intervalMs?: number;
  /** Colour of the spinner and verb. */
  color?: string;
  /** Colour of the highlight that sweeps across the verb. */
  shimmerColor?: string;
  /** Force animation on or off. Defaults to honouring prefers-reduced-motion. */
  animate?: boolean;
  className?: string;
  style?: CSSProperties;
}

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(onChange: () => void) {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && !!window.matchMedia?.(REDUCED_MOTION).matches;
}

/** Ping-pong through the frames: 0 1 2 3 2 1 0 1 … */
function frameAt(frames: string[], tick: number): string {
  if (frames.length === 0) return '';
  const cycle = Math.max(1, frames.length * 2 - 2);
  const i = tick % cycle;
  return frames[i < frames.length ? i : cycle - i];
}

const SHIMMER_WIDTH = 3;
const SHIMMER_PAUSE = 12; // ticks between sweeps

export function ProgressLine({
  verb = 'Working',
  startedAt,
  elapsedMs,
  hideElapsed = false,
  tokens,
  tokenDirection = 'down',
  frames = DEFAULT_FRAMES,
  intervalMs = 120,
  color = '#D77757',
  shimmerColor = '#F5B8A0',
  animate,
  className,
  style,
}: ProgressLineProps) {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    prefersReducedMotion,
    () => false,
  );
  const animated = animate ?? !reducedMotion;

  const [mountedAt] = useState(() => Date.now());
  const [now, setNow] = useState(mountedAt);

  // One timer drives the spinner, the shimmer, and the elapsed clock.
  const period = animated ? intervalMs : 1000;
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), period);
    return () => clearInterval(id);
  }, [period]);

  const tick = Math.max(0, Math.floor((now - mountedAt) / intervalMs));
  const glyph = animated ? frameAt(frames, tick) : (frames[Math.floor(frames.length / 2)] ?? '');

  const chars = Array.from(`${verb}…`);
  let before = chars.join('');
  let lit = '';
  let after = '';
  if (animated) {
    const start = (tick % (chars.length + SHIMMER_WIDTH + SHIMMER_PAUSE)) - SHIMMER_WIDTH;
    const from = Math.max(0, start);
    const to = Math.max(0, start + SHIMMER_WIDTH);
    before = chars.slice(0, from).join('');
    lit = chars.slice(from, to).join('');
    after = chars.slice(to).join('');
  }

  const elapsed = elapsedMs ?? now - (startedAt === undefined ? mountedAt : +startedAt);
  const meta: string[] = [];
  if (!hideElapsed) meta.push(formatDuration(elapsed));
  if (tokens !== undefined) {
    meta.push(`${tokenDirection === 'up' ? '↑' : '↓'} ${formatTokens(tokens)} tokens`);
  }

  return (
    <span
      role="status"
      aria-label={`${verb}…`}
      className={className}
      style={{
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
        fontVariantNumeric: 'tabular-nums',
        whiteSpace: 'pre',
        ...style,
      }}
    >
      <span aria-hidden="true">
        <span style={{ color, display: 'inline-block', width: '1ch', textAlign: 'center' }}>
          {glyph}
        </span>{' '}
        <span style={{ color }}>
          {before}
          {lit && <span style={{ color: shimmerColor }}>{lit}</span>}
          {after}
        </span>
        {meta.length > 0 && <span style={{ opacity: 0.6 }}> ({meta.join(' · ')})</span>}
      </span>
    </span>
  );
}
