import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // App password
  },
});

export async function sendVerificationEmail(email, otp) {
  try {
    await transporter.sendMail({
      from: `"Photo Gallery App" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Verify your email",
      html: `
        <h2>Welcome to Photo Gallery!</h2>
        <p>Your OTP for email verification is:</p>
        <h3>${otp}</h3>
        <p>This OTP will expire in 10 minutes.</p>
      `,
    });
    console.log("✅ Verification email sent to", email);
  } catch (err) {
    console.error("❌ Email send failed:", err);
  }
}
