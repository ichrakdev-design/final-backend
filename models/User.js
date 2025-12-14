import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    donDealPassword: { type: String }, // mot de passe Don&Deal
    isAdmin: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Hash password et donDealPassword
userSchema.pre("save", async function (next) {
  if (!this.isModified("password") && !this.isModified("donDealPassword")) return next();

  if (this.isModified("password")) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }

  if (this.isModified("donDealPassword") && this.donDealPassword) {
    const salt = await bcrypt.genSalt(10);
    this.donDealPassword = await bcrypt.hash(this.donDealPassword, salt);
  }

  next();
});

// Vérification mot de passe normal
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Vérification mot de passe Don&Deal
userSchema.methods.matchDonDealPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.donDealPassword);
};

const User = mongoose.model("User", userSchema);

export default User;
