"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Crown, UserPlus, CheckCircle } from "lucide-react"
import { useAuth } from "./auth-context"

interface RegionalLeader {
  id: string
  name: string
  title: string
  city: string
  followers: number
  isVerified: boolean
  isFollowing: boolean
  category: "political" | "social" | "business" | "cultural" | "media"
  recentPost?: string
}

export function RegionalLeaders() {
  const [leaders, setLeaders] = useState<RegionalLeader[]>([])
  const { user } = useAuth()

  useEffect(() => {
    // TODO: Replace with actual API call based on user's region
    const mockLeaders: RegionalLeader[] = [
      {
        id: "1",
        name: "Dr. Priya Mehta",
        title: "Mayor",
        city: user?.city || "Mumbai",
        followers: 12500,
        isVerified: true,
        isFollowing: false,
        category: "political",
        recentPost: "New infrastructure projects approved for the city",
      },
      {
        id: "2",
        name: "Rajesh Entrepreneur",
        title: "Business Leader",
        city: user?.city || "Mumbai",
        followers: 8900,
        isVerified: true,
        isFollowing: true,
        category: "business",
        recentPost: "Supporting local startups with new funding initiative",
      },
      {
        id: "3",
        name: "Anita Cultural",
        title: "Cultural Ambassador",
        city: user?.city || "Mumbai",
        followers: 5600,
        isVerified: false,
        isFollowing: false,
        category: "cultural",
        recentPost: "Preserving our traditional arts and crafts",
      },
    ]

    setLeaders(mockLeaders)
  }, [user])

  const handleFollow = (leaderId: string) => {
    setLeaders((prev) =>
      prev.map((leader) =>
        leader.id === leaderId
          ? {
              ...leader,
              isFollowing: !leader.isFollowing,
              followers: leader.isFollowing ? leader.followers - 1 : leader.followers + 1,
            }
          : leader,
      ),
    )
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      political: "bg-red-100 text-red-700",
      social: "bg-green-100 text-green-700",
      business: "bg-blue-100 text-blue-700",
      cultural: "bg-purple-100 text-purple-700",
      media: "bg-yellow-100 text-yellow-700",
    }
    return colors[category as keyof typeof colors] || "bg-gray-100 text-gray-700"
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Crown className="h-5 w-5 text-yellow-600" />
          Regional Leaders
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-4">
          {leaders.map((leader) => (
            <div
              key={leader.id}
              className="flex items-start gap-3 p-3 border rounded-lg hover:shadow-sm transition-shadow"
            >
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-orange-100 text-orange-600">
                  {leader.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium text-sm truncate">{leader.name}</h4>
                  {leader.isVerified && <CheckCircle className="h-4 w-4 text-blue-500 fill-current" />}
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <p className="text-xs text-gray-600">{leader.title}</p>
                  <Badge className={`text-xs ${getCategoryColor(leader.category)}`}>{leader.category}</Badge>
                </div>

                <p className="text-xs text-gray-500 mb-2">{leader.followers.toLocaleString()} followers</p>

                {leader.recentPost && (
                  <p className="text-xs text-gray-700 bg-gray-50 p-2 rounded mb-2 line-clamp-2">{leader.recentPost}</p>
                )}

                <Button
                  size="sm"
                  variant={leader.isFollowing ? "default" : "outline"}
                  onClick={() => handleFollow(leader.id)}
                  className="w-full h-7 text-xs"
                >
                  {leader.isFollowing ? (
                    <>
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Following
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-3 w-3 mr-1" />
                      Follow
                    </>
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>

        <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
          Discover More Leaders
        </Button>
      </CardContent>
    </Card>
  )
}
