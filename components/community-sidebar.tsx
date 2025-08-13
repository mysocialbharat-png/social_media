"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Users, MapPin, Plus, Star } from "lucide-react"
import { useAuth } from "./auth-context"

interface Community {
  id: string
  name: string
  description: string
  type: "city" | "interest" | "regional"
  memberCount: number
  isJoined: boolean
  region?: string
  language?: string
  isVerified?: boolean
}

export function CommunitySidebar() {
  const [communities, setCommunities] = useState<Community[]>([])
  const [suggestedCommunities, setSuggestedCommunities] = useState<Community[]>([])
  const { user } = useAuth()

  useEffect(() => {
    // TODO: Replace with actual API calls
    const mockJoinedCommunities: Community[] = [
      {
        id: "1",
        name: `${user?.city} Local`,
        description: "Connect with people from your city",
        type: "city",
        memberCount: 2340,
        isJoined: true,
        region: user?.city,
        isVerified: true,
      },
      {
        id: "2",
        name: "Tech Enthusiasts India",
        description: "Discuss latest in technology",
        type: "interest",
        memberCount: 15600,
        isJoined: true,
        language: "english",
      },
      {
        id: "3",
        name: "स्टार्टअप भारत",
        description: "भारतीय स्टार्टअप समुदाय",
        type: "interest",
        memberCount: 8900,
        isJoined: true,
        language: "hindi",
      },
    ]

    const mockSuggested: Community[] = [
      {
        id: "4",
        name: "Maharashtra Politics",
        description: "Political discussions for Maharashtra",
        type: "regional",
        memberCount: 5600,
        isJoined: false,
        region: "Maharashtra",
        language: "marathi",
      },
      {
        id: "5",
        name: "Cricket Fans India",
        description: "All things cricket",
        type: "interest",
        memberCount: 45000,
        isJoined: false,
        language: "english",
      },
      {
        id: "6",
        name: "বাংলা সাহিত্য",
        description: "Bengali literature and culture",
        type: "interest",
        memberCount: 3200,
        isJoined: false,
        language: "bengali",
      },
    ]

    setCommunities(mockJoinedCommunities)
    setSuggestedCommunities(mockSuggested)
  }, [user])

  const handleJoinCommunity = (communityId: string) => {
    setSuggestedCommunities((prev) =>
      prev.map((community) =>
        community.id === communityId
          ? { ...community, isJoined: true, memberCount: community.memberCount + 1 }
          : community,
      ),
    )

    const joinedCommunity = suggestedCommunities.find((c) => c.id === communityId)
    if (joinedCommunity) {
      setCommunities((prev) => [...prev, { ...joinedCommunity, isJoined: true }])
    }
  }

  return (
    <div className="p-6">
      {/* My Communities */}
      <div className="mb-6">
        <div className="pb-3">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            My Communities
          </h3>
        </div>
        <div className="pt-0">
          <div className="space-y-3">
            {communities.map((community) => (
              <div
                key={community.id}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-blue-100 text-blue-600 text-xs">
                    {community.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <p className="font-medium text-sm truncate">{community.name}</p>
                    {community.isVerified && <Star className="h-3 w-3 text-yellow-500 fill-current" />}
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-xs text-gray-500">{community.memberCount.toLocaleString()} members</p>
                    {community.type === "city" && <MapPin className="h-3 w-3 text-gray-400" />}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" size="sm" className="w-full mt-3 bg-transparent">
            <Plus className="h-4 w-4 mr-2" />
            Create Community
          </Button>
        </div>
      </div>

      {/* Suggested Communities */}
      <div>
        <div className="pb-3">
          <h3 className="text-lg font-semibold">Suggested for You</h3>
        </div>
        <div className="pt-0">
          <div className="space-y-3">
            {suggestedCommunities.slice(0, 3).map((community) => (
              <div key={community.id} className="p-3 border rounded-lg">
                <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-green-100 text-green-600 text-xs">
                      {community.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{community.name}</p>
                    <p className="text-xs text-gray-500 mb-2">{community.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{community.memberCount.toLocaleString()} members</span>
                      <Button
                        size="sm"
                        onClick={() => handleJoinCommunity(community.id)}
                        className="h-6 text-xs bg-blue-600 hover:bg-blue-700"
                      >
                        Join
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
