"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Languages, Loader2 } from "lucide-react"

interface LanguageTranslatorProps {
  text: string
  originalLanguage: string
  onTranslate: (translatedText: string, targetLanguage: string) => void
}

const LANGUAGE_MAP = {
  hindi: "हिंदी",
  english: "English",
  bengali: "বাংলা",
  tamil: "தமிழ்",
  marathi: "मराठी",
  gujarati: "ગુજરાતી",
  telugu: "తెలుగు",
  kannada: "ಕನ್ನಡ",
  malayalam: "മലയാളം",
  punjabi: "ਪੰਜਾਬੀ",
}

export function LanguageTranslator({ text, originalLanguage, onTranslate }: LanguageTranslatorProps) {
  const [isTranslating, setIsTranslating] = useState(false)
  const [showTranslations, setShowTranslations] = useState(false)

  const handleTranslate = async (targetLanguage: string) => {
    if (targetLanguage === originalLanguage) return

    setIsTranslating(true)

    // TODO: Implement actual translation API (Google Translate, etc.)
    // For now, simulate translation
    const mockTranslations: Record<string, string> = {
      english: "This is a translated version of the original post content.",
      hindi: "यह मूल पोस्ट सामग्री का अनुवादित संस्करण है।",
      bengali: "এটি মূল পোস্ট বিষয়বস্তুর একটি অনুবাদিত সংস্করণ।",
      tamil: "இது அசல் இடுகை உள்ளடக்கத்தின் மொழிபெயர்க்கப்பட்ட பதிப்பு।",
      marathi: "ही मूळ पोस्ट सामग्रीची अनुवादित आवृत्ती आहे।",
    }

    setTimeout(() => {
      const translatedText = mockTranslations[targetLanguage] || text
      onTranslate(translatedText, targetLanguage)
      setIsTranslating(false)
    }, 1500)
  }

  const availableLanguages = Object.entries(LANGUAGE_MAP).filter(([key]) => key !== originalLanguage)

  return (
    <div className="mt-2">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setShowTranslations(!showTranslations)}
        className="text-blue-600 hover:text-blue-700 p-0 h-auto font-normal"
      >
        <Languages className="h-3 w-3 mr-1" />
        Translate
      </Button>

      {showTranslations && (
        <div className="mt-2 p-3 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-600 mb-2">Translate to:</p>
          <div className="flex flex-wrap gap-2">
            {availableLanguages.map(([key, label]) => (
              <Button
                key={key}
                variant="outline"
                size="sm"
                onClick={() => handleTranslate(key)}
                disabled={isTranslating}
                className="text-xs h-7"
              >
                {isTranslating ? <Loader2 className="h-3 w-3 animate-spin" /> : label}
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
