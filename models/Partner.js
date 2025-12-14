import mongoose from "mongoose";

const partnerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    desc: { type: String, trim: true },
    logo: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Partner", partnerSchema);
