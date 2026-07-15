import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { ButtonSize, Contrast } from '@/constants/theme';
import { buildSeedData, SEED_VERSION } from './seed';
import type { Action, AudioSource, Category, Lang, Settings } from './types';

export const DEFAULT_SETTINGS: Settings = {
  language: 'en',
  contrast: 'standard',
  buttonSize: 'large',
  // On by default: firing on touch-down makes every brush of the screen speak,
  // and a phrase said by accident is one the person cannot take back. Waiting
  // for the lift costs nothing and leaves sliding off as a way out.
  activateOnRelease: true,
  // On by default: the board is handed to someone who taps everything, and an
  // accidental trip into Manage takes their voice away until a carer returns.
  protectManage: true,
  languageChosen: false,
  onboarded: false,
};

let idCounter = 0;
function makeId(prefix: string): string {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`;
}

interface AppState {
  categories: Category[];
  actions: Action[];
  settings: Settings;
  seedVersion: number;
  hydrated: boolean;

  setLanguage: (language: Lang) => void;
  setContrast: (contrast: Contrast) => void;
  setButtonSize: (buttonSize: ButtonSize) => void;
  setActivateOnRelease: (activateOnRelease: boolean) => void;
  setProtectManage: (protectManage: boolean) => void;
  markLanguageChosen: () => void;
  completeOnboarding: () => void;

  toggleCategoryActive: (id: string) => void;
  toggleActionActive: (id: string) => void;

  addCategory: (input: Pick<Category, 'name' | 'icon' | 'color'>) => Category;
  updateCategory: (id: string, patch: Partial<Pick<Category, 'name' | 'icon' | 'color'>>) => void;
  deleteCategory: (id: string) => void;

  addAction: (input: Pick<Action, 'categoryId' | 'label'>) => Action;
  updateAction: (id: string, patch: Partial<Pick<Action, 'label' | 'categoryId'>>) => void;
  deleteAction: (id: string) => void;
  setActionAudio: (id: string, lang: Lang, source: AudioSource) => void;

  /** Restore a preset category's original name/icon/color from the seed. */
  resetCategory: (id: string) => void;
  /** Restore a preset action's original label and bundled voice from the seed. */
  resetAction: (id: string) => void;
}

function nextOrder(items: { order: number }[]): number {
  return items.reduce((max, item) => Math.max(max, item.order), -1) + 1;
}

/**
 * Merge freshly-built preset data into a persisted set, adding presets the
 * user has never seen while preserving their toggles/edits on existing ones.
 */
function mergePresets(
  persistedCategories: Category[],
  persistedActions: Action[],
): { categories: Category[]; actions: Action[] } {
  const seed = buildSeedData();
  const existingCatIds = new Set(persistedCategories.map((c) => c.id));
  const existingActionIds = new Set(persistedActions.map((a) => a.id));

  const categories = [
    ...persistedCategories,
    ...seed.categories.filter((c) => !existingCatIds.has(c.id)),
  ];
  const actions = [
    ...persistedActions,
    ...seed.actions.filter((a) => !existingActionIds.has(a.id)),
  ];
  return { categories, actions };
}

const initial = buildSeedData();

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      categories: initial.categories,
      actions: initial.actions,
      settings: DEFAULT_SETTINGS,
      seedVersion: SEED_VERSION,
      hydrated: false,

      setLanguage: (language) => set((s) => ({ settings: { ...s.settings, language } })),
      setContrast: (contrast) => set((s) => ({ settings: { ...s.settings, contrast } })),
      setButtonSize: (buttonSize) => set((s) => ({ settings: { ...s.settings, buttonSize } })),
      setActivateOnRelease: (activateOnRelease) =>
        set((s) => ({ settings: { ...s.settings, activateOnRelease } })),
      setProtectManage: (protectManage) =>
        set((s) => ({ settings: { ...s.settings, protectManage } })),
      markLanguageChosen: () =>
        set((s) => ({ settings: { ...s.settings, languageChosen: true } })),
      completeOnboarding: () => set((s) => ({ settings: { ...s.settings, onboarded: true } })),

      toggleCategoryActive: (id) =>
        set((s) => ({
          categories: s.categories.map((c) =>
            c.id === id ? { ...c, isActive: !c.isActive } : c,
          ),
        })),

      toggleActionActive: (id) =>
        set((s) => ({
          actions: s.actions.map((a) => (a.id === id ? { ...a, isActive: !a.isActive } : a)),
        })),

      addCategory: (input) => {
        const category: Category = {
          id: makeId('cat'),
          name: input.name,
          icon: input.icon,
          color: input.color,
          isPreset: false,
          isActive: true,
          order: 0,
        };
        set((s) => ({ categories: [...s.categories, { ...category, order: nextOrder(s.categories) }] }));
        return category;
      },

      updateCategory: (id, patch) =>
        set((s) => ({
          categories: s.categories.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        })),

      deleteCategory: (id) =>
        set((s) => ({
          categories: s.categories.filter((c) => c.id !== id),
          actions: s.actions.filter((a) => a.categoryId !== id),
        })),

      addAction: (input) => {
        const action: Action = {
          id: makeId('act'),
          categoryId: input.categoryId,
          label: input.label,
          audio: { en: { kind: 'tts' }, ar: { kind: 'tts' } },
          isPreset: false,
          isActive: true,
          order: 0,
        };
        set((s) => ({
          actions: [
            ...s.actions,
            { ...action, order: nextOrder(s.actions.filter((a) => a.categoryId === input.categoryId)) },
          ],
        }));
        return action;
      },

      updateAction: (id, patch) =>
        set((s) => ({
          actions: s.actions.map((a) => (a.id === id ? { ...a, ...patch } : a)),
        })),

      deleteAction: (id) =>
        set((s) => ({ actions: s.actions.filter((a) => a.id !== id) })),

      setActionAudio: (id, lang, source) =>
        set((s) => ({
          actions: s.actions.map((a) =>
            a.id === id ? { ...a, audio: { ...a.audio, [lang]: source } } : a,
          ),
        })),

      resetCategory: (id) =>
        set((s) => {
          const seed = buildSeedData().categories.find((c) => c.id === id);
          if (!seed) return s;
          return {
            categories: s.categories.map((c) =>
              c.id === id ? { ...c, name: seed.name, icon: seed.icon, color: seed.color } : c,
            ),
          };
        }),

      resetAction: (id) =>
        set((s) => {
          const seed = buildSeedData().actions.find((a) => a.id === id);
          if (!seed) return s;
          return {
            actions: s.actions.map((a) =>
              a.id === id ? { ...a, label: seed.label, audio: seed.audio } : a,
            ),
          };
        }),
    }),
    {
      name: 'sawtak-store-v1',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        categories: s.categories,
        actions: s.actions,
        settings: s.settings,
        seedVersion: s.seedVersion,
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        if (state.seedVersion !== SEED_VERSION) {
          const merged = mergePresets(state.categories, state.actions);
          state.categories = merged.categories;
          state.actions = merged.actions;
          state.seedVersion = SEED_VERSION;
        }
        // A build that predates any of these keys rehydrates a Settings object
        // missing them; without this, `contrast` lands as undefined and
        // Colors[undefined] throws on first paint.
        state.settings = { ...DEFAULT_SETTINGS, ...state.settings };
        state.hydrated = true;
      },
    },
  ),
);
