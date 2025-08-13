import mongoose from "mongoose"

const CommunitySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      maxLength: 500,
    },
    type: {
      type: String,
      required: true,
      enum: ["regional", "interest", "professional"],
    },
    region: {
      state: String,
      city: String,
    },
    category: {
      type: String,
      required: true,
    },
    avatar: String,
    banner: String,
    members: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        role: { type: String, default: "member", enum: ["admin", "moderator", "member"] },
        joinedAt: { type: Date, default: Date.now },
      },
    ],
    stats: {
      memberCount: { type: Number, default: 0 },
      postCount: { type: Number, default: 0 },
    },
    settings: {
      isPrivate: { type: Boolean, default: false },
      requireApproval: { type: Boolean, default: false },
      allowPosting: { type: String, default: "all", enum: ["all", "moderators", "admins"] },
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  {
    timestamps: true,
  },
)

export default mongoose.models.Community || mongoose.model("Community", CommunitySchema)
