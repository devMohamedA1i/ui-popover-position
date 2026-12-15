import { describe, expect, it } from 'vitest';
import { computePosition } from '../src/popover';

const VIEWPORT = { x: 0, y: 0, width: 800, height: 600 };

describe('popover positioning', () => {
  it('places below the anchor by default', () => {
    const pos = computePosition(
      { x: 100, y: 100, width: 80, height: 40 },
      { width: 200, height: 100 },
      VIEWPORT,
      { placement: 'bottom' },
    );
    expect(pos.y).toBe(148);
    expect(pos.x).toBe(40);
    expect(pos.flipped).toBe(false);
  });

  it('flips to top when bottom overflows', () => {
    const pos = computePosition(
      { x: 100, y: 560, width: 80, height: 40 },
      { width: 200, height: 100 },
      VIEWPORT,
      { placement: 'bottom' },
    );
    expect(pos.placement).toBe('top');
    expect(pos.flipped).toBe(true);
    expect(pos.y).toBe(452);
  });

  it('shifts within the viewport padding', () => {
    const pos = computePosition(
      { x: 0, y: 100, width: 40, height: 40 },
      { width: 200, height: 100 },
      VIEWPORT,
      { placement: 'bottom', alignment: 'start' },
    );
    expect(pos.x).toBeGreaterThanOrEqual(8);
  });
});
