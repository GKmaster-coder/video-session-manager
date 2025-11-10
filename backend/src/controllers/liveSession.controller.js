// controllers/liveSession.controller.js
import { v4 as uuidv4 } from "uuid";
import LiveSession from "../models/liveSession.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const FRONTEND_BASE_URL = process.env.FRONTEND_BASE_URL || "http://localhost:5173";

export const createSession = asyncHandler(async (req, res) => {
  const unique_id = uuidv4();
  const userurl = `${FRONTEND_BASE_URL}/session/${unique_id}`;

  const session = await LiveSession.create({
    type: "admin",
    unique_id,
    userurl,
    is_active: true,
    attendees: [{ role: "admin" }],
  });

  if (!session) throw new ApiError(500, "Failed to create session");
  return res.status(201).json(new ApiResponse(201, session, "Session created successfully"));
});

export const getSession = asyncHandler(async (req, res) => {
  const { unique_id } = req.params;
  const session = await LiveSession.findOne({ unique_id, is_active: true });
  if (!session) throw new ApiError(404, "Session not found or expired");
  return res.status(200).json(new ApiResponse(200, session, "Session found"));
});

export const joinSessionAsStudent = asyncHandler(async (req, res) => {
  const { unique_id } = req.params;

  const existingSession = await LiveSession.findOne({ unique_id, is_active: true });
  if (!existingSession) throw new ApiError(404, "Session not found or expired");

  // Track attendee once per student IP/session if desired; here we just add a generic entry
  await LiveSession.updateOne(
    { _id: existingSession._id },
    { $addToSet: { attendees: { role: "student" } } }
  );

  const updated = await LiveSession.findById(existingSession._id);
  return res.status(200).json(new ApiResponse(200, updated, "Joined session successfully"));
});

export const getAllSessions = asyncHandler(async (_req, res) => {
  const sessions = await LiveSession.find({ is_active: true }).sort({ createdAt: -1 });
  return res.status(200).json(new ApiResponse(200, sessions, "Sessions retrieved successfully"));
});
