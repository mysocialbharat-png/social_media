import connectDB from "@/lib/mongodb"
import Post from "@/models/Post"
import User from "@/models/User"
import { verifyToken } from "@/lib/auth"
import { NextResponse } from "next/server"
import { cookies } from "next/headers"

// GET - Fetch posts for feed
export async function GET(request) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "10")
    const languages = searchParams.get("languages")?.split(",") || []
    const city = searchParams.get("city")

    const skip = (page - 1) * limit

    // Build query
    const query = {}
    if (languages.length > 0) {
      query.language = { $in: languages }
    }
    if (city) {
      query["location.city"] = city
    }

    const posts = await Post.find(query)
      .populate("author", "name username location avatar isVerified")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean()

    // Format posts for frontend
    const formattedPosts = posts.map((post) => ({
      id: post._id,
      content: post.content,
      language: post.language,
      author: {
        id: post.author._id,
        name: post.author.name,
        username: post.author.username,
        city: post.author.location?.city || "",
        avatar: post.author.avatar,
        isVerified: post.author.isVerified,
      },
      timestamp: post.createdAt,
      likes: post.engagement.likes,
      comments: post.engagement.comments,
      shares: post.engagement.shares,
      hashtags: post.hashtags,
      location: post.location,
    }))

    return NextResponse.json({ posts: formattedPosts }, { status: 200 })
  } catch (error) {
    console.error("Fetch posts error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// POST - Create new post
export async function POST(request) {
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

    const { content, language, location } = await request.json()

    if (!content || !content.trim()) {
      return NextResponse.json({ error: "Content is required" }, { status: 400 })
    }

    if (content.length > 280) {
      return NextResponse.json({ error: "Content too long" }, { status: 400 })
    }

    // Extract hashtags
    const hashtags = content.match(/#[\w\u0900-\u097F]+/g) || []

    // Create post
    const post = await Post.create({
      author: decoded.userId,
      content: content.trim(),
      language: language || "Hindi",
      location: location || {},
      hashtags: hashtags.map((tag) => tag.toLowerCase()),
    })

    // Update user's post count
    await User.findByIdAndUpdate(decoded.userId, { $inc: { "stats.posts": 1 } })

    // Populate author info
    await post.populate("author", "name username location avatar isVerified")

    // Format response
    const formattedPost = {
      id: post._id,
      content: post.content,
      language: post.language,
      author: {
        id: post.author._id,
        name: post.author.name,
        username: post.author.username,
        city: post.author.location?.city || "",
        avatar: post.author.avatar,
        isVerified: post.author.isVerified,
      },
      timestamp: post.createdAt,
      likes: post.engagement.likes,
      comments: post.engagement.comments,
      shares: post.engagement.shares,
      hashtags: post.hashtags,
      location: post.location,
    }

    return NextResponse.json({ post: formattedPost }, { status: 201 })
  } catch (error) {
    console.error("Create post error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
