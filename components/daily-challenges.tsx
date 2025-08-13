"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Target, Clock, Gift, CheckCircle } from "lucide-react"

interface DailyChallenge {
  id: string
  title: string
  description: string
  type: "post" | "engage" | "community" | "poll"
  progress: number
  maxProgress: number
  reward: string
  isCompleted: boolean
  expiresAt: string
}

interface Poll {
  id: string
  question: string
  options: Array<{
    id: string
    text: string
    votes: number
  }>
  totalVotes: number
  userVoted?: string
  category: string
}

export function DailyChallenges() {
  const [challenges, setChallenges] = useState<DailyChallenge[]>([])
  const [todaysPoll, setTodaysPoll] = useState<Poll | null>(null)
  const [timeLeft, setTimeLeft] = useState("")

  useEffect(() => {
    // TODO: Replace with actual API calls
    const mockChallenges: DailyChallenge[] = [
      {
        id: "1",
        title: "Share Your Thoughts",
        description: "Create 1 post today",
        type: "post",
        progress: 0,
        maxProgress: 1,
        reward: "10 points",
        isCompleted: false,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "2",
        title: "Community Engagement",
        description: "Like and comment on 3 posts",
        type: "engage",
        progress: 1,
        maxProgress: 3,
        reward: "15 points",
        isCompleted: false,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "3",
        title: "Voice Your Opinion",
        description: "Participate in today's poll",
        type: "poll",
        progress: 0,
        maxProgress: 1,
        reward: "5 points",
        isCompleted: false,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      },
    ]

    const mockPoll: Poll = {
      id: "daily-1",
      question: "What should be India's top priority for 2024?",
      options: [
        { id: "1", text: "Education Reform", votes: 245 },
        { id: "2", text: "Healthcare Improvement", votes: 189 },
        { id: "3", text: "Technology Innovation", votes: 156 },
        { id: "4", text: "Environmental Protection", votes: 134 },
      ],
      totalVotes: 724,
      category: "Politics",
    }

    setChallenges(mockChallenges)
    setTodaysPoll(mockPoll)

    // Update countdown timer
    const updateTimer = () => {
      const now = new Date()
      const tomorrow = new Date(now)
      tomorrow.setDate(tomorrow.getDate() + 1)
      tomorrow.setHours(0, 0, 0, 0)

      const diff = tomorrow.getTime() - now.getTime()
      const hours = Math.floor(diff / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

      setTimeLeft(`${hours}h ${minutes}m`)
    }

    updateTimer()
    const timer = setInterval(updateTimer, 60000)

    return () => clearInterval(timer)
  }, [])

  const handlePollVote = (optionId: string) => {
    if (!todaysPoll || todaysPoll.userVoted) return

    setTodaysPoll((prev) => {
      if (!prev) return null
      return {
        ...prev,
        userVoted: optionId,
        totalVotes: prev.totalVotes + 1,
        options: prev.options.map((option) =>
          option.id === optionId ? { ...option, votes: option.votes + 1 } : option,
        ),
      }
    })

    // Mark poll challenge as completed
    setChallenges((prev) =>
      prev.map((challenge) =>
        challenge.type === "poll" ? { ...challenge, progress: 1, isCompleted: true } : challenge,
      ),
    )
  }

  const completedChallenges = challenges.filter((c) => c.isCompleted).length

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Target className="h-5 w-5 text-green-600" />
            Daily Challenges
            <Badge variant="outline" className="text-xs">
              {completedChallenges}/{challenges.length}
            </Badge>
          </CardTitle>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Clock className="h-3 w-3" />
            <span>{timeLeft}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0 space-y-4">
        <div className="space-y-4">
          {challenges.map((challenge) => (
            <div
              key={challenge.id}
              className={`p-4 rounded-lg border transition-all ${
                challenge.isCompleted ? "bg-green-50 border-green-200" : "bg-white border-gray-200"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-sm truncate">{challenge.title}</h4>
                    {challenge.isCompleted && <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />}
                  </div>
                  <p className="text-xs text-gray-600">{challenge.description}</p>
                </div>
                <div className="flex items-center gap-1 text-xs text-orange-600 ml-2 flex-shrink-0">
                  <Gift className="h-3 w-3" />
                  <span>{challenge.reward}</span>
                </div>
              </div>

              {!challenge.isCompleted && (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Progress</span>
                    <span>
                      {challenge.progress}/{challenge.maxProgress}
                    </span>
                  </div>
                  <Progress value={(challenge.progress / challenge.maxProgress) * 100} className="h-2" />
                </div>
              )}
            </div>
          ))}
        </div>

        {todaysPoll && (
          <div className="border rounded-lg p-4 bg-blue-50 border-blue-200">
            <div className="flex items-center gap-2 mb-3">
              <h4 className="font-medium text-sm">Today's Poll</h4>
              <Badge variant="outline" className="text-xs">
                {todaysPoll.category}
              </Badge>
            </div>

            <p className="text-sm text-gray-900 mb-4">{todaysPoll.question}</p>

            <div className="space-y-2">
              {todaysPoll.options.map((option) => {
                const percentage = todaysPoll.totalVotes > 0 ? (option.votes / todaysPoll.totalVotes) * 100 : 0
                const isSelected = todaysPoll.userVoted === option.id

                return (
                  <Button
                    key={option.id}
                    variant={isSelected ? "default" : "outline"}
                    size="sm"
                    onClick={() => handlePollVote(option.id)}
                    disabled={!!todaysPoll.userVoted}
                    className="w-full justify-between h-auto p-3 text-left"
                  >
                    <span className="text-xs truncate">{option.text}</span>
                    {todaysPoll.userVoted && (
                      <span className="text-xs ml-2 flex-shrink-0">
                        {percentage.toFixed(1)}% ({option.votes})
                      </span>
                    )}
                  </Button>
                )
              })}
            </div>

            <p className="text-xs text-gray-500 mt-3 text-center">{todaysPoll.totalVotes} total votes</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
