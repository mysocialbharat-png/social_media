import mongoose from "mongoose"

const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    bio: {
      type: String,
      default: "",
      maxLength: 160,
    },
    location: {
      city: String,
      state: String,
      country: { type: String, default: "India" },
    },
    avatar: {
      type: String,
      default: "",
    },
    preferences: {
      language: { type: String, default: "Hindi" },
      theme: { type: String, default: "light", enum: ["light", "dark"] },
      notifications: {
        email: { type: Boolean, default: true },
        push: { type: Boolean, default: true },
        likes: { type: Boolean, default: true },
        comments: { type: Boolean, default: true },
        follows: { type: Boolean, default: true },
      },
      privacy: {
        profileVisibility: { type: String, default: "public", enum: ["public", "private"] },
        showLocation: { type: Boolean, default: true },
        allowMessages: { type: String, default: "everyone", enum: ["everyone", "followers", "none"] },
      },
    },
    stats: {
      followers: { type: Number, default: 0 },
      following: { type: Number, default: 0 },
      posts: { type: Number, default: 0 },
      likes: { type: Number, default: 0 },
    },
    achievements: [
      {
        type: { type: String, required: true },
        title: { type: String, required: true },
        description: String,
        icon: String,
        unlockedAt: { type: Date, default: Date.now },
      },
    ],
    communities: [{ type: mongoose.Schema.Types.ObjectId, ref: "Community" }],
    isVerified: { type: Boolean, default: false },
    joinedAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  },
)

export default mongoose.models.User || mongoose.model("User", UserSchema)
