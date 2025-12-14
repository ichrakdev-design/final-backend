import express from "express";
import {
  createAnnonce,
  getAnnoncesPubliques,
  getMesAnnonces,
  deleteAnnonce,
  updateAnnonce,
  updateAnnonceStatus
} from "../controllers/annonceController.js";
import { protect } from "../middleware/authMiddleware.js";
import { admin } from "../middleware/adminMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/", protect, upload.single("photo"), createAnnonce);
router.get("/", getAnnoncesPubliques);
router.get("/mes-annonces", protect, getMesAnnonces);
router.delete("/:id", protect, deleteAnnonce);
router.patch("/:id", protect, upload.single("photo"), updateAnnonce);
router.patch("/:id/admin", protect, admin, updateAnnonceStatus);

export default router;
