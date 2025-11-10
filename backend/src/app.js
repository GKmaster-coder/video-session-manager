import express from "express";
import cors from "cors";
import liveSessionRoutes from "./routes/liveSession.routes.js";

const app = express();

// ✅ Proper CORS config
app.use(
  cors({
    origin: "*", // or specify your frontend: "http://localhost:5173"
     methods: ["GET", "POST", "OPTIONS"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true, limit: "20kb" }));

app.get("/", (req, res) => res.send("Live Session API is Running..."));

// ✅ Routes
app.use("/api/session", liveSessionRoutes);

export { app };
