"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { translateText } from "@/actions/translate-text";
import { UIText, defaultUIText } from "@/lib/ui-text";

export type Language =
  | "en"
  | "hi"
  | "ta"
  | "te"
  | "kn"
  | "ml"
  | "mr"
  | "gu"
  | "pa"
  | "bn"
  | "ur";

const LanguageNames: Record<Language, string> = {
  en: "English",
  hi: "हिन्दी",
  ta: "தமிழ்",
  te: "తెలుగు",
  kn: "ಕನ್ನಡ",
  ml: "മലയാളം",
  mr: "मराठी",
  gu: "ગુજરાતી",
  pa: "ਪੰਜਾਬੀ",
  bn: "বাংলা",
  ur: "اردو",
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  uiText: UIText;
  isTranslating: boolean;
  translationError: string | null;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [uiText, setUiText] = useState<UIText>(defaultUIText);
  const [isTranslating, setIsTranslating] = useState(false);
  const [translationError, setTranslationError] = useState<string | null>(null);

  // Load saved language from localStorage on component mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedLanguage = localStorage.getItem('selectedLanguage') as Language;
      if (savedLanguage && Object.keys(LanguageNames).includes(savedLanguage)) {
        setLanguage(savedLanguage);
      }
    }
  }, []);

  // Save language to localStorage whenever it changes
  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('selectedLanguage', lang);
    }
  };

  // Dynamic translation effect - triggers when language changes
  useEffect(() => {
    async function performTranslation() {
      // If English is selected, use default text
      if (language === "en") {
        setUiText(defaultUIText);
        setTranslationError(null);
        return;
      }

      try {
        setIsTranslating(true);
        setTranslationError(null);

        // Convert UIText object to array of strings for translation
        const textKeys = Object.keys(defaultUIText) as (keyof UIText)[];
        const textsToTranslate = textKeys.map(key => defaultUIText[key]);

        // Call the server action for translation
        const translationResponse = await translateText(textsToTranslate, language);

        if (translationResponse.success && translationResponse.translatedTexts) {
          // Reconstruct the UIText object with translated strings
          const translatedUIText: UIText = {} as UIText;
          textKeys.forEach((key, index) => {
            translatedUIText[key] = translationResponse.translatedTexts[index] || defaultUIText[key];
          });

          setUiText(translatedUIText);
        } else {
          // Handle translation failure - fallback to English
          console.warn("Translation failed:", translationResponse.error);
          setTranslationError(translationResponse.error || "Translation failed");
          setUiText(defaultUIText);
        }
      } catch (error) {
        console.error("Translation error:", error);
        setTranslationError(error instanceof Error ? error.message : "Translation error occurred");
        // Fallback to English text on error
        setUiText(defaultUIText);
      } finally {
        setIsTranslating(false);
      }
    }

    performTranslation();
  }, [language]); // Effect triggers when language changes

  const contextValue: LanguageContextType = {
    language,
    setLanguage: handleSetLanguage,
    uiText,
    isTranslating,
    translationError
  };

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

// Custom hook for accessing specific UI text
export function useUIText() {
  const { uiText } = useLanguage();
  return uiText;
}

// Custom hook for translation status
export function useTranslationStatus() {
  const { isTranslating, translationError } = useLanguage();
  return { isTranslating, translationError };
}

export { LanguageNames };
