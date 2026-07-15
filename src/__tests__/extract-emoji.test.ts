import { extractEmoji } from '@/lib/emoji';

describe('extractEmoji', () => {
  it('accepts emoji whose lead character is not Extended_Pictographic', () => {
    // Regional-indicator pairs (flags) and keycaps need their own alternatives;
    // a bare \p{Extended_Pictographic} pattern silently rejects both.
    expect(extractEmoji('🇪🇬')).toBe('🇪🇬');
    expect(extractEmoji('1️⃣')).toBe('1️⃣');
    expect(extractEmoji('#️⃣')).toBe('#️⃣');
  });

  it('keeps multi-codepoint sequences whole', () => {
    expect(extractEmoji('👋🏽')).toBe('👋🏽');
    expect(extractEmoji('👩‍👩‍👧')).toBe('👩‍👩‍👧');
  });

  it('takes the last emoji rather than merging adjacent ones', () => {
    expect(extractEmoji('🍎🍌🍇')).toBe('🍇');
  });

  it('ignores non-emoji input in either script', () => {
    expect(extractEmoji('hello')).toBe('');
    expect(extractEmoji('123')).toBe('');
    expect(extractEmoji('مرحبا')).toBe('');
    expect(extractEmoji('')).toBe('');
  });

  it('picks the emoji out of mixed text', () => {
    expect(extractEmoji('ab😀cd')).toBe('😀');
  });

  it('is not stateful across calls despite the global flag', () => {
    expect(extractEmoji('😀')).toBe('😀');
    expect(extractEmoji('😀')).toBe('😀');
  });
});
