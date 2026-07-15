# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v57.0.0/ before writing any code.

## Stack

- Expo SDK 57 / React Native 0.86 / React 19.2 / TypeScript 6 (strict), expo-router with native tabs, zustand + AsyncStorage persistence.
- Requires Node 22+ (`nvm use 22`), Xcode 26.4+, Android SDK 36, JDK 17.

## Bilingual UI (Arabic RTL + English LTR)

- Strings live in `src/i18n/{en,ar}.ts`; always go through i18next `t()`.
- Fonts: Lexend (Latin) + IBM Plex Sans Arabic — resolved via `src/constants/fonts.ts` (`fontFamily`, `getTextStyle`) and the `useTypography()` / `useLanguageFont()` hooks. Never hardcode font family names in components.
- Direction: `useRTL()` hook (`src/hooks/use-rtl.ts`) in components, `src/lib/rtl.ts` statics elsewhere. Prefer logical properties (marginStart/End, start/end). Language switch triggers `I18nManager.forceRTL` + app reload (`src/lib/reload.ts`).
- **Never write `textAlign: 'left'`/`'right'` in a component.** RN swaps those two values whenever the *native* layer is RTL, so a literal means the opposite side half the time. `ThemedText` already applies logical start alignment for every string in the app — let it, and only override for genuinely centered text (`textAlign: 'center'` is direction-neutral and safe).

## Design system ("calm, clear, caring")

- All tokens live in `src/constants/theme.ts` — never hardcode hex colors, radii, or shadows in components. Brand blue `primary` + `primarySoft` for chrome; category colors are content-only (speak grid).
- Buttons: always `AppButton` (`src/components/ui/app-button.tsx`) — pill, heights 40/48/56, variants primary/soft/outline/ghost/danger/dangerSoft.
- Radii: `Radius.sm` 12 inputs, `md` 16 rows, `lg` 20 cards, `xl` 28 sheets, `full` pills. Shadows: only `Shadows.card` and `Shadows.floating`.
- Text inputs align to their content script (see `Field`'s `script` prop), not the UI direction.
- Verify visual changes with `maestro test e2e/sawtak-design-check.yaml`.

## Commands

- `npm test` — jest (jest-expo preset), tests in `src/__tests__/`.
- `npm run guardme:clean-code` — eslint + `tsc --noEmit`.
- `npm run guardme` — clean-code + tests + docs guard. Run before committing.
- Guard skills (clean-code-guard, docs-guard, test-guard) live in `.agents/skills/`, pinned by `skills-lock.json`.
