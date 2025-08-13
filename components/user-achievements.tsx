"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Award, Star, Users, MessageCircle, Heart, Zap } from "lucide-react"

interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  category: "social" | "content" | "community" | "engagement"
  rarity: "common" | "rare" | "epic" | "legendary"
  isUnlocked: boolean
  progress: number
  maxProgress: number
  unlockedAt?: string
}

interface UserStats {
  totalPosts: number
  totalLikes: number
  totalComments: number
  communitiesJoined: number
  followersCount: number
  streakDays: number
}

export function UserAchievements() {
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [userStats, setUserStats] = useState<UserStats>({
    totalPosts: 0,
    totalLikes: 0,
    totalComments: 0,
    communitiesJoined: 0,
    followersCount: 0,
    streakDays: 0,
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchAchievements()
  }, [])

  const fetchAchievements = async () => {
    try {
      const response = await fetch("/api/achievements", {
        credentials: "include",
      })

      if (response.ok) {
        const data = await response.json()
        setAchievements(data.achievements)
        setUserStats(data.userStats)
      }
    } catch (error) {
      console.error("Error fetching achievements:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "bg-gray-100 text-gray-700 border-gray-300"
      case "rare":
        return "bg-blue-100 text-blue-700 border-blue-300"
      case "epic":
        return "bg-purple-100 text-purple-700 border-purple-300"
      case "legendary":
        return "bg-yellow-100 text-yellow-700 border-yellow-300"
      default:
        return "bg-gray-100 text-gray-700 border-gray-300"
    }
  }

  if (isLoading) {
    return (
      <Card className="w-full">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-2">
            <Award className="h-5 w-5 text-yellow-600" />
            Achievements
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="animate-pulse space-y-4">
            <div className="grid grid-cols-2 gap-4 p-4 bg-gray-100 rounded-lg">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="text-center">
                  <div className="h-6 bg-gray-200 rounded mb-1"></div>
                  <div className="h-3 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-4 rounded-lg border">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-gray-200 rounded"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  const unlockedCount = achievements.filter((a) => a.isUnlocked).length

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg flex items-center gap-2">
          <Award className="h-5 w-5 text-yellow-600" />
          Achievements
          <Badge variant="outline" className="text-xs">
            {unlockedCount}/{achievements.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0 space-y-4">
        <div className="grid grid-cols-2 gap-4 p-4 bg-gradient-to-r from-orange-50 to-green-50 rounded-lg">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Zap className="h-4 w-4 text-orange-600" />
              <span className="text-xl font-bold text-orange-600">{userStats.streakDays}</span>
            </div>
            <p className="text-xs text-gray-600">Day Streak</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Heart className="h-4 w-4 text-red-600" />
              <span className="text-xl font-bold text-red-600">{userStats.totalLikes}</span>
            </div>
            <p className="text-xs text-gray-600">Total Likes</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <MessageCircle className="h-4 w-4 text-blue-600" />
              <span className="text-xl font-bold text-blue-600">{userStats.totalComments}</span>
            </div>
            <p className="text-xs text-gray-600">Comments</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Users className="h-4 w-4 text-green-600" />
              <span className="text-xl font-bold text-green-600">{userStats.followersCount}</span>
            </div>
            <p className="text-xs text-gray-600">Followers</p>
          </div>
        </div>

        <div className="space-y-3 max-h-80 overflow-y-auto">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`p-4 rounded-lg border transition-all ${
                achievement.isUnlocked ? "bg-white border-green-200 shadow-sm" : "bg-gray-50 border-gray-200 opacity-75"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="text-2xl flex-shrink-0">{achievement.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-medium text-sm truncate">{achievement.title}</h4>
                    <Badge className={`text-xs border flex-shrink-0 ${getRarityColor(achievement.rarity)}`}>
                      {achievement.rarity}
                    </Badge>
                    {achievement.isUnlocked && <Star className="h-4 w-4 text-yellow-500 fill-current flex-shrink-0" />}
                  </div>
                  <p className="text-xs text-gray-600 mb-3">{achievement.description}</p>

                  {!achievement.isUnlocked && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Progress</span>
                        <span>
                          {achievement.progress}/{achievement.maxProgress}
                        </span>
                      </div>
                      <Progress value={(achievement.progress / achievement.maxProgress) * 100} className="h-2" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
