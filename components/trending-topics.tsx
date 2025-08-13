"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, MapPin } from "lucide-react"

interface TrendingTopic {
  id: string
  hashtag: string
  posts: number
  language: string
  region?: string
}

interface TrendingTopicsProps {
  selectedLanguage?: string
  userCity?: string
}

export function TrendingTopics({ selectedLanguage, userCity }: TrendingTopicsProps) {
  const [topics, setTopics] = useState<TrendingTopic[]>([])
  const [viewMode, setViewMode] = useState<"national" | "local">("national")

  useEffect(() => {
    // TODO: Replace with actual API call
    const mockTopics: TrendingTopic[] = [
      { id: "1", hashtag: "#DigitalIndia", posts: 1250, language: "english" },
      { id: "2", hashtag: "#भारत", posts: 890, language: "hindi" },
      { id: "3", hashtag: "#TechInnovation", posts: 675, language: "english" },
      { id: "4", hashtag: "#শিক্ষা", posts: 445, language: "bengali", region: "West Bengal" },
      { id: "5", hashtag: "#स्वच्छता", posts: 320, language: "hindi" },
      { id: "6", hashtag: "#StartupIndia", posts: 280, language: "english" },
      { id: "7", hashtag: "#கல்வி", posts: 195, language: "tamil", region: "Tamil Nadu" },
      { id: "8", hashtag: "#महाराष्ट्र", posts: 165, language: "marathi", region: "Maharashtra" },
    ]

    let filteredTopics = mockTopics

    if (selectedLanguage && selectedLanguage !== "all") {
      filteredTopics = filteredTopics.filter((topic) => topic.language === selectedLanguage)
    }

    if (viewMode === "local" && userCity) {
      filteredTopics = filteredTopics.filter(
        (topic) => topic.region && topic.region.toLowerCase().includes(userCity.toLowerCase()),
      )
    }

    setTopics(filteredTopics.slice(0, 8))
  }, [selectedLanguage, userCity, viewMode])

  return (
    <Card className="sticky top-20 w-full min-w-0">
      <CardHeader className="pb-3 px-3 sm:px-6">
        <div className="space-y-3">
          <CardTitle className="text-base sm:text-lg flex items-center gap-2 min-w-0">
            <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-orange-600 flex-shrink-0" />
            <span className="truncate">Trending</span>
          </CardTitle>
          <div className="flex gap-1 sm:gap-2 w-full">
            <Button
              variant={viewMode === "national" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("national")}
              className="text-xs h-7 sm:h-8 px-2 sm:px-3 flex-1 min-w-0"
            >
              <span className="truncate">National</span>
            </Button>
            <Button
              variant={viewMode === "local" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("local")}
              className="text-xs h-7 sm:h-8 px-2 sm:px-3 flex-1 min-w-0"
            >
              <MapPin className="h-3 w-3 mr-1 flex-shrink-0" />
              <span className="truncate">Local</span>
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0 px-3 sm:px-6">
        <div className="space-y-2 sm:space-y-3">
          {topics.map((topic, index) => (
            <div
              key={topic.id}
              className="p-2 sm:p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors min-w-0"
            >
              <div className="space-y-2">
                <div className="flex items-start gap-2 sm:gap-3 min-w-0">
                  <span className="text-xs sm:text-sm text-gray-500 flex-shrink-0 font-medium w-6">#{index + 1}</span>
                  <span className="font-medium text-blue-600 hover:underline text-xs sm:text-sm break-all flex-1 min-w-0 leading-tight">
                    {topic.hashtag}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 pl-6 sm:pl-8 min-w-0">
                  <span className="text-xs text-gray-500 flex-shrink-0">{topic.posts.toLocaleString()} posts</span>
                  {topic.region && (
                    <Badge variant="outline" className="text-xs max-w-16 sm:max-w-20 flex-shrink-0">
                      <span className="truncate">{topic.region}</span>
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {topics.length === 0 && (
          <div className="text-center py-4 text-gray-500 text-xs sm:text-sm">
            No trending topics found for your selection
          </div>
        )}
      </CardContent>
    </Card>
  )
}
