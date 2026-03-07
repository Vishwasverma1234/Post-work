import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { sendMessage, getMessages, getAllMessages } from "../controllers/messageController.js";

const router = express.Router();
router.post("/", protect, sendMessage);
router.get("/all", protect, getAllMessages); // community feed
router.get("/:id", protect, getMessages);
export default router;