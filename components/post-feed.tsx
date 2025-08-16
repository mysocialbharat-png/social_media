"use client"

import { useState, useEffect, useCallback } from "react"
import { PostCard } from "./post-card"
import { PostCreation } from "./post-creation"
import { LanguageFilter } from "./language-filter"
import { TrendingTopics } from "./trending-topics"
import { CommunitySidebar } from "./community-sidebar"
import { LocalEvents } from "./local-events"
import { RegionalLeaders } from "./regional-leaders"
import { NotificationsPanel } from "./notifications-panel"
import { UserAchievements } from "./user-achievements"
import { DailyChallenges } from "./daily-challenges"
import { useAuth } from "./auth-context"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, Users, Calendar, Award, RefreshCw } from "lucide-react"

interface Post {
  id: string
  content: string
  language: string
  author: {
    id: string
    name: string
    username: string
    city: string
    avatar?: string
    isVerified?: boolean
  }
  timestamp: string
  likes: number
  comments: number
  shares: number
  hashtags?: string[]
  location?: {
    city?: string
    state?: string
  }
  isLiked?: boolean
}

export function PostFeed() {
  const [posts, setPosts] = useState<Post[]>([])
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([])
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const { user } = useAuth()

  const fetchPosts = async (pageNum = 1, isRefresh = false) => {
    try {
      if (isRefresh) {
        setIsRefreshing(true)
      } else if (pageNum > 1) {
        setIsLoadingMore(true)
      } else {
        setIsLoading(true)
      }

      const params = new URLSearchParams()
      if (selectedLanguages.length > 0) {
        params.append("languages", selectedLanguages.join(","))
      }
      if (user?.city) {
        params.append("city", user.city)
      }
      params.append("page", pageNum.toString())
      params.append("limit", "10")

      const response = await fetch(`/api/posts?${params.toString()}`, {
        credentials: "include",
      })

      const data = await response.json()

      if (response.ok) {
        if (isRefresh || pageNum === 1) {
          setPosts(data.posts)
          setPage(1)
        } else {
          setPosts((prevPosts) => [...prevPosts, ...data.posts])
        }
        setHasMore(data.posts.length === 10)
      } else {
        console.error("Failed to fetch posts:", data.error)
      }
    } catch (error) {
      console.error("Error fetching posts:", error)
    } finally {
      setIsLoading(false)
      setIsRefreshing(false)
      setIsLoadingMore(false)
    }
  }

  // Added pull-to-refresh functionality for mobile
  const handleRefresh = useCallback(() => {
    if (isRefreshing) return
    fetchPosts(1, true)
  }, [selectedLanguages, user?.city, isRefreshing])

  // Added infinite scroll for mobile
  const loadMore = useCallback(() => {
    if (!hasMore || isLoadingMore) return
    const nextPage = page + 1
    setPage(nextPage)
    fetchPosts(nextPage)
  }, [page, hasMore, isLoadingMore, selectedLanguages, user?.city])

  // Added scroll event listener for infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + document.documentElement.scrollTop >= document.documentElement.offsetHeight - 1000) {
        loadMore()
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [loadMore])

  useEffect(() => {
    fetchPosts()
  }, [selectedLanguages, user?.city])

  useEffect(() => {
    if (selectedLanguages.length === 0) {
      setFilteredPosts(posts)
    } else {
      setFilteredPosts(posts.filter((post) => selectedLanguages.includes(post.language)))
    }
  }, [posts, selectedLanguages])

  const handlePostCreated = (newPost: Post) => {
    setPosts((prevPosts) => [newPost, ...prevPosts])
  }

  const handlePostUpdate = (postId: string, updates: Partial<Post>) => {
    setPosts((prevPosts) => prevPosts.map((post) => (post.id === postId ? { ...post, ...updates } : post)))
  }

  if (isLoading) {
    return (
      <div className="px-3 sm:px-4 space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-lg p-4 animate-pulse">
            <div className="flex space-x-3">
              <div className="rounded-full bg-gray-200 h-10 w-10"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Mobile layout (< 768px) */}
      <div className="md:hidden">
        <div className="px-4 xs:px-4 sm:px-5 space-y-3 sm:space-y-4">
          {isRefreshing && (
            <div className="flex items-center justify-center py-2 bg-white rounded-lg border">
              <RefreshCw className="h-3 w-3 animate-spin mr-2 text-orange-600" />
              <span className="text-xs text-gray-600">Refreshing...</span>
            </div>
          )}

          <PostCreation onPostCreated={handlePostCreated} />

          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="flex-1 min-w-0">
              <LanguageFilter selectedLanguages={selectedLanguages} onLanguageChange={setSelectedLanguages} />
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex-shrink-0 bg-transparent p-1.5 sm:p-2 h-8 w-8 sm:h-9"
            >
              <RefreshCw className={`h-3 w-3 sm:h-4 sm:w-4 ${isRefreshing ? "animate-spin" : ""}`} />
            </Button>

            <Sheet open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="flex-shrink-0 bg-transparent px-2 sm:px-3 h-8 sm:h-9">
                  <TrendingUp className="h-3 w-3 sm:h-3.5 sm:w-3.5 mr-1 sm:mr-1" />
                  <span className="text-[10px] sm:text-xs">More</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[85vw] max-w-[300px] sm:max-w-sm p-0">
                <div className="h-full flex flex-col">
                  <div className="p-4 sm:p-5 border-b bg-gradient-to-r from-orange-50 to-orange-100">
                    <h2 className="text-base sm:text-lg font-semibold text-orange-900">Discover More</h2>
                    <p className="text-xs sm:text-sm text-orange-700 mt-1">Trending • Communities • Events</p>
                  </div>

                  <div className="flex-1 overflow-y-auto overscroll-contain">
                    <div className="px-4 sm:px-5 py-4 sm:py-5">
                      <Tabs defaultValue="trending" className="w-full h-full">
                        <div className="border-b bg-white sticky top-0 z-10 px-3 sm:px-4 py-2 sm:py-3">
                          <TabsList className="grid w-full grid-cols-4 h-11 sm:h-12 gap-1 sm:gap-1 bg-gray-50">
                            <TabsTrigger
                              value="trending"
                              className="flex flex-col items-center justify-center py-1 sm:py-1 px-1.5 sm:px-2 text-[10px] sm:text-[11px] h-full"
                            >
                              <TrendingUp className="h-3 w-3 sm:h-3.5 sm:w-3.5 mb-0.5" />
                              <span className="leading-none">Trends</span>
                            </TabsTrigger>
                            <TabsTrigger
                              value="communities"
                              className="flex flex-col items-center justify-center py-1 sm:py-1 px-1.5 sm:px-2 text-[10px] sm:text-[11px] h-full"
                            >
                              <Users className="h-3 w-3 sm:h-3.5 sm:w-3.5 mb-0.5" />
                              <span className="leading-none">Groups</span>
                            </TabsTrigger>
                            <TabsTrigger
                              value="events"
                              className="flex flex-col items-center justify-center py-1 sm:py-1 px-1.5 sm:px-2 text-[10px] sm:text-[11px] h-full"
                            >
                              <Calendar className="h-3 w-3 sm:h-3.5 sm:w-3.5 mb-0.5" />
                              <span className="leading-none">Events</span>
                            </TabsTrigger>
                            <TabsTrigger
                              value="achievements"
                              className="flex flex-col items-center justify-center py-1 sm:py-1 px-1.5 sm:px-2 text-[10px] sm:text-[11px] h-full"
                            >
                              <Award className="h-3 w-3 sm:h-3.5 sm:w-3.5 mb-0.5" />
                              <span className="leading-none">Stats</span>
                            </TabsTrigger>
                          </TabsList>
                        </div>

                        <TabsContent value="trending" className="mt-0 space-y-4 sm:space-y-5">
                          <div className="bg-gray-50 rounded-lg p-4 sm:p-5 border border-gray-100">
                            <div className="min-h-[180px] sm:min-h-[200px]">
                              <TrendingTopics selectedLanguage={selectedLanguages[0]} userCity={user?.city} />
                            </div>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-4 sm:p-5 border border-gray-100">
                            <div className="min-h-[130px] sm:min-h-[150px]">
                              <DailyChallenges />
                            </div>
                          </div>
                        </TabsContent>

                        <TabsContent value="communities" className="mt-0 space-y-4">
                          <div className="bg-gray-50 rounded-lg p-4 sm:p-5 border border-gray-100">
                            <div className="min-h-[200px]">
                              <CommunitySidebar />
                            </div>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-4 sm:p-5 border border-gray-100">
                            <div className="min-h-[150px]">
                              <RegionalLeaders />
                            </div>
                          </div>
                        </TabsContent>

                        <TabsContent value="events" className="mt-0">
                          <div className="bg-gray-50 rounded-lg p-4 sm:p-5 border border-gray-100">
                            <div className="min-h-[200px]">
                              <LocalEvents />
                            </div>
                          </div>
                        </TabsContent>

                        <TabsContent value="achievements" className="mt-0 space-y-4">
                          <div className="bg-gray-50 rounded-lg p-4 sm:p-5 border border-gray-100">
                            <div className="min-h-[150px]">
                              <UserAchievements />
                            </div>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-4 sm:p-5 border border-gray-100">
                            <div className="min-h-[150px]">
                              <NotificationsPanel />
                            </div>
                          </div>
                        </TabsContent>
                      </Tabs>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4">
            <div className="bg-white rounded-lg p-3 sm:p-4 text-center border min-h-[60px] sm:min-h-[65px] flex flex-col justify-center">
              <div className="text-lg sm:text-xl font-bold text-orange-600">7</div>
              <div className="text-[11px] sm:text-xs text-gray-600 leading-tight">Day Streak</div>
            </div>
            <div className="bg-white rounded-lg p-3 sm:p-4 text-center border min-h-[60px] sm:min-h-[65px] flex flex-col justify-center">
              <div className="text-lg sm:text-xl font-bold text-green-600">89</div>
              <div className="text-[11px] sm:text-xs text-gray-600 leading-tight">Total Likes</div>
            </div>
            <div className="bg-white rounded-lg p-3 sm:p-4 text-center border min-h-[60px] sm:min-h-[65px] flex flex-col justify-center">
              <div className="text-lg sm:text-xl font-bold text-blue-600">34</div>
              <div className="text-[11px] sm:text-xs text-gray-600 leading-tight">Comments</div>
            </div>
            <div className="bg-white rounded-lg p-3 sm:p-4 text-center border min-h-[60px] sm:min-h-[65px] flex flex-col justify-center">
              <div className="text-lg sm:text-xl font-bold text-purple-600">3</div>
              <div className="text-[11px] sm:text-xs text-gray-600 leading-tight">Communities</div>
            </div>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} onPostUpdate={handlePostUpdate} />
            ))}

            {isLoadingMore && (
              <div className="flex items-center justify-center py-4 bg-white rounded-lg border">
                <RefreshCw className="h-4 w-4 animate-spin mr-2 text-orange-600" />
                <span className="text-sm text-gray-600">Loading more posts...</span>
              </div>
            )}

            {!hasMore && filteredPosts.length > 0 && (
              <div className="text-center py-6 text-gray-500 bg-white rounded-lg border">
                <p className="text-sm">You've reached the end of your feed</p>
                <Button variant="ghost" size="sm" onClick={handleRefresh} className="mt-2 text-orange-600">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh for new posts
                </Button>
              </div>
            )}

            {filteredPosts.length === 0 && !isLoading && (
              <div className="text-center py-8 text-gray-500">
                <p>No posts found for the selected language filters.</p>
                <p className="text-sm mt-2">Try adjusting your language preferences.</p>
                <Button variant="ghost" size="sm" onClick={handleRefresh} className="mt-3 text-orange-600">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh feed
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tablet layout (768px-1024px) */}
      <div className="hidden md:block lg:hidden">
        <div className="px-4 space-y-4">
          <PostCreation onPostCreated={handlePostCreated} />

          <div className="flex items-center gap-3">
            <div className="flex-1">
              <LanguageFilter selectedLanguages={selectedLanguages} onLanguageChange={setSelectedLanguages} />
            </div>

            <Sheet open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="bg-transparent">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  Discover
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-96 p-0">
                <div className="h-full flex flex-col">
                  <div className="p-4 border-b bg-gradient-to-r from-orange-50 to-orange-100">
                    <h2 className="text-lg font-semibold text-orange-900">Discover</h2>
                    <p className="text-sm text-orange-700 mt-1">Explore trending content and communities</p>
                  </div>

                  <div className="flex-1 overflow-y-auto overscroll-contain">
                    <div className="px-4 py-4">
                      <Tabs defaultValue="trending" className="w-full">
                        <div className="border-b bg-white sticky top-0 z-10 p-3">
                          <TabsList className="grid w-full grid-cols-4 h-10">
                            <TabsTrigger value="trending" className="text-xs">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              Trends
                            </TabsTrigger>
                            <TabsTrigger value="communities" className="text-xs">
                              <Users className="h-3 w-3 mr-1" />
                              Groups
                            </TabsTrigger>
                            <TabsTrigger value="events" className="text-xs">
                              <Calendar className="h-3 w-3 mr-1" />
                              Events
                            </TabsTrigger>
                            <TabsTrigger value="achievements" className="text-xs">
                              <Award className="h-3 w-3 mr-1" />
                              Stats
                            </TabsTrigger>
                          </TabsList>
                        </div>

                        <TabsContent value="trending" className="mt-0 space-y-4">
                          <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                            <div className="min-h-[200px]">
                              <TrendingTopics selectedLanguage={selectedLanguages[0]} userCity={user?.city} />
                            </div>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                            <div className="min-h-[150px]">
                              <DailyChallenges />
                            </div>
                          </div>
                        </TabsContent>

                        <TabsContent value="communities" className="mt-0 space-y-4">
                          <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                            <div className="min-h-[200px]">
                              <CommunitySidebar />
                            </div>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                            <div className="min-h-[150px]">
                              <RegionalLeaders />
                            </div>
                          </div>
                        </TabsContent>

                        <TabsContent value="events" className="mt-0">
                          <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                            <div className="min-h-[200px]">
                              <LocalEvents />
                            </div>
                          </div>
                        </TabsContent>

                        <TabsContent value="achievements" className="mt-0 space-y-4">
                          <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                            <div className="min-h-[150px]">
                              <UserAchievements />
                            </div>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                            <div className="min-h-[150px]">
                              <NotificationsPanel />
                            </div>
                          </div>
                        </TabsContent>
                      </Tabs>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="grid grid-cols-4 gap-3">
            <div className="bg-white rounded-lg p-3 text-center border">
              <div className="text-lg font-bold text-orange-600">7</div>
              <div className="text-xs text-gray-600">Day Streak</div>
            </div>
            <div className="bg-white rounded-lg p-3 text-center border">
              <div className="text-lg font-bold text-green-600">89</div>
              <div className="text-xs text-gray-600">Total Likes</div>
            </div>
            <div className="bg-white rounded-lg p-3 text-center border">
              <div className="text-lg font-bold text-blue-600">34</div>
              <div className="text-xs text-gray-600">Comments</div>
            </div>
            <div className="bg-white rounded-lg p-3 text-center border">
              <div className="text-lg font-bold text-purple-600">3</div>
              <div className="text-xs text-gray-600">Communities</div>
            </div>
          </div>

          <div className="space-y-4">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} onPostUpdate={handlePostUpdate} />
            ))}

            {filteredPosts.length === 0 && !isLoading && (
              <div className="text-center py-8 text-gray-500">
                <p>No posts found for the selected language filters.</p>
                <p className="text-sm mt-2">Try adjusting your language preferences.</p>
                <Button variant="ghost" size="sm" onClick={handleRefresh} className="mt-3 text-orange-600">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh feed
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Desktop layout (>= 1024px) */}
      <div className="hidden lg:block">
        <div className="grid grid-cols-4 gap-6 xl:gap-8">
          {/* Main content */}
          <div className="col-span-2">
            <div className="space-y-6">
              <PostCreation onPostCreated={handlePostCreated} />
              <LanguageFilter selectedLanguages={selectedLanguages} onLanguageChange={setSelectedLanguages} />

              <div className="space-y-4">
                {filteredPosts.map((post) => (
                  <PostCard key={post.id} post={post} onPostUpdate={handlePostUpdate} />
                ))}

                {filteredPosts.length === 0 && !isLoading && (
                  <div className="text-center py-8 text-gray-500">
                    <p>No posts found for the selected language filters.</p>
                    <p className="text-sm mt-2">Try adjusting your language preferences.</p>
                    <Button variant="ghost" size="sm" onClick={handleRefresh} className="mt-3 text-orange-600">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh feed
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Desktop sidebar */}
          <div className="col-span-2">
            <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2 pb-8">
              <div className="space-y-8">
                <div className="bg-white rounded-lg border shadow-sm">
                  <DailyChallenges />
                </div>

                <div className="bg-white rounded-lg border shadow-sm">
                  <NotificationsPanel />
                </div>

                <div className="bg-white rounded-lg border shadow-sm">
                  <UserAchievements />
                </div>

                <div className="bg-white rounded-lg border shadow-sm">
                  <TrendingTopics selectedLanguage={selectedLanguages[0]} userCity={user?.city} />
                </div>

                <div className="bg-white rounded-lg border shadow-sm">
                  <CommunitySidebar />
                </div>

                <div className="bg-white rounded-lg border shadow-sm">
                  <LocalEvents />
                </div>

                <div className="bg-white rounded-lg border shadow-sm">
                  <RegionalLeaders />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
