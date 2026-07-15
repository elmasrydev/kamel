import { PALETTE } from '@/components/manage/category-editor';
import { SEED_CATEGORIES } from '@/store/seed';

/**
 * The editor offers a fixed set of swatches, and a category's colour is stored
 * as a raw hex string rather than an index into that set. So the two can drift
 * apart silently: a preset shipped in a colour the palette does not contain
 * still paints correctly on the board, and only misbehaves once someone opens
 * the editor — no swatch reads as selected, and saving repaints the category
 * to whatever they tap instead. These pin the overlap the editor relies on.
 */
describe('category palette', () => {
  it('offers every colour the seed ships a preset in', () => {
    const missing = SEED_CATEGORIES.map((c) => c.color).filter((c) => !PALETTE.includes(c));

    expect(missing).toEqual([]);
  });

  it('has no duplicate swatches', () => {
    expect(new Set(PALETTE).size).toBe(PALETTE.length);
  });
});
