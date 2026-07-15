import { BUTTON_SIZES, ButtonSizeSpec, Colors, CONTRASTS } from '@/constants/theme';

/** WCAG relative luminance / contrast ratio. */
function luminance(hex: string): number {
  const parts = hex.replace('#', '').match(/../g);
  if (!parts) throw new Error(`not a hex colour: ${hex}`);
  const [r, g, b] = parts
    .map((h) => parseInt(h, 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe('contrast palettes', () => {
  it('defines every contrast mode with the same token set', () => {
    const reference = Object.keys(Colors.standard).sort();
    for (const mode of CONTRASTS) {
      expect(Object.keys(Colors[mode]).sort()).toEqual(reference);
    }
  });

  it.each(CONTRASTS)('%s keeps body text readable on its background', (mode) => {
    // WCAG AA for body text.
    expect(ratio(Colors[mode].text, Colors[mode].background)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(CONTRASTS)('%s keeps secondary text readable on its surface', (mode) => {
    expect(ratio(Colors[mode].textSecondary, Colors[mode].surface)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(CONTRASTS)('%s keeps label-on-primary readable', (mode) => {
    expect(ratio(Colors[mode].textOnPrimary, Colors[mode].primary)).toBeGreaterThanOrEqual(4.5);
  });

  it('holds every high-contrast token to AAA, which is the point of the mode', () => {
    const { text, textSecondary, primary, textOnPrimary, danger, success, background, surface } =
      Colors.high;
    expect(ratio(text, background)).toBeGreaterThanOrEqual(7);
    expect(ratio(textSecondary, background)).toBeGreaterThanOrEqual(7);
    expect(ratio(primary, surface)).toBeGreaterThanOrEqual(7);
    expect(ratio(textOnPrimary, primary)).toBeGreaterThanOrEqual(7);
    expect(ratio(danger, surface)).toBeGreaterThanOrEqual(7);
    expect(ratio(success, surface)).toBeGreaterThanOrEqual(7);
  });
});

describe('button sizes', () => {
  it('grows the tile and shrinks the column count in step', () => {
    const specs = BUTTON_SIZES.map((s) => ButtonSizeSpec[s]);
    for (let i = 1; i < specs.length; i += 1) {
      expect(specs[i].height).toBeGreaterThan(specs[i - 1].height);
      expect(specs[i].icon).toBeGreaterThan(specs[i - 1].icon);
      expect(specs[i].columns).toBeLessThanOrEqual(specs[i - 1].columns);
    }
  });

  it('always lays out at least one column', () => {
    for (const size of BUTTON_SIZES) {
      expect(ButtonSizeSpec[size].columns).toBeGreaterThanOrEqual(1);
    }
  });
});
