import express from "express";
import Partner from "../../models/Partner.js";
import { protect, adminProtect } from "../../middleware/authMiddleware.js";

const router = express.Router();

// GET /api/admin/partners
router.get("/", protect, adminProtect, async (req, res) => {
  try {
    const partners = await Partner.find();
    res.json(partners);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

export default router;
