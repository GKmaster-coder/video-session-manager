// models/liveSession.model.js
import mongoose from "mongoose";

const attendeeSchema = new mongoose.Schema(
  {
    role: { type: String, enum: ["student", "admin"], required: true },
    joinedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const liveSessionSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["admin"], required: true }, // only the admin creator doc
    unique_id: { type: String, required: true, unique: true, index: true },
    userurl: { type: String, required: true },
    is_active: { type: Boolean, default: true },
    attendees: { type: [attendeeSchema], default: [] },
  },
  { timestamps: true }
);

// Ensure indexes are built on startup
liveSessionSchema.index({ unique_id: 1 }, { unique: true });

const LiveSession = mongoose.model("LiveSession", liveSessionSchema);
export default LiveSession;
