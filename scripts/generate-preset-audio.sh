#!/usr/bin/env bash
#
# Generates the bundled preset audio for Sawtak using macOS `say` (offline TTS)
# and converts to .m4a with afconvert. Run from the project root:
#
#   bash scripts/generate-preset-audio.sh
#
# Output: assets/audio/presets/{en,ar}/<action-id>.m4a
# Keep the (id, text) pairs below in sync with src/store/seed.ts.
#
# macOS only (requires `say` + `afconvert`). Swap for a cloud TTS later if you
# want more natural voices — only this script and the manifest need to change.

set -euo pipefail

EN_VOICE="Samantha"
AR_VOICE="Majed"
OUT_EN="assets/audio/presets/en"
OUT_AR="assets/audio/presets/ar"
mkdir -p "$OUT_EN" "$OUT_AR"

gen() {
  local voice="$1" text="$2" out="$3"
  local tmp
  tmp="$(mktemp -t sawtak_say).aiff"
  say -v "$voice" -o "$tmp" "$text"
  afconvert -f m4af -d aac "$tmp" "$out"
  rm -f "$tmp"
  echo "  -> $out"
}

en() { gen "$EN_VOICE" "$2" "$OUT_EN/$1.m4a"; }
ar() { gen "$AR_VOICE" "$2" "$OUT_AR/$1.m4a"; }

# --- Food & Drink ---
en food-eat "I want to eat";           ar food-eat "أريد أن آكل"
en food-done "I am done eating";        ar food-done "انتهيت من الأكل"
en food-hungry "I am hungry";           ar food-hungry "أنا جائع"
en food-thirsty "I am thirsty";         ar food-thirsty "أنا عطشان"
en food-water "I want water";           ar food-water "أريد ماء"
en food-more "More, please";            ar food-more "المزيد من فضلك"
en food-enough "That is enough";        ar food-enough "هذا يكفي"

# --- Movement & Position ---
en move-situp "I want to sit up";       ar move-situp "أريد أن أجلس"
en move-liedown "Lie me down";          ar move-liedown "أريد أن أستلقي"
en move-turn "Turn me over";            ar move-turn "قلبني على جنبي"
en move-stand "Help me stand";          ar move-stand "ساعدني على الوقوف"
en move-uncomfortable "I am uncomfortable"; ar move-uncomfortable "أنا غير مرتاح"
en move-adjust "Adjust my pillow";      ar move-adjust "اضبط وسادتي"

# --- TV & Entertainment ---
en tv-on "Turn on the TV";              ar tv-on "شغّل التلفاز"
en tv-off "Turn off the TV";            ar tv-off "أطفئ التلفاز"
en tv-channel "Change the channel";     ar tv-channel "غيّر القناة"
en tv-volup "Volume up";                ar tv-volup "ارفع الصوت"
en tv-voldown "Volume down";            ar tv-voldown "اخفض الصوت"
en tv-music "I want music";             ar tv-music "أريد موسيقى"

# --- Personal Needs ---
en personal-bathroom "I need the bathroom"; ar personal-bathroom "أريد الحمام"
en personal-change "I need to change";  ar personal-change "أريد تغيير ملابسي"
en personal-wash "I want to wash";      ar personal-wash "أريد أن أغتسل"
en personal-teeth "Brush my teeth";     ar personal-teeth "أريد تنظيف أسناني"
en personal-cold "I am cold";           ar personal-cold "أشعر بالبرد"
en personal-hot "I am hot";             ar personal-hot "أشعر بالحر"

# --- Feelings & Pain ---
en feel-pain "I am in pain";            ar feel-pain "أشعر بالألم"
en feel-tired "I am tired";             ar feel-tired "أنا متعب"
en feel-sad "I feel sad";               ar feel-sad "أشعر بالحزن"
en feel-happy "I am happy";             ar feel-happy "أنا سعيد"
en feel-scared "I am scared";           ar feel-scared "أنا خائف"
en feel-sleepy "I want to sleep";       ar feel-sleepy "أريد أن أنام"

# --- Basic Needs ---
en need-yes "Yes";                      ar need-yes "نعم"
en need-no "No";                        ar need-no "لا"
en need-thanks "Thank you";             ar need-thanks "شكراً"
en need-please "Please";                ar need-please "من فضلك"
en need-help "I need help";             ar need-help "أحتاج المساعدة"
en need-wait "Please wait";             ar need-wait "انتظر من فضلك"
en need-come "Come here";               ar need-come "تعال هنا"

# --- People ---
en people-family "I want my family";    ar people-family "أريد عائلتي"
en people-nurse "Call the nurse";       ar people-nurse "نادِ الممرضة"
en people-doctor "Call the doctor";     ar people-doctor "نادِ الطبيب"
en people-alone "I want to be alone";   ar people-alone "أريد أن أبقى وحدي"

echo "Done. Generated $(find "$OUT_EN" "$OUT_AR" -name '*.m4a' | wc -l | tr -d ' ') files."
