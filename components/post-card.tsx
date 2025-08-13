"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Heart, MessageCircle, Share, MoreHorizontal } from "lucide-react"
import { LanguageTranslator } from "./language-translator"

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

interface PostCardProps {
  post: Post
  onPostUpdate?: (postId: string, updates: Partial<Post>) => void
}

const LANGUAGE_LABELS: Record<string, string> = {
  hindi: "हिंदी",
  english: "English",
  bengali: "বাংলা",
  tamil: "தமிழ்",
  marathi: "मराठी",
  gujarati: "ગુજરાતી",
  telugu: "తెలుగు",
  kannada: "ಕನ್ನಡ",
}

export function PostCard({ post, onPostUpdate }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked || false)
  const [likesCount, setLikesCount] = useState(post.likes)
  const [displayContent, setDisplayContent] = useState(post.content)
  const [displayLanguage, setDisplayLanguage] = useState(post.language)
  const [showOriginal, setShowOriginal] = useState(false)

  const handleLike = () => {
    const newIsLiked = !isLiked
    const newLikesCount = newIsLiked ? likesCount + 1 : likesCount - 1

    setIsLiked(newIsLiked)
    setLikesCount(newLikesCount)

    if (onPostUpdate) {
      onPostUpdate(post.id, {
        likes: newLikesCount,
        isLiked: newIsLiked,
      })
    }
  }

  const handleTranslation = (translatedText: string, targetLanguage: string) => {
    setDisplayContent(translatedText)
    setDisplayLanguage(targetLanguage)
    setShowOriginal(true)
  }

  const showOriginalPost = () => {
    setDisplayContent(post.content)
    setDisplayLanguage(post.language)
    setShowOriginal(false)
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    return date.toLocaleDateString()
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-3 sm:p-4">
        <div className="flex space-x-3">
          <Avatar className="h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0">
            {post.author.avatar ? (
              <img src={post.author.avatar || "/placeholder.svg"} alt={post.author.name} className="rounded-full" />
            ) : (
              <AvatarFallback className="bg-orange-100 text-orange-600">
                {post.author.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            )}
          </Avatar>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2 sm:mb-3">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate">
                  {post.author.name}
                  {post.author.isVerified && (
                    <span className="ml-1 text-sm text-blue-500">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-4 h-4"
                      >
                        <path d="M22.5 12c0 5.55-4.45 10-10 10s-10-4.45-10-10S6.45 2 12 2s10 4.45 10 10zm-11.5 2h-2v-2h2zm2.5-6h-2v-4h2zm-2.5 10h-2v-2h2z" />
                      </svg>
                    </span>
                  )}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 truncate">
                  {post.author.username} • {post.author.city} • {formatTimestamp(post.timestamp)}
                </p>
              </div>
              <Button variant="ghost" size="sm" className="flex-shrink-0 h-8 w-8 p-0 ml-2">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>

            <div className="mb-3 sm:mb-4">
              {showOriginal && (
                <div className="mb-3 p-2 sm:p-3 bg-blue-50 rounded-lg text-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <span className="text-blue-700 font-medium text-xs sm:text-sm">
                      Translated to {LANGUAGE_LABELS[displayLanguage]}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={showOriginalPost}
                      className="text-blue-600 hover:text-blue-700 text-xs h-auto p-1 self-start sm:self-auto"
                    >
                      Show original
                    </Button>
                  </div>
                </div>
              )}

              <p className="text-gray-900 leading-relaxed text-sm sm:text-base break-words">{displayContent}</p>

              {post.hashtags && (
                <div className="flex items-center gap-2 mt-2 sm:mt-3">
                  {post.hashtags.map((hashtag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {hashtag}
                    </Badge>
                  ))}
                </div>
              )}

              {post.location && (
                <div className="flex items-center gap-2 mt-2 sm:mt-3">
                  {post.location.city && <span>{post.location.city}</span>}
                  {post.location.state && <span>{post.location.state}</span>}
                </div>
              )}

              <div className="flex items-center gap-2 mt-2 sm:mt-3">
                {post.language !== "english" && (
                  <Badge variant="outline" className="text-xs">
                    {LANGUAGE_LABELS[post.language]}
                  </Badge>
                )}
              </div>

              <div className="mt-2 sm:mt-3">
                <LanguageTranslator
                  text={post.content}
                  originalLanguage={post.language}
                  onTranslate={handleTranslation}
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLike}
                className={`flex items-center space-x-2 h-9 px-3 sm:h-8 sm:px-2 ${
                  isLiked ? "text-red-600 hover:text-red-700" : "text-gray-600 hover:text-red-600"
                }`}
              >
                <Heart className={`h-4 w-4 sm:h-4 sm:w-4 ${isLiked ? "fill-current" : ""}`} />
                <span className="text-sm font-medium">{likesCount}</span>
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 h-9 px-3 sm:h-8 sm:px-2"
              >
                <MessageCircle className="h-4 w-4" />
                <span className="text-sm font-medium">{post.comments}</span>
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="flex items-center space-x-2 text-gray-600 hover:text-green-600 h-9 px-3 sm:h-8 sm:px-2"
              >
                <Share className="h-4 w-4" />
                <span className="text-sm font-medium">{post.shares}</span>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
