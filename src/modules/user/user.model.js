import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const mobileRegex = /^[6-9]\d{9}$/;

const userSchema = new mongoose.Schema({
  googleId: { type: String, unique: true, sparse: true },
  provider: { type: String, default: "google" },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  birthdate: { type: Date, required: true },
  mobile: {
    type: String,
    required: true,
    validate: {
      validator: (v) => mobileRegex.test(v),
      message: "Enter Valid Indian mobile number",
    },
  },
  gender: {
    type: String,
    required: true,
    // enum: ["Male", "Female", "Other"], // restricts allowed values
  },
});

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

const User = mongoose.model("User", userSchema);

export default User;
