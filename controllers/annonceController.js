import Annonce, { WILAYAS, ETATS } from "../models/Annonce.js";

// Créer une annonce
export const createAnnonce = async (req, res) => {
  const { titre, description, type, prix = 0, localisation = "", etat = "Non précisé" } = req.body;

  if (localisation && !WILAYAS.includes(localisation)) {
    return res.status(400).json({ message: "Wilaya invalide." });
  }
  if (etat && !ETATS.includes(etat)) {
    return res.status(400).json({ message: "État invalide." });
  }

  try {
    const annonce = await Annonce.create({
      titre,
      description,
      type,
      prix,
      localisation,
      etat,
      user: req.user._id,
      status: "en attente",
      image: req.file ? `/uploads/${req.file.filename}` : ""
    });

    res.status(201).json(annonce);

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// GET annonces publiques avec filtre par wilaya
export const getAnnoncesPubliques = async (req, res) => {
  try {
    const { wilaya } = req.query;
    const filter = { status: "publiée" };

    if (wilaya) {
      if (!WILAYAS.includes(wilaya)) {
        return res.status(400).json({ message: "Wilaya invalide." });
      }
      filter.localisation = wilaya;
    }

    const annonces = await Annonce.find(filter).populate("user", "name email");
    res.json(annonces);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET mes annonces
export const getMesAnnonces = async (req, res) => {
  try {
    const annonces = await Annonce.find({ user: req.user._id }).populate("user", "name email");
    res.json(annonces);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE annonce
export const deleteAnnonce = async (req, res) => {
  try {
    const annonce = await Annonce.findById(req.params.id);

    if (!annonce) return res.status(404).json({ message: "Annonce non trouvée" });

    if (annonce.user.toString() !== req.user._id.toString() && !req.user.isAdmin)
      return res.status(403).json({ message: "Non autorisé" });

    await annonce.deleteOne();
    res.json({ message: "Annonce supprimée" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// MODIFIER annonce
export const updateAnnonce = async (req, res) => {
  try {
    const annonce = await Annonce.findById(req.params.id);

    if (!annonce) return res.status(404).json({ message: "Annonce non trouvée" });
    if (annonce.user.toString() !== req.user._id.toString() && !req.user.isAdmin)
      return res.status(403).json({ message: "Non autorisé" });

    const { titre, description, type, prix, localisation, etat } = req.body;

    if (localisation && !WILAYAS.includes(localisation)) {
      return res.status(400).json({ message: "Wilaya invalide." });
    }
    if (etat && !ETATS.includes(etat)) {
      return res.status(400).json({ message: "État invalide." });
    }

    annonce.titre = titre || annonce.titre;
    annonce.description = description || annonce.description;
    annonce.type = type || annonce.type;
    annonce.prix = prix || annonce.prix;
    annonce.localisation = localisation || annonce.localisation;
    annonce.etat = etat || annonce.etat; // ✅ mise à jour du champ etat

    if (req.file) annonce.image = `/uploads/${req.file.filename}`;

    await annonce.save();
    res.json(annonce);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADMIN : Modifier statut
export const updateAnnonceStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const annonce = await Annonce.findById(req.params.id);

    if (!annonce) return res.status(404).json({ message: "Annonce non trouvée" });

    annonce.status = status;
    await annonce.save();

    res.json(annonce);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
