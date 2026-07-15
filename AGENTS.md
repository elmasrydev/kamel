# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v57.0.0/ before writing any code.

## What this is

Sawtak (صوتك) — an AAC board. A tap speaks a sentence out loud for someone who
cannot. Two rules follow from that and outrank convenience everywhere:

- **The board must never go quiet unexpectedly.** Anything that can strand the
  user away from the grid (a nav trap, an accidental Manage entry) is a safety
  bug, not a UX nit — hence the 3s hold gate on Manage, default on.
- **The person tapping cannot re-adjust anything.** A carer sets the device up
  once. So appearance is an explicit stored choice, never the OS setting: a
  system dark-mode schedule repainting the board at sunset is a hazard.

## Stack

- Expo SDK 57 / React Native 0.86 / React 19.2 / TypeScript 6 (strict), expo-router (Stack + a floating dock, no tab bar), zustand + AsyncStorage persistence.
- Requires Node 22+ (`nvm use 22`), Xcode 26.4+, Android SDK 36, JDK 17.
- `ios/` and `android/` are gitignored build output. Never hand-edit them — change `app.json` and re-run `npx expo prebuild --clean`.
- React Compiler is on: no setState-in-effect, and never assign a ref during render (sync it in an effect).

## Bilingual UI (Arabic RTL + English LTR)

- Strings live in `src/i18n/{en,ar}.ts`; always go through i18next `t()`.
- Fonts: Lexend (Latin) + IBM Plex Sans Arabic — resolved via `src/constants/fonts.ts` (`fontFamily`, `getTextStyle`) and the `useLanguageFont()` hook. Never hardcode font family names in components.
- Direction: `useRTL()` hook (`src/hooks/use-rtl.ts`) in components, `src/lib/rtl.ts` statics elsewhere. Prefer logical properties (marginStart/End, start/end). Language switch triggers `I18nManager.forceRTL` + app reload (`src/lib/reload.ts`).
- **Never write `textAlign: 'left'`/`'right'` in a component.** RN swaps those two values whenever the *native* layer is RTL, so a literal means the opposite side half the time. `ThemedText` already applies logical start alignment for every string in the app — let it, and only override for genuinely centered text (`textAlign: 'center'` is direction-neutral and safe).

## Design system ("calm, clear, caring")

- All tokens live in `src/constants/theme.ts` — never hardcode hex colors, radii, or shadows in components. Brand blue `primary` + `primarySoft` for chrome; category colors are content-only (speak grid).
- **Three contrast modes, not light/dark**: `standard | high | dark`, read from `settings.contrast` via `useTheme()`. There is no `useColorScheme` — see "What this is". Adding a token means adding it to all three palettes; `src/__tests__/theme.test.ts` fails otherwise, and every `high` token must clear WCAG AAA (7:1).
- Buttons: always `AppButton` (`src/components/ui/app-button.tsx`) — pill, heights 40/48/56, variants primary/soft/outline/ghost/danger/dangerSoft.
- Radii: `Radius.sm` 12 inputs, `md` 16 rows, `lg` 20 cards, `xl` 28 sheets, `full` pills. Shadows: only `Shadows.card` and `Shadows.floating`.
- Icons: `<AppIcon icon="ms:water-drop">` for stored/user icons (`ms:` Material, `ion:` Ionicons, or a bare emoji), `<Icon name="settings">` for chrome. Verify a name exists in the glyph map before using it — a bad name renders nothing.
- Brand: `<SawtakLogo>` + `<Wordmark>` (`src/components/sawtak-logo.tsx`). The lockup is always "Sawtak" (Lexend) over "صوتك" (IBM Plex) — it is a logo, so never route it through `t()`/the active language, or one line renders in the wrong script's face.
- Splash: `src/components/splash.tsx` holds `SPLASH_MS` (3s) over the already-mounted app, then fades. It deliberately mirrors the native splash image (same blue, same mark) so the handover is invisible — change one and change the other (`app.json` → `expo-splash-screen`).
- Speak-grid scale comes from `ButtonSizeSpec[settings.buttonSize]`; don't hardcode tile sizes.
- Text inputs align to their content script (see `Field`'s `script` prop), not the UI direction.
- Verify visual changes with `maestro test e2e/sawtak-design-check.yaml`.

## Accessibility

- Any hold-gated or gesture-only control needs a path for `useScreenReader()` users — VoiceOver/TalkBack synthesise a discrete activation and cannot express a hold, so an ungated fallback is required or they are locked out.
- Offscreen inputs (e.g. the emoji focus target) must be `accessible={false}` + `importantForAccessibility="no"`, or they surface as unlabelled edit boxes.
- Screen-reader users are a core audience here, not an edge case.

## Commands

- `npm test` — jest (jest-expo preset), tests in `src/__tests__/`.
- `npm run guardme:clean-code` — eslint + `tsc --noEmit`.
- `npm run guardme` — clean-code + tests + docs guard. Run before committing.
- Guard skills (clean-code-guard, docs-guard, test-guard) live in `.agents/skills/`, pinned by `skills-lock.json`.
