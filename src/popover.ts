export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type Placement = 'top' | 'bottom' | 'left' | 'right';
export type Alignment = 'start' | 'center' | 'end';

export interface PopoverOptions {
  placement?: Placement;
  alignment?: Alignment;
  offset?: number;
  padding?: number;
  arrowSize?: number;
}

export interface PopoverPosition {
  x: number;
  y: number;
  placement: Placement;
  flipped: boolean;
  arrowOffset: number;
}

const OPPOSITE: Record<Placement, Placement> = {
  top: 'bottom',
  bottom: 'top',
  left: 'right',
  right: 'left',
};

function mainAxisCoord(anchor: Rect, size: Rect, placement: Placement, offset: number): number {
  if (placement === 'top') return anchor.y - size.height - offset;
  if (placement === 'bottom') return anchor.y + anchor.height + offset;
  if (placement === 'left') return anchor.x - size.width - offset;
  return anchor.x + anchor.width + offset;
}

function crossCoord(anchorStart: number, anchorSize: number, size: number, alignment: Alignment): number {
  if (alignment === 'start') return anchorStart;
  if (alignment === 'end') return anchorStart + anchorSize - size;
  return anchorStart + anchorSize / 2 - size / 2;
}

export function computePosition(
  anchor: Rect,
  floating: { width: number; height: number },
  viewport: Rect,
  opts: PopoverOptions = {},
): PopoverPosition {
  const placement = opts.placement ?? 'bottom';
  const alignment = opts.alignment ?? 'center';
  const offset = opts.offset ?? 8;
  const padding = opts.padding ?? 8;
  const arrowSize = opts.arrowSize ?? 6;
  const size: Rect = { x: 0, y: 0, width: floating.width, height: floating.height };

  const fits = (candidate: number, axis: 'x' | 'y'): boolean => {
    if (axis === 'y') {
      return candidate >= viewport.y + padding &&
        candidate + floating.height <= viewport.y + viewport.height - padding;
    }
    return candidate >= viewport.x + padding &&
      candidate + floating.width <= viewport.x + viewport.width - padding;
  };

  let chosen = placement;
  let main = mainAxisCoord(anchor, size, chosen, offset);
  const axis: 'x' | 'y' = placement === 'top' || placement === 'bottom' ? 'y' : 'x';
  let flipped = false;
  if (!fits(main, axis)) {
    const alt = OPPOSITE[placement];
    const altMain = mainAxisCoord(anchor, size, alt, offset);
    if (fits(altMain, axis)) {
      chosen = alt;
      main = altMain;
      flipped = true;
    }
  }

  let x: number;
  let y: number;
  if (axis === 'y') {
    y = main;
    x = crossCoord(anchor.x, anchor.width, floating.width, alignment);
  } else {
    x = main;
    y = crossCoord(anchor.y, anchor.height, floating.height, alignment);
  }
  const minX = viewport.x + padding;
  const maxX = viewport.x + viewport.width - padding - floating.width;
  const minY = viewport.y + padding;
  const maxY = viewport.y + viewport.height - padding - floating.height;
  x = Math.max(minX, Math.min(Math.max(minX, maxX), x));
  y = Math.max(minY, Math.min(Math.max(minY, maxY), y));

  let arrowOffset: number;
  if (axis === 'y') {
    const anchorCenter = anchor.x + anchor.width / 2;
    arrowOffset = Math.max(
      arrowSize,
      Math.min(floating.width - arrowSize, anchorCenter - x),
    );
  } else {
    const anchorCenter = anchor.y + anchor.height / 2;
    arrowOffset = Math.max(
      arrowSize,
      Math.min(floating.height - arrowSize, anchorCenter - y),
    );
  }
  return { x: Math.round(x), y: Math.round(y), placement: chosen, flipped, arrowOffset: Math.round(arrowOffset) };
}
