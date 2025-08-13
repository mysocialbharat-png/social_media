import connectDB from "@/lib/mongodb"
import User from "@/models/User"
import { verifyToken, hashPassword } from "@/lib/auth"
import { NextResponse } from "next/server"
import { cookies } from "next/headers"

// PUT - Update user profile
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

    const { name, email, phone, currentPassword, newPassword } = await request.json()

    const user = await User.findById(decoded.userId)
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const updateData = {}

    // Update basic info
    if (name && name !== user.name) {
      updateData.name = name.trim()
    }

    if (email && email !== user.email) {
      // Check if email is already taken
      const existingUser = await User.findOne({ email: email.toLowerCase(), _id: { $ne: decoded.userId } })
      if (existingUser) {
        return NextResponse.json({ error: "Email already in use" }, { status: 400 })
      }
      updateData.email = email.toLowerCase()
    }

    if (phone !== undefined) {
      updateData.phone = phone
    }

    // Update password if provided
    if (currentPassword && newPassword) {
      const bcrypt = require("bcryptjs")
      const isValidPassword = await bcrypt.compare(currentPassword, user.password)
      if (!isValidPassword) {
        return NextResponse.json({ error: "Current password is incorrect" }, { status: 400 })
      }

      if (newPassword.length < 6) {
        return NextResponse.json({ error: "New password must be at least 6 characters" }, { status: 400 })
      }

      updateData.password = await hashPassword(newPassword)
    }

    const updatedUser = await User.findByIdAndUpdate(decoded.userId, updateData, {
      new: true,
      runValidators: true,
    }).select("-password")

    return NextResponse.json({
      message: "Profile updated successfully",
      user: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        username: updatedUser.username,
        phone: updatedUser.phone,
      },
    })
  } catch (error) {
    console.error("Update profile error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
