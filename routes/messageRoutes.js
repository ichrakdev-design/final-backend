import express from "express";
import { sendMessage, getMessagesForAnnonce } from "../controllers/messageController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, sendMessage);
router.get("/annonce/:annonceId", protect, getMessagesForAnnonce);

export default router;
