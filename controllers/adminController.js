import Annonce from "../models/Annonce.js";
import User from "../models/User.js";
import Partner from "../models/Partner.js";

// --------------------
// Annonces en attente
// --------------------
export const getAnnoncesEnAttente = async (req, res) => {
  try {
    const annonces = await Annonce.find({ status: "en attente" })
      .populate("user", "name email");
    res.json(annonces);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// --------------------
// Statistiques dynamiques
// --------------------
export const getStats = async (req, res) => {
  try {
    const totalDons = await Annonce.countDocuments({ type: "don" });
    const totalVentes = await Annonce.countDocuments({ type: "vente" });
    const totalUsers = await User.countDocuments();
    const totalPartners = await Partner.countDocuments();

    res.json({
      totalDons,
      totalVentes,
      totalUsers,
      totalPartners,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// --------------------
// Gestion des utilisateurs
// --------------------

// Récupérer tous les utilisateurs (sans mot de passe)
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Supprimer un utilisateur
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    // Interdire la suppression d'un admin
    if (user.isAdmin) {
      return res.status(403).json({ message: "Impossible de supprimer un admin" });
    }

    // Interdire à l'admin connecté de se supprimer lui-même
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(403).json({ message: "Vous ne pouvez pas vous supprimer vous-même" });
    }

    // Supprimer l'utilisateur
    await user.deleteOne();

    res.status(200).json({ message: "Utilisateur supprimé avec succès" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};
