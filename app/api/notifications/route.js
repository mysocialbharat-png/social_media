import connectDB from "@/lib/mongodb"
import Notification from "@/models/Notification"
import { verifyToken } from "@/lib/auth"
import { NextResponse } from "next/server"
import { cookies } from "next/headers"

// GET - Fetch user notifications
export async function GET(request) {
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

    const { searchParams } = new URL(request.url)
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "20")
    const unreadOnly = searchParams.get("unreadOnly") === "true"

    const skip = (page - 1) * limit

    // Build query
    const query = { recipient: decoded.userId }
    if (unreadOnly) {
      query.isRead = false
    }

    const notifications = await Notification.find(query)
      .populate("sender", "name username avatar")
      .populate("data.postId", "content")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean()

    // Get unread count
    const unreadCount = await Notification.countDocuments({
      recipient: decoded.userId,
      isRead: false,
    })

    // Format notifications
    const formattedNotifications = notifications.map((notification) => ({
      id: notification._id,
      type: notification.type,
      title: notification.title,
      message: notification.message,
      timestamp: notification.createdAt,
      isRead: notification.isRead,
      priority: notification.priority,
      actionUser: notification.sender
        ? {
            name: notification.sender.name,
            username: notification.sender.username,
            avatar: notification.sender.avatar,
          }
        : null,
      relatedContent: notification.data?.postId?.content || notification.data?.url || null,
    }))

    return NextResponse.json({
      notifications: formattedNotifications,
      unreadCount,
      hasMore: notifications.length === limit,
    })
  } catch (error) {
    console.error("Fetch notifications error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
