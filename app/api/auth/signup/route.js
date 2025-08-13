import connectDB from "@/lib/mongodb"
import User from "@/models/User"
import { hashPassword, generateToken } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function POST(request) {
  try {
    console.log("Starting signup process...")

    await connectDB()
    console.log("Database connected successfully")

    const { name, email, password, language, city, state } = await request.json()
    console.log("Received data:", { name, email, language, city, state, passwordLength: password?.length })

    // Validate required fields
    if (!name || !email || !password) {
      console.log("Missing required fields:", { name: !!name, email: !!email, password: !!password })
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Check if user already exists
    console.log("Checking if user exists...")
    const existingUser = await User.findOne({ email: email.toLowerCase() })
    if (existingUser) {
      console.log("User already exists:", email)
      return NextResponse.json({ error: "User already exists" }, { status: 400 })
    }

    // Generate username from email
    const username = email.split("@")[0] + Math.random().toString(36).substr(2, 4)
    console.log("Generated username:", username)

    // Hash password
    console.log("Hashing password...")
    const hashedPassword = await hashPassword(password)
    console.log("Password hashed successfully")

    // Create user
    console.log("Creating user...")
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      username,
      preferences: {
        language: language || "Hindi",
      },
      location: {
        city: city || "",
        state: state || "",
        country: "India",
      },
    })
    console.log("User created successfully:", user._id)

    // Generate token
    console.log("Generating token...")
    const token = generateToken(user._id)
    console.log("Token generated successfully")

    // Return user data (without password)
    const userData = {
      id: user._id,
      name: user.name,
      email: user.email,
      username: user.username,
      language: user.preferences.language,
      city: user.location.city,
      state: user.location.state,
      avatar: user.avatar,
    }

    const response = NextResponse.json({ user: userData }, { status: 201 })

    // Set HTTP-only cookie
    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    })

    console.log("Signup completed successfully")
    return response
  } catch (error) {
    console.error("Signup error details:", error)
    console.error("Error message:", error.message)
    console.error("Error stack:", error.stack)
    return NextResponse.json({ error: "Internal server error: " + error.message }, { status: 500 })
  }
}
