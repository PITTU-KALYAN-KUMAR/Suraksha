"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

// Type definitions for the translation system
export type SupportedLanguage = 
  | "en" | "hi" | "ta" | "te" | "kn" | "ml" | "mr" | "gu" | "pa" | "bn" | "ur";

export interface TranslationResponse {
  translatedTexts: string[];
  success: boolean;
  error?: string;
}

// Language name mappings for better prompt engineering
const languageNames: Record<SupportedLanguage, string> = {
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

export async function translateText(
  textsToTranslate: string[],
  targetLanguage: SupportedLanguage
): Promise<TranslationResponse> {
  try {
    // Secure API key access - only available on server
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      console.error("GEMINI_API_KEY environment variable is not set");
      return {
        translatedTexts: textsToTranslate, // Return original texts as fallback
        success: false,
        error: "Translation service is not configured"
      };
    }

    // If target language is English, return original texts
    if (targetLanguage === "en") {
      return {
        translatedTexts: textsToTranslate,
        success: true
      };
    }

    // Initialize Gemini AI client
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Construct the translation prompt with explicit JSON format instructions
    const prompt = `You are a professional translator specializing in disaster management and emergency response terminology. Your task is to translate the following array of English text strings into ${languageNames[targetLanguage]}.

CRITICAL INSTRUCTIONS:
1. Maintain the exact same order of translations as the input array
2. Preserve any technical terminology related to disaster management, emergency services, and safety
3. Keep proper nouns, brand names, and technical acronyms in their original form
4. For UI elements like buttons and labels, use appropriate formal language
5. Return ONLY a valid JSON object in this exact format: {"translatedTexts": ["translation1", "translation2", ...]}
6. Do not include any explanations, comments, or additional text
7. Ensure the JSON is properly formatted and parseable

Text to translate: ${JSON.stringify(textsToTranslate)}
Target language: ${languageNames[targetLanguage]}

Return only the JSON object:`;

    // Make the API call to Gemini
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseText = response.text();

    // Clean and parse the response
    let cleanedResponse = responseText.trim();
    
    // Remove any markdown code blocks if present
    if (cleanedResponse.startsWith("```json")) {
      cleanedResponse = cleanedResponse.replace(/```json\s*/, "").replace(/\s*```$/, "");
    } else if (cleanedResponse.startsWith("```")) {
      cleanedResponse = cleanedResponse.replace(/```\s*/, "").replace(/\s*```$/, "");
    }

    // Parse the JSON response
    const parsedResponse = JSON.parse(cleanedResponse);

    // Validate the response structure
    if (!parsedResponse.translatedTexts || !Array.isArray(parsedResponse.translatedTexts)) {
      throw new Error("Invalid response format from translation service");
    }

    // Ensure we have the same number of translations as input texts
    if (parsedResponse.translatedTexts.length !== textsToTranslate.length) {
      throw new Error("Translation count mismatch");
    }

    return {
      translatedTexts: parsedResponse.translatedTexts,
      success: true
    };

  } catch (error) {
    console.error("Translation error:", error);
    
    // Return original texts as fallback with error information
    return {
      translatedTexts: textsToTranslate,
      success: false,
      error: error instanceof Error ? error.message : "Unknown translation error"
    };
  }
}