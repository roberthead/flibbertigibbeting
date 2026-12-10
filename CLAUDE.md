# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A small React component library exporting `ProgressLine`, which renders a Claude-Code-style progress line such as `✶ Mustering… (4m 35s · ↓ 15.5k tokens)`. It targets the DOM (not Ink), ships ESM only, and has `react` as its sole peer dependency.

## Commands

```sh
npm run dev                              # demo page at index.html, source in demo/main.tsx
npm test                                 # all tests, once
npx vitest run src/format.test.ts        # one file
npx vitest run -t "renders the full line" # one test by name
npm run typecheck
npm run build                            # vite lib build, then tsc emits .d.ts into dist/
```

There is no linter configured.

## Architecture

- `vite.config.ts` does triple duty: dev server for the demo, library-mode build (entry `src/index.ts`, `react` externalised), and Vitest config (jsdom). Type declarations come from a separate `tsc -p tsconfig.build.json` pass, which excludes tests.
- `src/ProgressLine.tsx` runs a single `setInterval` that stores `Date.now()` in state. The spinner frame, the shimmer position, and the elapsed time are all derived from that one value during render; do not add separate timers per effect.
- With animation off (the `animate` prop, or `prefers-reduced-motion` when `animate` is unset) the timer slows to 1s, the glyph is the middle frame, and there is no shimmer. Tests pass `animate={false}` to get deterministic text.
- The component has no CSS file. All styling is inline so consumers need no stylesheet import; keep it that way.
- The visible text is wrapped in `aria-hidden` and the root `role="status"` carries an `aria-label` of just the verb, so screen readers are not re-announced every tick.
- The shimmer splits the verb into before/lit/after spans, so the root's `textContent` is always the plain line. Tests assert on `textContent` of the `status` role.
- `src/format.ts` holds the pure `formatDuration` and `formatTokens` helpers; format changes belong there, with cases added to the table tests.

## Conventions

- Every text file ends with a newline.
- Markdown headers have a blank line before and after.
