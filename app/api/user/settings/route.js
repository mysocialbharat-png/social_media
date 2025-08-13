import connectDB from "@/lib/mongodb"
import User from "@/models/User"
import { verifyToken } from "@/lib/auth"
import { NextResponse } from "next/server"
import { cookies } from "next/headers"

// GET - Fetch user settings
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

    const user = await User.findById(decoded.userId).select("-password")
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json({
      settings: {
        preferences: user.preferences,
        location: user.location,
        bio: user.bio,
        avatar: user.avatar,
      },
    })
  } catch (error) {
    console.error("Get settings error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// PUT - Update user settings
export async function PUT(request) {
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

    const { preferences, location, bio, avatar } = await request.json()

    const updateData = {}

    if (preferences) {
      if (preferences.language) updateData["preferences.language"] = preferences.language
      if (preferences.theme) updateData["preferences.theme"] = preferences.theme
      if (preferences.notifications) {
        Object.keys(preferences.notifications).forEach((key) => {
          updateData[`preferences.notifications.${key}`] = preferences.notifications[key]
        })
      }
      if (preferences.privacy) {
        Object.keys(preferences.privacy).forEach((key) => {
          updateData[`preferences.privacy.${key}`] = preferences.privacy[key]
        })
      }
    }

    if (location) {
      if (location.city) updateData["location.city"] = location.city
      if (location.state) updateData["location.state"] = location.state
      if (location.country) updateData["location.country"] = location.country
    }

    if (bio !== undefined) updateData.bio = bio
    if (avatar !== undefined) updateData.avatar = avatar

    const updatedUser = await User.findByIdAndUpdate(decoded.userId, updateData, {
      new: true,
      runValidators: true,
    }).select("-password")

    return NextResponse.json({
      message: "Settings updated successfully",
      settings: {
        preferences: updatedUser.preferences,
        location: updatedUser.location,
        bio: updatedUser.bio,
        avatar: updatedUser.avatar,
      },
    })
  } catch (error) {
    console.error("Update settings error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
