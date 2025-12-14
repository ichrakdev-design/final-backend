import mongoose from "mongoose";

export const WILAYAS = [
  "Adrar","Chlef","Laghouat","Oum El Bouaghi","Batna","Béjaïa","Biskra","Béchar",
  "Blida","Bouira","Tamanrasset","Tébessa","Tlemcen","Tiaret","Tizi Ouzou","Alger",
  "Djelfa","Jijel","Sétif","Saïda","Skikda","Sidi Bel Abbès","Annaba","Guelma",
  "Constantine","Médéa","Mostaganem","M'Sila","Mascara","Ouargla","Oran","El Bayadh",
  "Illizi","Bordj Bou Arreridj","Boumerdès","El Tarf","Tindouf","Tissemsilt","El Oued",
  "Khenchela","Souk Ahras","Tipaza","Mila","Aïn Defla","Naâma","Aïn Témouchent","Ghardaïa",
  "Relizane","Timimoun","Bordj Badji Mokhtar","Ouled Djellal","Béni Abbès","In Salah","In Guezzam","Touggourt"
];

const ETATS = ["Neuf", "Occasion", "Bon état", "Très bon état", "Non précisé"];

const annonceSchema = mongoose.Schema(
  {
    titre: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    type: { type: String, enum: ["don", "vente"], default: "don" },
    status: { type: String, enum: ["en attente", "publiée", "refusée"], default: "en attente" },
    etat: { type: String, enum: ETATS, default: "Non précisé" }, // ✅ Champ etat
    image: { type: String, required: false },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    prix: { type: Number, default: 0 },
    localisation: { type: String, enum: WILAYAS, default: "" },
  },
  { timestamps: true }
);

const Annonce = mongoose.model("Annonce", annonceSchema);
export default Annonce;
export { ETATS };
