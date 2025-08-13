import connectDB from "@/lib/mongodb"
import User from "@/models/User"
import Post from "@/models/Post"
import Notification from "@/models/Notification"
import { verifyToken } from "@/lib/auth"
import { NextResponse } from "next/server"
import { cookies } from "next/headers"

// Achievement definitions
const ACHIEVEMENTS = [
  {
    id: "first_post",
    title: "First Post",
    description: "Share your first post",
    icon: "✍️",
    category: "content",
    rarity: "common",
    condition: (stats) => stats.totalPosts >= 1,
    maxProgress: 1,
  },
  {
    id: "community_builder",
    title: "Community Builder",
    description: "Join 3 communities",
    icon: "🏘️",
    category: "community",
    rarity: "rare",
    condition: (stats) => stats.communitiesJoined >= 3,
    maxProgress: 3,
  },
  {
    id: "popular_voice",
    title: "Popular Voice",
    description: "Get 100 likes on your posts",
    icon: "❤️",
    category: "engagement",
    rarity: "epic",
    condition: (stats) => stats.totalLikes >= 100,
    maxProgress: 100,
  },
  {
    id: "week_warrior",
    title: "Week Warrior",
    description: "Post for 7 consecutive days",
    icon: "🔥",
    category: "engagement",
    rarity: "rare",
    condition: (stats) => stats.streakDays >= 7,
    maxProgress: 7,
  },
  {
    id: "conversation_starter",
    title: "Conversation Starter",
    description: "Receive 50 comments",
    icon: "💬",
    category: "social",
    rarity: "rare",
    condition: (stats) => stats.totalComments >= 50,
    maxProgress: 50,
  },
  {
    id: "regional_leader",
    title: "Regional Leader",
    description: "Get 100 followers",
    icon: "👑",
    category: "social",
    rarity: "legendary",
    condition: (stats) => stats.followersCount >= 100,
    maxProgress: 100,
  },
]

export async function GET() {
  try {
    await connectDB()

    const cookieStore = cookies()
    const token = cookieStore.get("token")?.value

    if (!token) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    // Get user with achievements
    const user = await User.findById(decoded.userId).select("achievements stats")

    // Calculate user stats
    const userPosts = await Post.find({ author: decoded.userId })
    const totalLikes = userPosts.reduce((sum, post) => sum + post.engagement.likes, 0)
    const totalComments = userPosts.reduce((sum, post) => sum + post.engagement.comments, 0)

    const userStats = {
      totalPosts: user.stats.posts,
      totalLikes: totalLikes,
      totalComments: totalComments,
      communitiesJoined: user.communities?.length || 0,
      followersCount: user.stats.followers,
      streakDays: 7, // TODO: Calculate actual streak
    }

    // Check for new achievements
    const unlockedAchievementIds = user.achievements.map((a) => a.type)
    const newAchievements = []

    for (const achievement of ACHIEVEMENTS) {
      if (!unlockedAchievementIds.includes(achievement.id) && achievement.condition(userStats)) {
        // Unlock new achievement
        const newAchievement = {
          type: achievement.id,
          title: achievement.title,
          description: achievement.description,
          icon: achievement.icon,
          unlockedAt: new Date(),
        }

        user.achievements.push(newAchievement)
        newAchievements.push(newAchievement)

        // Create notification
        await Notification.create({
          recipient: decoded.userId,
          type: "achievement",
          title: "Achievement Unlocked!",
          message: `You've earned the '${achievement.title}' badge`,
          data: { achievementType: achievement.id },
        })
      }
    }

    if (newAchievements.length > 0) {
      await user.save()
    }

    // Format achievements for response
    const formattedAchievements = ACHIEVEMENTS.map((achievement) => {
      const userAchievement = user.achievements.find((a) => a.type === achievement.id)
      const isUnlocked = !!userAchievement

      let progress = 0
      switch (achievement.id) {
        case "first_post":
          progress = Math.min(userStats.totalPosts, 1)
          break
        case "community_builder":
          progress = Math.min(userStats.communitiesJoined, 3)
          break
        case "popular_voice":
          progress = Math.min(userStats.totalLikes, 100)
          break
        case "week_warrior":
          progress = Math.min(userStats.streakDays, 7)
          break
        case "conversation_starter":
          progress = Math.min(userStats.totalComments, 50)
          break
        case "regional_leader":
          progress = Math.min(userStats.followersCount, 100)
          break
      }

      return {
        id: achievement.id,
        title: achievement.title,
        description: achievement.description,
        icon: achievement.icon,
        category: achievement.category,
        rarity: achievement.rarity,
        isUnlocked,
        progress,
        maxProgress: achievement.maxProgress,
        unlockedAt: userAchievement?.unlockedAt || null,
      }
    })

    return NextResponse.json({
      achievements: formattedAchievements,
      userStats,
      newAchievements: newAchievements.length,
    })
  } catch (error) {
    console.error("Get achievements error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
