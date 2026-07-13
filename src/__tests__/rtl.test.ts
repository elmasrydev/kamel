import * as rtl from '@/lib/rtl';

describe('rtl static helpers', () => {
  it('returns logical layout properties that auto-flip natively', () => {
    expect(rtl.marginStart(8)).toEqual({ marginStart: 8 });
    expect(rtl.marginEnd(4)).toEqual({ marginEnd: 4 });
    expect(rtl.paddingStart(12)).toEqual({ paddingStart: 12 });
    expect(rtl.paddingEnd(16)).toEqual({ paddingEnd: 16 });
    expect(rtl.startPosition(0)).toEqual({ start: 0 });
    expect(rtl.endPosition(0)).toEqual({ end: 0 });
    expect(rtl.borderStartWidth(1)).toEqual({ borderStartWidth: 1 });
    expect(rtl.borderEndColor('#000')).toEqual({ borderEndColor: '#000' });
  });

  it('keeps direction-neutral values for row and alignment', () => {
    expect(rtl.rowDirection()).toBe('row');
    expect(rtl.textAlign()).toBe('left');
    expect(rtl.alignStart()).toBe('flex-start');
    expect(rtl.alignEnd()).toBe('flex-end');
  });

  it('mirrors arrows when native RTL is off (default test env)', () => {
    expect(rtl.isRTL()).toBe(false);
    expect(rtl.backArrow()).toBe('←');
    expect(rtl.forwardArrow()).toBe('→');
  });
});
