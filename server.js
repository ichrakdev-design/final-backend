// modifié
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";

import annonceRoutes from "./routes/annonceRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/annonces", annonceRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes); // ajouté

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Erreur serveur" });
});

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connecté");
    app.listen(PORT, () => console.log(`Serveur lancé sur ${PORT}`));
  })
  .catch(err => console.error("Erreur MongoDB :", err));
