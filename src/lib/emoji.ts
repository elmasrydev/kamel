// One match = one emoji grapheme, so adjacent emoji stay separate rather than
// merging into a single oversized icon. The three alternatives are the shapes
// Extended_Pictographic alone does not cover:
//   1. flags — two regional indicators (🇪🇬), which are not Extended_Pictographic
//   2. keycaps — an ASCII digit/#/* plus U+20E3 (1️⃣), whose lead char is not either
//   3. everything else — a pictograph with an optional skin-tone modifier or
//      variation selector, plus any ZWJ-joined continuations (👩‍👩‍👧)
// Regional indicators are spelled as an explicit range: \p{RI} is not reliably
// supported across the JS engines this ships on.
const EMOJI_RE =
  /(?:[\u{1F1E6}-\u{1F1FF}]{2}|[0-9#*]️?⃣|\p{Extended_Pictographic}(?:\p{Emoji_Modifier}|️)?(?:‍\p{Extended_Pictographic}(?:\p{Emoji_Modifier}|️)?)*)/gu;

/**
 * Keep only emoji from typed input (last complete emoji sequence wins).
 * Letters/digits/punctuation produce no match, so callers ignore them.
 */
export function extractEmoji(text: string): string {
  const matches = text.match(EMOJI_RE);
  return matches ? matches[matches.length - 1] : '';
}
