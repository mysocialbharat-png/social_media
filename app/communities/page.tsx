"use client"

import { useAuth } from "@/components/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, Users, MapPin, Plus, Star } from "lucide-react"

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
  recentActivity: string
}

export default function CommunitiesPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [communities, setCommunities] = useState<Community[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFilter, setSelectedFilter] = useState<"all" | "city" | "interest" | "regional">("all")

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  useEffect(() => {
    // TODO: Replace with actual API call
    const mockCommunities: Community[] = [
      {
        id: "1",
        name: `${user?.city} Local`,
        description: "Connect with people from your city and discuss local issues",
        type: "city",
        memberCount: 2340,
        isJoined: true,
        region: user?.city,
        isVerified: true,
        recentActivity: "15 new posts today",
      },
      {
        id: "2",
        name: "Tech Enthusiasts India",
        description: "Discuss latest in technology, startups, and innovation",
        type: "interest",
        memberCount: 15600,
        isJoined: true,
        language: "english",
        recentActivity: "42 new posts today",
      },
      {
        id: "3",
        name: "स्टार्टअप भारत",
        description: "भारतीय स्टार्टअप समुदाय - उद्यमिता और नवाचार",
        type: "interest",
        memberCount: 8900,
        isJoined: true,
        language: "hindi",
        recentActivity: "28 new posts today",
      },
      {
        id: "4",
        name: "Maharashtra Politics",
        description: "Political discussions and news for Maharashtra state",
        type: "regional",
        memberCount: 5600,
        isJoined: false,
        region: "Maharashtra",
        language: "marathi",
        recentActivity: "67 new posts today",
      },
      {
        id: "5",
        name: "Cricket Fans India",
        description: "All things cricket - matches, players, and discussions",
        type: "interest",
        memberCount: 45000,
        isJoined: false,
        language: "english",
        recentActivity: "156 new posts today",
      },
      {
        id: "6",
        name: "বাংলা সাহিত্য",
        description: "Bengali literature, poetry, and cultural discussions",
        type: "interest",
        memberCount: 3200,
        isJoined: false,
        language: "bengali",
        recentActivity: "12 new posts today",
      },
    ]

    setCommunities(mockCommunities)
  }, [user])

  const handleJoinCommunity = (communityId: string) => {
    setCommunities((prev) =>
      prev.map((community) =>
        community.id === communityId
          ? {
              ...community,
              isJoined: !community.isJoined,
              memberCount: community.isJoined ? community.memberCount - 1 : community.memberCount + 1,
            }
          : community,
      ),
    )
  }

  const filteredCommunities = communities.filter((community) => {
    const matchesSearch =
      community.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      community.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = selectedFilter === "all" || community.type === selectedFilter
    return matchesSearch && matchesFilter
  })

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-6 max-w-4xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Communities</h1>
          <p className="text-gray-600">Connect with like-minded people in your region and interests</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search communities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {[
              { key: "all", label: "All" },
              { key: "city", label: "City" },
              { key: "interest", label: "Interest" },
              { key: "regional", label: "Regional" },
            ].map((filter) => (
              <Button
                key={filter.key}
                variant={selectedFilter === filter.key ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedFilter(filter.key as any)}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Create Community Button */}
        <Card className="mb-6 border-dashed border-2 border-gray-300">
          <CardContent className="p-6 text-center">
            <Plus className="h-8 w-8 text-gray-400 mx-auto mb-2" />
            <h3 className="font-medium text-gray-900 mb-1">Create a Community</h3>
            <p className="text-sm text-gray-600 mb-4">Start your own community around a topic you care about</p>
            <Button className="bg-orange-600 hover:bg-orange-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Community
            </Button>
          </CardContent>
        </Card>

        {/* Communities Grid */}
        <div className="grid gap-4">
          {filteredCommunities.map((community) => (
            <Card key={community.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-blue-100 text-blue-600">
                      {community.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{community.name}</h3>
                      {community.isVerified && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
                    </div>

                    <p className="text-sm text-gray-600 mb-2">{community.description}</p>

                    <div className="flex items-center gap-4 mb-2">
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Users className="h-4 w-4" />
                        <span>{community.memberCount.toLocaleString()} members</span>
                      </div>
                      {community.region && (
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <MapPin className="h-4 w-4" />
                          <span>{community.region}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {community.type}
                        </Badge>
                        {community.language && (
                          <Badge variant="outline" className="text-xs">
                            {community.language}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-500">{community.recentActivity}</p>
                    </div>
                  </div>

                  <Button
                    variant={community.isJoined ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleJoinCommunity(community.id)}
                  >
                    {community.isJoined ? "Joined" : "Join"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredCommunities.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <p>No communities found matching your search.</p>
            <p className="text-sm mt-2">Try adjusting your search terms or filters.</p>
          </div>
        )}
      </main>
    </div>
  )
}
