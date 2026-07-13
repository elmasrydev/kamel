import {
  ARABIC_LINE_HEIGHT_RATIO,
  fontFamily,
  getTextStyle,
  resolveFontFamily,
  resolveFontWeight,
} from '@/constants/fonts';

describe('fontFamily (weight-bucket API)', () => {
  it('maps English weights to Lexend faces', () => {
    expect(fontFamily('en', 'regular')).toBe('Lexend-Regular');
    expect(fontFamily('en', 'semibold')).toBe('Lexend-SemiBold');
    expect(fontFamily('en', 'bold')).toBe('Lexend-Bold');
  });

  it('maps Arabic weights to IBM Plex Sans Arabic faces', () => {
    expect(fontFamily('ar', 'regular')).toBe('IBMPlexSansArabic-Regular');
    expect(fontFamily('ar', 'semibold')).toBe('IBMPlexSansArabic-SemiBold');
    expect(fontFamily('ar', 'bold')).toBe('IBMPlexSansArabic-Bold');
  });
});

describe('resolveFontFamily', () => {
  it('always suffixes Arabic families (static fonts only)', () => {
    expect(resolveFontFamily('700', true)).toBe('IBMPlexSansArabic-Bold');
    expect(resolveFontFamily('500', true)).toBe('IBMPlexSansArabic-Medium');
    expect(resolveFontFamily('normal', true)).toBe('IBMPlexSansArabic-Regular');
  });

  it('clamps unavailable heavy weights to Bold', () => {
    expect(resolveFontFamily('800', true)).toBe('IBMPlexSansArabic-Bold');
    expect(resolveFontFamily('900', true)).toBe('IBMPlexSansArabic-Bold');
    expect(resolveFontFamily('black', true)).toBe('IBMPlexSansArabic-Bold');
  });
});

describe('resolveFontWeight', () => {
  it('pairs Arabic families with their matching numeric weight on iOS', () => {
    // jest-expo defaults Platform.OS to 'ios'
    expect(resolveFontWeight('600', true)).toBe('600');
    expect(resolveFontWeight('800', true)).toBe('700'); // clamped with the family
    expect(resolveFontWeight('normal', true)).toBe('normal');
  });
});

describe('getTextStyle', () => {
  it('computes the Arabic line height from the ratio', () => {
    const style = getTextStyle('body', true);
    expect(style.lineHeight).toBe(Math.round(style.fontSize * ARABIC_LINE_HEIGHT_RATIO));
    expect(style.fontFamily).toBe('IBMPlexSansArabic-Regular');
  });

  it('uses a 1.5 line-height ratio for Latin styles', () => {
    const style = getTextStyle('h1', false);
    expect(style.lineHeight).toBe(Math.round(style.fontSize * 1.5));
  });
});
