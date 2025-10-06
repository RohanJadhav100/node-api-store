import User from "./user.model.js";

export const registerUser = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      password,
      confirmPassword,
      birthdate,
      mobile,
      gender,
    } = req.body;

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords does not match" });
    }

    const userExist = await User.findOne({ email });

    if (userExist) {
      return res.status(400).json({ message: "User already exist ...!" });
    }

    const user = await User.create({
      firstName,
      lastName,
      email,
      password,
      birthdate,
      mobile,
      gender,
    });

    return res.status(201).json({
      message: "Registration Successull ...!",
    });
  } catch (error) {
    res.status(500).json({ message: err.message });
  }
};
