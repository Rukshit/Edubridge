import { preserveNumbers, translate as dictTranslate } from '../i18n/translations';

/**
 * Detect script/language of input text
 */
export function detectLanguage(text) {
  if (!text || typeof text !== 'string') return 'en';
  if (/[\u0C00-\u0C7F]/.test(text)) return 'te'; // Telugu
  if (/[\u0C80-\u0CFF]/.test(text)) return 'kn'; // Kannada
  if (/[\u0B80-\u0BFF]/.test(text)) return 'ta'; // Tamil
  if (/[\u0900-\u097F]/.test(text)) return 'hi'; // Hindi / Devanagari
  if (/[\u0A80-\u0AFF]/.test(text)) return 'gu'; // Gujarati
  if (/[\u0980-\u09FF]/.test(text)) return 'bn'; // Bengali
  if (/[\u0600-\u06FF]/.test(text)) return 'ar'; // Arabic
  if (/[\u4E00-\u9FFF]/.test(text)) return 'zh'; // Chinese
  return 'en';
}

/**
 * Translate a single text string from fromLang to toLang.
 * Uses Google GTX -> MyMemory -> Dictionary fallback.
 */
export async function translateText(text, fromLang = 'auto', toLang = 'en') {
  if (!text || !text.trim()) return text;
  if (fromLang === toLang && fromLang !== 'auto') return text;

  const trimmed = text.trim();

  // 1. Try local dictionary first for quick exact match
  const localMatch = dictTranslate(trimmed, toLang);
  if (localMatch && localMatch !== trimmed) {
    return preserveNumbers(localMatch);
  }

  // 2. Try Google GTX API (free, fast endpoint)
  try {
    const sl = fromLang || 'auto';
    const gtxUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${toLang}&dt=t&q=${encodeURIComponent(trimmed)}`;
    const res = await fetch(gtxUrl, { method: 'GET' });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && Array.isArray(data[0])) {
        const translated = data[0].map((chunk) => chunk[0]).filter(Boolean).join('');
        if (translated) {
          return preserveNumbers(translated);
        }
      }
    }
  } catch (err) {
    // Fall through to MyMemory
  }

  // 3. Try MyMemory API (CORS enabled open endpoint)
  try {
    const pair = `${fromLang === 'auto' ? detectLanguage(trimmed) : fromLang}|${toLang}`;
    const myMemoryUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(trimmed)}&langpair=${pair}`;
    const res = await fetch(myMemoryUrl);
    if (res.ok) {
      const data = await res.json();
      if (data?.responseData?.translatedText) {
        return preserveNumbers(data.responseData.translatedText);
      }
    }
  } catch (err) {
    // Fall through to dictionary / raw
  }

  return preserveNumbers(trimmed);
}

/**
 * Pre-generate translations for all primary languages supported in EduBridge.
 */
export async function generateAllTranslations(text, fromLang = 'auto') {
  const detected = fromLang === 'auto' ? detectLanguage(text) : fromLang;
  const targetLangs = ['en', 'te', 'ta', 'kn', 'hi', 'gu', 'es', 'fr'];
  const translations = { [detected]: text };

  await Promise.all(
    targetLangs.map(async (target) => {
      if (target === detected) return;
      try {
        const trans = await translateText(text, detected, target);
        if (trans) {
          translations[target] = trans;
        }
      } catch (e) {
        // Ignore single language error
      }
    })
  );

  return translations;
}
