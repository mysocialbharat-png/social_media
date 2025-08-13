import mongoose from "mongoose"

const PostSchema = new mongoose.Schema(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    content: {
      type: String,
      required: true,
      maxLength: 280,
    },
    language: {
      type: String,
      required: true,
      default: "Hindi",
    },
    location: {
      city: String,
      state: String,
      coordinates: {
        lat: Number,
        lng: Number,
      },
    },
    media: [
      {
        type: { type: String, enum: ["image", "video"] },
        url: String,
        alt: String,
      },
    ],
    hashtags: [String],
    mentions: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    engagement: {
      likes: { type: Number, default: 0 },
      comments: { type: Number, default: 0 },
      shares: { type: Number, default: 0 },
      views: { type: Number, default: 0 },
    },
    likedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    isPromoted: { type: Boolean, default: false },
    visibility: {
      type: String,
      default: "public",
      enum: ["public", "followers", "private"],
    },
  },
  {
    timestamps: true,
  },
)

// Index for efficient queries
PostSchema.index({ author: 1, createdAt: -1 })
PostSchema.index({ hashtags: 1 })
PostSchema.index({ "location.state": 1 })

export default mongoose.models.Post || mongoose.model("Post", PostSchema)
