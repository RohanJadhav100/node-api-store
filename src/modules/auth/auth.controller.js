import { OAuth2Client } from "google-auth-library";
import User from "../user/user.model.js";
import dotenv from "dotenv";
dotenv.config();

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const googleAuth = async (req, res) => {
  try {
    const { credential } = req.body; // Frontend se id_token ya credential aayega
    if (!credential)
      return res.status(400).json({ message: "No credential found" });
    // Google se token verify karo
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    // payload: contains sub(googleId), email, name, picture, etc.

    // DB me check karo ya naya user register karo
    let user = await User.findOne({ googleId: payload.sub });

    if (!user) {
      user = await User.create({
        googleId: payload.sub,
        email: payload.email,
        name: payload.name,
        profilePic: payload.picture,
        provider: "google",
      });
    }
    // Tum apna JWT bhi yahan bana sakte ho, user._id se

    return res.status(200).json({
      message: "Sign in successful",
      user: {
        googleId: user.googleId,
        email: user.email,
        name: user.name,
        profilePic: user.profilePic,
      },
    });
  } catch (error) {
    console.error("Google OAuth error:", err);
    res
      .status(500)
      .json({ message: "Google sign-in failed", error: err.message });
  }
};
