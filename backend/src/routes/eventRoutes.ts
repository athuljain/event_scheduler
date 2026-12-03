
import express from "express";

import {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} from "../controllers/eventController";

import { protect } from "../middleware/authMiddleware";
import upload from "../middleware/uploadMiddleware";

const router = express.Router();

// Public routes
router.get("/", getEvents);
router.get("/:id", getEventById);

// Admin protected routes
router.post("/", protect, upload.single("image"), createEvent);

router.put(
  "/:id",
  protect,
  upload.single("image"),
  updateEvent
);

router.delete("/:id", protect, deleteEvent);

export default router;
