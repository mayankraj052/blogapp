import jwt from "jsonwebtoken";
import { User } from "../models/userModel.js";
import { sendVerificationEmail } from "../utils/mailer.js";

const SECRET = process.env.JWT_SECRET;

// Temporary in-memory storage for pending signups
const pendingSignups = new Map();

// SIGNUP
export const signup = async (req, res) => {
  try {
    const { name, username, email, password } = req.body;
    if (!name || !username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if verified user already exists
    const existingUser = await User.findByIdentifier(username) || await User.findByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: "Username or email already exists" });
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Store signup data temporarily in memory
    pendingSignups.set(email, {
      name,
      username,
      email,
      password,
      otp,
      createdAt: Date.now()
    });

    // Send OTP email
    await sendVerificationEmail(email, otp);

    res.status(200).json({ message: "OTP sent. Verify email to complete signup." });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ message: "Signup failed", error: err.message });
  }
};

// VERIFY OTP
export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!pendingSignups.has(email)) return res.status(400).json({ message: "No pending signup found" });

    const pendingUser = pendingSignups.get(email);

    // OTP expiration: 1 minutes
    const now = Date.now();
    const otpAge = (now - pendingUser.createdAt) / 1000; // seconds
    if (otpAge > 600) return res.status(400).json({ message: "OTP expired. Please resend OTP." });

    if (pendingUser.otp !== otp) return res.status(400).json({ message: "Invalid OTP" });

    // Create user in DB
    const newUser = await User.create({
      name: pendingUser.name,
      username: pendingUser.username,
      email: pendingUser.email,
      password: pendingUser.password,
      is_verified: true
    });

    pendingSignups.delete(email);
    res.json({ message: "Signup successful ✅", user: newUser });
  } catch (err) {
    console.error("OTP verification failed:", err);
    res.status(500).json({ message: "OTP verification failed", error: err.message });
  }
};

// RESEND OTP
export const resendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email is required" });
    if (!pendingSignups.has(email)) return res.status(400).json({ message: "No pending signup found" });

    const pendingUser = pendingSignups.get(email);

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    pendingUser.otp = otp;
    pendingUser.createdAt = Date.now();
    pendingSignups.set(email, pendingUser);

    await sendVerificationEmail(email, otp);
    res.json({ message: "OTP resent successfully ✅" });
  } catch (err) {
    console.error("Resend OTP error:", err);
    res.status(500).json({ message: "Failed to resend OTP", error: err.message });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { identifier, password } = req.body; // username or email
    if (!identifier || !password) return res.status(400).json({ message: "Username/email and password required" });

    const user = await User.findByIdentifier(identifier);
    if (!user) return res.status(400).json({ message: "Invalid credentials" });
    if (!user.is_verified) return res.status(400).json({ message: "Email not verified" });

    const valid = await User.verifyPassword(user, password);
    if (!valid) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user.id, username: user.username }, SECRET, { expiresIn: "1d" });

    res.json({
      message: "Login successful ✅",
      token,
      user: { id: user.id, username: user.username, email: user.email, name: user.name }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Login failed", error: err.message });
  }
};
