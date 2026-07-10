import type { Lang } from '@/store/types';

/**
 * Static require() map of bundled preset audio, keyed by action id.
 * Generated to match scripts/generate-preset-audio.sh + src/store/seed.ts.
 * Metro requires literal require() calls, so this map is explicit.
 */
export const PRESET_AUDIO: Record<string, Record<Lang, number>> = {
  "feel-happy": { en: require("@/assets/audio/presets/en/feel-happy.m4a"), ar: require("@/assets/audio/presets/ar/feel-happy.m4a") },
  "feel-pain": { en: require("@/assets/audio/presets/en/feel-pain.m4a"), ar: require("@/assets/audio/presets/ar/feel-pain.m4a") },
  "feel-sad": { en: require("@/assets/audio/presets/en/feel-sad.m4a"), ar: require("@/assets/audio/presets/ar/feel-sad.m4a") },
  "feel-scared": { en: require("@/assets/audio/presets/en/feel-scared.m4a"), ar: require("@/assets/audio/presets/ar/feel-scared.m4a") },
  "feel-sleepy": { en: require("@/assets/audio/presets/en/feel-sleepy.m4a"), ar: require("@/assets/audio/presets/ar/feel-sleepy.m4a") },
  "feel-tired": { en: require("@/assets/audio/presets/en/feel-tired.m4a"), ar: require("@/assets/audio/presets/ar/feel-tired.m4a") },
  "food-done": { en: require("@/assets/audio/presets/en/food-done.m4a"), ar: require("@/assets/audio/presets/ar/food-done.m4a") },
  "food-eat": { en: require("@/assets/audio/presets/en/food-eat.m4a"), ar: require("@/assets/audio/presets/ar/food-eat.m4a") },
  "food-enough": { en: require("@/assets/audio/presets/en/food-enough.m4a"), ar: require("@/assets/audio/presets/ar/food-enough.m4a") },
  "food-hungry": { en: require("@/assets/audio/presets/en/food-hungry.m4a"), ar: require("@/assets/audio/presets/ar/food-hungry.m4a") },
  "food-more": { en: require("@/assets/audio/presets/en/food-more.m4a"), ar: require("@/assets/audio/presets/ar/food-more.m4a") },
  "food-thirsty": { en: require("@/assets/audio/presets/en/food-thirsty.m4a"), ar: require("@/assets/audio/presets/ar/food-thirsty.m4a") },
  "food-water": { en: require("@/assets/audio/presets/en/food-water.m4a"), ar: require("@/assets/audio/presets/ar/food-water.m4a") },
  "move-adjust": { en: require("@/assets/audio/presets/en/move-adjust.m4a"), ar: require("@/assets/audio/presets/ar/move-adjust.m4a") },
  "move-liedown": { en: require("@/assets/audio/presets/en/move-liedown.m4a"), ar: require("@/assets/audio/presets/ar/move-liedown.m4a") },
  "move-situp": { en: require("@/assets/audio/presets/en/move-situp.m4a"), ar: require("@/assets/audio/presets/ar/move-situp.m4a") },
  "move-stand": { en: require("@/assets/audio/presets/en/move-stand.m4a"), ar: require("@/assets/audio/presets/ar/move-stand.m4a") },
  "move-turn": { en: require("@/assets/audio/presets/en/move-turn.m4a"), ar: require("@/assets/audio/presets/ar/move-turn.m4a") },
  "move-uncomfortable": { en: require("@/assets/audio/presets/en/move-uncomfortable.m4a"), ar: require("@/assets/audio/presets/ar/move-uncomfortable.m4a") },
  "need-come": { en: require("@/assets/audio/presets/en/need-come.m4a"), ar: require("@/assets/audio/presets/ar/need-come.m4a") },
  "need-help": { en: require("@/assets/audio/presets/en/need-help.m4a"), ar: require("@/assets/audio/presets/ar/need-help.m4a") },
  "need-no": { en: require("@/assets/audio/presets/en/need-no.m4a"), ar: require("@/assets/audio/presets/ar/need-no.m4a") },
  "need-please": { en: require("@/assets/audio/presets/en/need-please.m4a"), ar: require("@/assets/audio/presets/ar/need-please.m4a") },
  "need-thanks": { en: require("@/assets/audio/presets/en/need-thanks.m4a"), ar: require("@/assets/audio/presets/ar/need-thanks.m4a") },
  "need-wait": { en: require("@/assets/audio/presets/en/need-wait.m4a"), ar: require("@/assets/audio/presets/ar/need-wait.m4a") },
  "need-yes": { en: require("@/assets/audio/presets/en/need-yes.m4a"), ar: require("@/assets/audio/presets/ar/need-yes.m4a") },
  "people-alone": { en: require("@/assets/audio/presets/en/people-alone.m4a"), ar: require("@/assets/audio/presets/ar/people-alone.m4a") },
  "people-doctor": { en: require("@/assets/audio/presets/en/people-doctor.m4a"), ar: require("@/assets/audio/presets/ar/people-doctor.m4a") },
  "people-family": { en: require("@/assets/audio/presets/en/people-family.m4a"), ar: require("@/assets/audio/presets/ar/people-family.m4a") },
  "people-nurse": { en: require("@/assets/audio/presets/en/people-nurse.m4a"), ar: require("@/assets/audio/presets/ar/people-nurse.m4a") },
  "personal-bathroom": { en: require("@/assets/audio/presets/en/personal-bathroom.m4a"), ar: require("@/assets/audio/presets/ar/personal-bathroom.m4a") },
  "personal-change": { en: require("@/assets/audio/presets/en/personal-change.m4a"), ar: require("@/assets/audio/presets/ar/personal-change.m4a") },
  "personal-cold": { en: require("@/assets/audio/presets/en/personal-cold.m4a"), ar: require("@/assets/audio/presets/ar/personal-cold.m4a") },
  "personal-hot": { en: require("@/assets/audio/presets/en/personal-hot.m4a"), ar: require("@/assets/audio/presets/ar/personal-hot.m4a") },
  "personal-teeth": { en: require("@/assets/audio/presets/en/personal-teeth.m4a"), ar: require("@/assets/audio/presets/ar/personal-teeth.m4a") },
  "personal-wash": { en: require("@/assets/audio/presets/en/personal-wash.m4a"), ar: require("@/assets/audio/presets/ar/personal-wash.m4a") },
  "tv-channel": { en: require("@/assets/audio/presets/en/tv-channel.m4a"), ar: require("@/assets/audio/presets/ar/tv-channel.m4a") },
  "tv-music": { en: require("@/assets/audio/presets/en/tv-music.m4a"), ar: require("@/assets/audio/presets/ar/tv-music.m4a") },
  "tv-off": { en: require("@/assets/audio/presets/en/tv-off.m4a"), ar: require("@/assets/audio/presets/ar/tv-off.m4a") },
  "tv-on": { en: require("@/assets/audio/presets/en/tv-on.m4a"), ar: require("@/assets/audio/presets/ar/tv-on.m4a") },
  "tv-voldown": { en: require("@/assets/audio/presets/en/tv-voldown.m4a"), ar: require("@/assets/audio/presets/ar/tv-voldown.m4a") },
  "tv-volup": { en: require("@/assets/audio/presets/en/tv-volup.m4a"), ar: require("@/assets/audio/presets/ar/tv-volup.m4a") },
};

export function getPresetAudio(actionId: string, lang: Lang): number | undefined {
  return PRESET_AUDIO[actionId]?.[lang];
}
