"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "./auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface PostCreationProps {
  onPostCreated?: (post: any) => void
}

export function PostCreation({ onPostCreated }: PostCreationProps) {
  const { user } = useAuth()
  const [content, setContent] = useState("")
  const [language, setLanguage] = useState(user?.language || "english")
  const [isPosting, setIsPosting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return

    setIsPosting(true)

    try {
      const response = await fetch("/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          content,
          language,
          location: {
            city: user?.city,
            state: user?.state,
          },
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to create post")
      }

      setContent("")

      // Notify parent component about new post
      if (onPostCreated) {
        onPostCreated(data.post)
      }
    } catch (error) {
      console.error("Error creating post:", error)
      alert("Failed to create post. Please try again.")
    } finally {
      setIsPosting(false)
    }
  }

  if (!user) return null

  return (
    <Card className="mb-4 sm:mb-6">
      <CardContent className="p-4 sm:p-5 md:p-6">
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
            <Avatar className="h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0 self-start">
              <AvatarFallback className="bg-orange-100 text-orange-600">
                {user.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 space-y-4 sm:space-y-5 min-w-0">
              <Textarea
                placeholder="What's on your mind? Share your thoughts..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[80px] sm:min-h-[100px] resize-none border-0 p-0 focus-visible:ring-0 text-base sm:text-lg placeholder:text-gray-500"
                maxLength={280}
              />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-5">
                <div className="flex items-center justify-between sm:justify-start sm:space-x-5 min-w-0">
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger className="w-36 sm:w-40 h-10 flex-shrink-0">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hindi">हिंदी</SelectItem>
                      <SelectItem value="english">English</SelectItem>
                      <SelectItem value="bengali">বাংলা</SelectItem>
                      <SelectItem value="tamil">தமிழ்</SelectItem>
                      <SelectItem value="marathi">मराठी</SelectItem>
                    </SelectContent>
                  </Select>

                  <span className="text-sm text-gray-500 font-medium flex-shrink-0">{content.length}/280</span>
                </div>

                <div className="w-full sm:w-auto">
                  <Button
                    type="submit"
                    disabled={!content.trim() || isPosting}
                    className="bg-orange-600 hover:bg-orange-700 h-10 px-8 sm:px-6 font-medium w-full sm:w-auto min-w-0"
                  >
                    {isPosting ? "Posting..." : "Post"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
