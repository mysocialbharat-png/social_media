import connectDB from "@/lib/mongodb"
import Post from "@/models/Post"
import User from "@/models/User"
import Notification from "@/models/Notification"
import { verifyToken } from "@/lib/auth"
import { NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function POST(request, { params }) {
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

    const postId = params.id
    const userId = decoded.userId

    const post = await Post.findById(postId)
    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 })
    }

    const isLiked = post.likedBy.includes(userId)

    if (isLiked) {
      // Unlike
      await Post.findByIdAndUpdate(postId, {
        $pull: { likedBy: userId },
        $inc: { "engagement.likes": -1 },
      })
    } else {
      // Like
      await Post.findByIdAndUpdate(postId, {
        $addToSet: { likedBy: userId },
        $inc: { "engagement.likes": 1 },
      })

      // Create notification if not liking own post
      if (post.author.toString() !== userId) {
        const user = await User.findById(userId).select("name username")
        await Notification.create({
          recipient: post.author,
          sender: userId,
          type: "like",
          title: "New Like",
          message: `${user.name} liked your post`,
          data: { postId },
        })
      }
    }

    const updatedPost = await Post.findById(postId)

    return NextResponse.json({
      isLiked: !isLiked,
      likes: updatedPost.engagement.likes,
    })
  } catch (error) {
    console.error("Like post error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
