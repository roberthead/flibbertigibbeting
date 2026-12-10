# flibbertigibbeting

A React component that renders a Claude-Code-style progress line:

```text
✶ Mustering… (4m 35s · ↓ 15.5k tokens)
```

The spinner glyph animates, a highlight sweeps across the verb, and the elapsed time ticks on its own.

## Usage

```tsx
import { ProgressLine } from 'flibbertigibbeting';

<ProgressLine verb="Mustering" tokens={15_500} />;
```

## Props

| Prop | Default | Description |
| --- | --- | --- |
| `verb` | `'Working'` | Activity word, without the ellipsis. |
| `startedAt` | mount time | `number` (ms epoch) or `Date` the clock counts from. |
| `elapsedMs` | | Controlled elapsed time; overrides `startedAt`. |
| `hideElapsed` | `false` | Hide the elapsed time. |
| `tokens` | | Token count; left out of the line when undefined. |
| `tokenDirection` | `'down'` | `'down'` renders ↓, `'up'` renders ↑. |
| `frames` | `DEFAULT_FRAMES` | Spinner glyphs, played forward then backward. |
| `intervalMs` | `120` | Milliseconds per animation frame. |
| `color` | `'#D77757'` | Colour of the spinner and verb. |
| `shimmerColor` | `'#F5B8A0'` | Colour of the highlight sweeping across the verb. |
| `animate` | follows `prefers-reduced-motion` | Force animation on or off. |
| `className`, `style` | | Applied to the root `<span>`. |

Also exported: `formatDuration(ms)`, `formatTokens(count)`, `VERBS`, and `randomVerb()`.

The component has no stylesheet; the text inherits the surrounding colour and sets a monospace font that `style` can override.

## Development

```sh
npm install
npm run dev        # demo page (index.html + demo/main.tsx)
npm test           # run tests once
npm run typecheck
npm run build      # library bundle + type declarations in dist/
```
