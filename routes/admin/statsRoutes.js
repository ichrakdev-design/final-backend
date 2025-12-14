import express from "express";
import Annonce from "../../models/Annonce.js";
import User from "../../models/User.js";
import Partner from "../../models/Partner.js";
import { protect, adminProtect } from "../../middleware/authMiddleware.js";

const router = express.Router();

// GET /api/admin/stats
router.get("/", protect, adminProtect, async (req, res) => {
  try {
    const dons = await Annonce.countDocuments({ categorie: "don" });
    const ventes = await Annonce.countDocuments({ categorie: "vente" });
    const utilisateurs = await User.countDocuments({ role: "user" });
    const partenaires = await Partner.countDocuments();

    res.json({ dons, ventes, utilisateurs, partenaires });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

export default router;
