import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { admin } from "../middleware/adminMiddleware.js";
import {
  getAnnoncesEnAttente,
  getStats,
  getAllUsers,
  deleteUser
} from "../controllers/adminController.js";
import jwt from "jsonwebtoken";

const router = express.Router();
const SECRET = process.env.JWT_SECRET || "monSecretUltraSecurise";

// Route pour générer un token de test (optionnel pour dev)
router.post("/login", (req, res) => {
  const { username } = req.body;
  const payload = {
    id: "adminTestId",
    username,
    role: "admin"
  };
  const token = jwt.sign(payload, SECRET, { expiresIn: "1h" });
  res.json({ token });
});

// Routes protégées pour admin
router.get("/annonces-en-attente", protect, admin, getAnnoncesEnAttente);
router.get("/stats", protect, admin, getStats);
router.get("/users", protect, admin, getAllUsers);
router.delete("/users/:id", protect, admin, deleteUser);

export default router;
