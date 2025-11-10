// routes/liveSession.routes.js
import express from "express";
import {
  createSession,
  getSession,
  joinSessionAsStudent,
  getAllSessions,
} from "../controllers/liveSession.controller.js";

const router = express.Router();

router.post("/create", createSession);
router.get("/all", getAllSessions);
router.get("/:unique_id", getSession);
router.post("/:unique_id/join", joinSessionAsStudent);

export default router;
