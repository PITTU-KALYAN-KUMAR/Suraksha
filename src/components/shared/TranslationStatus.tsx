"use client";

import { useTranslationStatus } from "@/lib/language-context";
import { Loader2, Globe, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export function TranslationStatus() {
  const { isTranslating, translationError } = useTranslationStatus();

  if (!isTranslating && !translationError) {
    return null;
  }

  return (
    <div className="fixed top-20 right-4 z-50 w-80">
      {isTranslating && (
        <Alert className="bg-blue-50 border-blue-200">
          <Loader2 className="h-4 w-4 animate-spin" />
          <AlertDescription className="flex items-center gap-2">
            <Globe className="h-4 w-4" />
            Translating content...
          </AlertDescription>
        </Alert>
      )}
      
      {translationError && (
        <Alert variant="destructive" className="bg-red-50 border-red-200">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Translation failed: {translationError}
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}