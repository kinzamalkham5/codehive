import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// @route POST /api/auth/register
export const register = async (req, res) => {
  try {
    console.log("========== REGISTER REQUEST ==========");
    console.log(req.body);

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      console.log("Missing fields:", { name: !!name, email: !!email, password: !!password });
      return res.status(400).json({ message: "All fields are required" });
    }

    const existing = await User.findOne({ email });

    console.log("Existing User Check:", existing);

    if (existing) {
      console.log("Email already registered:", email);
      return res.status(409).json({ message: "Email already registered" });
    }

    const user = await User.create({ name, email, password });

    console.log("New User Created:", {
      id: user._id,
      name: user.name,
      email: user.email
    });

    const token = generateToken(user._id);
    console.log("Token Generated:", token ? "Yes" : "No");

    res.status(201).json({
      user: user.toSafeObject(),
      token: token,
    });
  } catch (err) {
    console.error("REGISTER ERROR:", err);
    console.error("Error Stack:", err.stack);
    res.status(500).json({ message: err.message });
  }
};

// @route POST /api/auth/login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("========== LOGIN REQUEST ==========");
    console.log("Email:", email);

    const user = await User.findOne({ email });

    console.log("User Found:", user);

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    const match = await user.comparePassword(password);

    console.log("Password Match:", match);

    if (!match) {
      return res.status(401).json({ message: "Invalid password" });
    }

    console.log("Login Successful!");

    res.json({
      user: user.toSafeObject(),
      token: generateToken(user._id),
    });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ message: err.message });
  }
};

// @route GET /api/auth/me
export const getMe = async (req, res) => {
  res.json({ user: req.user.toSafeObject() });
};