import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// Générer token JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// --------------------
// REGISTER
// --------------------
export const registerUser = async (req, res) => {
  const { name, email, password, donDealPassword } = req.body;

  try {
    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ message: "Email déjà utilisé" });

    const user = await User.create({ name, email, password, donDealPassword });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --------------------
// LOGIN (mot de passe normal ou Don&Deal)
// --------------------
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Email incorrect" });

    // Vérifier password ou donDealPassword
    const isMatch =
      (user.password && (await bcrypt.compare(password, user.password))) ||
      (user.donDealPassword &&
        (await bcrypt.compare(password, user.donDealPassword)));

    if (!isMatch) return res.status(401).json({ message: "Mot de passe incorrect" });

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};
