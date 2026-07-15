import type { Action, Category } from './types';

/**
 * Preset content shipped with the app. Ids are stable and are also used to
 * locate the bundled audio files (see src/audio/manifest.ts and
 * scripts/generate-preset-audio.sh). Keep ids in sync across all three.
 */

interface SeedAction {
  id: string;
  en: string;
  ar: string;
}

interface SeedCategory {
  id: string;
  icon: string;
  color: string;
  en: string;
  ar: string;
  actions: SeedAction[];
}

export const SEED_CATEGORIES: SeedCategory[] = [
  {
    id: 'food',
    icon: 'ms:restaurant',
    color: '#F59E0B',
    en: 'Food & Drink',
    ar: 'الطعام والشراب',
    actions: [
      { id: 'food-eat', en: 'I want to eat', ar: 'أريد أن آكل' },
      { id: 'food-done', en: "I'm done eating", ar: 'انتهيت من الأكل' },
      { id: 'food-hungry', en: "I'm hungry", ar: 'أنا جائع' },
      { id: 'food-thirsty', en: "I'm thirsty", ar: 'أنا عطشان' },
      { id: 'food-water', en: 'I want water', ar: 'أريد ماء' },
      { id: 'food-more', en: 'More, please', ar: 'المزيد من فضلك' },
      { id: 'food-enough', en: "That's enough", ar: 'هذا يكفي' },
    ],
  },
  {
    id: 'movement',
    icon: 'ms:chair',
    color: '#10B981',
    en: 'Movement & Position',
    ar: 'الحركة والوضعية',
    actions: [
      { id: 'move-situp', en: 'I want to sit up', ar: 'أريد أن أجلس' },
      { id: 'move-liedown', en: 'Lie me down', ar: 'أريد أن أستلقي' },
      { id: 'move-turn', en: 'Turn me over', ar: 'قلبني على جنبي' },
      { id: 'move-stand', en: 'Help me stand', ar: 'ساعدني على الوقوف' },
      { id: 'move-uncomfortable', en: "I'm uncomfortable", ar: 'أنا غير مرتاح' },
      { id: 'move-adjust', en: 'Adjust my pillow', ar: 'اضبط وسادتي' },
    ],
  },
  {
    id: 'tv',
    icon: 'ms:tv',
    color: '#6366F1',
    en: 'TV & Entertainment',
    ar: 'التلفاز والترفيه',
    actions: [
      { id: 'tv-on', en: 'Turn on the TV', ar: 'شغّل التلفاز' },
      { id: 'tv-off', en: 'Turn off the TV', ar: 'أطفئ التلفاز' },
      { id: 'tv-channel', en: 'Change the channel', ar: 'غيّر القناة' },
      { id: 'tv-volup', en: 'Volume up', ar: 'ارفع الصوت' },
      { id: 'tv-voldown', en: 'Volume down', ar: 'اخفض الصوت' },
      { id: 'tv-music', en: 'I want music', ar: 'أريد موسيقى' },
    ],
  },
  {
    id: 'personal',
    icon: 'ms:wc',
    color: '#0EA5E9',
    en: 'Personal Needs',
    ar: 'الاحتياجات الشخصية',
    actions: [
      { id: 'personal-bathroom', en: 'I need the bathroom', ar: 'أريد الحمام' },
      { id: 'personal-change', en: 'I need to change', ar: 'أريد تغيير ملابسي' },
      { id: 'personal-wash', en: 'I want to wash', ar: 'أريد أن أغتسل' },
      { id: 'personal-teeth', en: 'Brush my teeth', ar: 'أريد تنظيف أسناني' },
      { id: 'personal-cold', en: "I'm cold", ar: 'أشعر بالبرد' },
      { id: 'personal-hot', en: "I'm hot", ar: 'أشعر بالحر' },
    ],
  },
  {
    id: 'feelings',
    icon: 'ms:healing',
    color: '#EF4444',
    en: 'Feelings & Pain',
    ar: 'المشاعر والألم',
    actions: [
      { id: 'feel-pain', en: "I'm in pain", ar: 'أشعر بالألم' },
      { id: 'feel-tired', en: "I'm tired", ar: 'أنا متعب' },
      { id: 'feel-sad', en: 'I feel sad', ar: 'أشعر بالحزن' },
      { id: 'feel-happy', en: "I'm happy", ar: 'أنا سعيد' },
      { id: 'feel-scared', en: "I'm scared", ar: 'أنا خائف' },
      { id: 'feel-sleepy', en: 'I want to sleep', ar: 'أريد أن أنام' },
    ],
  },
  {
    id: 'needs',
    icon: 'ms:front-hand',
    color: '#8B5CF6',
    en: 'Basic Needs',
    ar: 'احتياجات أساسية',
    actions: [
      { id: 'need-yes', en: 'Yes', ar: 'نعم' },
      { id: 'need-no', en: 'No', ar: 'لا' },
      { id: 'need-thanks', en: 'Thank you', ar: 'شكراً' },
      { id: 'need-please', en: 'Please', ar: 'من فضلك' },
      { id: 'need-help', en: 'I need help', ar: 'أحتاج المساعدة' },
      { id: 'need-wait', en: 'Please wait', ar: 'انتظر من فضلك' },
      { id: 'need-come', en: 'Come here', ar: 'تعال هنا' },
    ],
  },
  {
    id: 'people',
    icon: 'ms:family-restroom',
    color: '#EC4899',
    en: 'People',
    ar: 'أشخاص',
    actions: [
      { id: 'people-family', en: 'I want my family', ar: 'أريد عائلتي' },
      { id: 'people-nurse', en: 'Call the nurse', ar: 'نادِ الممرضة' },
      { id: 'people-doctor', en: 'Call the doctor', ar: 'نادِ الطبيب' },
      { id: 'people-alone', en: 'I want to be alone', ar: 'أريد أن أبقى وحدي' },
    ],
  },
];

export function buildSeedData(): { categories: Category[]; actions: Action[] } {
  const categories: Category[] = [];
  const actions: Action[] = [];

  SEED_CATEGORIES.forEach((cat, catIndex) => {
    categories.push({
      id: cat.id,
      name: { en: cat.en, ar: cat.ar },
      icon: cat.icon,
      color: cat.color,
      isPreset: true,
      isActive: true,
      order: catIndex,
    });

    cat.actions.forEach((act, actIndex) => {
      actions.push({
        id: act.id,
        categoryId: cat.id,
        label: { en: act.en, ar: act.ar },
        audio: { en: { kind: 'bundled' }, ar: { kind: 'bundled' } },
        isPreset: true,
        isActive: true,
        order: actIndex,
      });
    });
  });

  return { categories, actions };
}

/** Bumped when seed content changes so persisted stores can re-merge presets. */
export const SEED_VERSION = 2;
