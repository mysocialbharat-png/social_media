import mongoose from "mongoose"

const NotificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    type: {
      type: String,
      required: true,
      enum: ["like", "comment", "follow", "mention", "community_invite", "achievement", "system"],
    },
    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    data: {
      postId: { type: mongoose.Schema.Types.ObjectId, ref: "Post" },
      communityId: { type: mongoose.Schema.Types.ObjectId, ref: "Community" },
      achievementType: String,
      url: String,
    },
    isRead: {
      type: Boolean,
      default: false,
    },
    priority: {
      type: String,
      default: "normal",
      enum: ["low", "normal", "high"],
    },
  },
  {
    timestamps: true,
  },
)

// Index for efficient queries
NotificationSchema.index({ recipient: 1, createdAt: -1 })
NotificationSchema.index({ recipient: 1, isRead: 1 })

export default mongoose.models.Notification || mongoose.model("Notification", NotificationSchema)
