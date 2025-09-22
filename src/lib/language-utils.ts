// Language utilities for the translation system

import { Language } from "@/lib/language-context";

// Language name mappings for display purposes
const languageDisplayNames: Record<Language, string> = {
  en: "English",
  hi: "Hindi",
  ta: "Tamil",
  te: "Telugu", 
  kn: "Kannada",
  ml: "Malayalam",
  mr: "Marathi",
  gu: "Gujarati",
  pa: "Punjabi",
  bn: "Bengali",
  ur: "Urdu"
};

// Utility function to get language display name
export function getLanguageDisplayName(languageCode: Language): string {
  return languageDisplayNames[languageCode] || languageCode;
}

// Check if a language is supported
export function isLanguageSupported(languageCode: string): languageCode is Language {
  return Object.keys(languageDisplayNames).includes(languageCode);
}

// Get all supported language codes
export function getSupportedLanguages(): Language[] {
  return Object.keys(languageDisplayNames) as Language[];
}

// Get language direction (for RTL languages like Urdu)
export function getLanguageDirection(languageCode: Language): 'ltr' | 'rtl' {
  const rtlLanguages: Language[] = ['ur']; // Add more RTL languages if needed
  return rtlLanguages.includes(languageCode) ? 'rtl' : 'ltr';
}