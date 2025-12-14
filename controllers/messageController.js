import Message from "../models/Message.js";

// Envoyer un message
export const sendMessage = async (req, res) => {
  try {
    const { receiver, annonce, content } = req.body;
    const message = await Message.create({
      sender: req.user._id,
      receiver,
      annonce,
      content,
    });
    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer les messages d’un utilisateur pour une annonce
export const getMessagesForAnnonce = async (req, res) => {
  try {
    const { annonceId } = req.params;
    const messages = await Message.find({ annonce: annonceId })
      .populate("sender", "nom email")
      .populate("receiver", "nom email")
      .sort({ createdAt: 1 });
    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
