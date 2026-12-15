# ui-popover-position

Viewport-aware floating popover/tooltip placement solver with flip, shift, alignment, and arrow offset. Written in TypeScript for design systems, layouts, charts, and UI interaction, it is framework-agnostic and can be exercised entirely offline in tests.

## Problem

Popovers overflow edges, flip awkwardly, and detach arrows. This solver computes placement with main-axis flip detection, cross-axis shift clamping, and a clamped arrow position.

## Quickstart

1. Install:

```bash
npm install
```

2. Use it:

```ts
import { computePosition } from 'ui-popover-position';

const pos = computePosition(anchorRect, { width: 240, height: 120 }, viewport, { placement: 'bottom' });
```

3. Run checks:

```bash
npm run lint && npm test && npm run build
```

## Architecture

Placement tries the requested side, flips to the opposite when the main axis overflows, then shifts on the cross axis inside viewport padding. Alignment (start/center/end) positions along the anchor, and the arrow offset clamps to the floating box edges.

## Usage

```ts
import { computePosition } from 'ui-popover-position';

console.log(computePosition(anchor, size, viewport, { placement: 'top', alignment: 'start' }));
```

## License

Apache-2.0. See [LICENSE](LICENSE).
