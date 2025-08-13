"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Filter, X } from "lucide-react"

const LANGUAGES = [
  { key: "all", label: "All Languages", native: "सभी भाषाएं" },
  { key: "hindi", label: "Hindi", native: "हिंदी" },
  { key: "english", label: "English", native: "English" },
  { key: "bengali", label: "Bengali", native: "বাংলা" },
  { key: "tamil", label: "Tamil", native: "தமிழ்" },
  { key: "marathi", label: "Marathi", native: "मराठी" },
  { key: "gujarati", label: "Gujarati", native: "ગુજરાતી" },
  { key: "telugu", label: "Telugu", native: "తెలుగు" },
  { key: "kannada", label: "Kannada", native: "ಕನ್ನಡ" },
]

interface LanguageFilterProps {
  selectedLanguages: string[]
  onLanguageChange: (languages: string[]) => void
}

export function LanguageFilter({ selectedLanguages, onLanguageChange }: LanguageFilterProps) {
  const [showFilter, setShowFilter] = useState(false)

  const handleLanguageToggle = (languageKey: string) => {
    if (languageKey === "all") {
      onLanguageChange([])
      return
    }

    const newSelection = selectedLanguages.includes(languageKey)
      ? selectedLanguages.filter((lang) => lang !== languageKey)
      : [...selectedLanguages, languageKey]

    onLanguageChange(newSelection)
  }

  const clearFilters = () => {
    onLanguageChange([])
  }

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowFilter(!showFilter)}
          className="flex items-center gap-2"
        >
          <Filter className="h-4 w-4" />
          Language Filter
          {selectedLanguages.length > 0 && (
            <Badge variant="secondary" className="ml-1">
              {selectedLanguages.length}
            </Badge>
          )}
        </Button>

        {selectedLanguages.length > 0 && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="text-gray-500 hover:text-gray-700">
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {showFilter && (
        <Card>
          <CardContent className="p-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {LANGUAGES.map((language) => {
                const isSelected =
                  language.key === "all" ? selectedLanguages.length === 0 : selectedLanguages.includes(language.key)

                return (
                  <Button
                    key={language.key}
                    variant={isSelected ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleLanguageToggle(language.key)}
                    className="justify-start text-left h-auto py-2"
                  >
                    <div>
                      <div className="font-medium text-xs">{language.label}</div>
                      <div className="text-xs opacity-75">{language.native}</div>
                    </div>
                  </Button>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {selectedLanguages.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {selectedLanguages.map((langKey) => {
            const language = LANGUAGES.find((l) => l.key === langKey)
            return (
              <Badge
                key={langKey}
                variant="secondary"
                className="text-xs cursor-pointer hover:bg-gray-200"
                onClick={() => handleLanguageToggle(langKey)}
              >
                {language?.native}
                <X className="h-3 w-3 ml-1" />
              </Badge>
            )
          })}
        </div>
      )}
    </div>
  )
}
