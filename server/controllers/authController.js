import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";
import otpGenerator from "otp-generator";
import { sendOTPEmail } from "../utils/mailOTP.js";
import { sendEnrollmentEmail } from "../utils/enrollmentMail.js";
import { ROLES } from "../middleware/auth.js";

const prisma = new PrismaClient();
const saltRound = 10;

// Send OTP
async function sendOTP(email) {
  const otp = otpGenerator.generate(6, { upperCaseAlphabets: false, lowerCaseAlphabets: false, specialChars: false });
  await prisma.oTP.create({ data: { email, code: otp } });
  console.log(`🛠️ OTP for ${email}: ${otp}`);
  await sendOTPEmail(email, otp);
  return otp;
}

export const signup = async (req, res) => {
  const { email, password, role } = req.body;
  if (!ROLES.includes(role)) return res.status(400).json({ message: "Invalid role" });

  try {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) return res.status(409).json({ message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, saltRound);
    const image = `https://api.dicebear.com/9.x/pixel-art/svg?seed=${email}`;
    await prisma.user.create({ data: { email, password: hashedPassword, role,image } });

    await sendOTP(email);

    res.status(200).json({ message: "Signup successful! OTP sent to email." });
  }  catch (e) {
  console.error("Signup error:", e);
  res.status(500).json({ message: "Signup error" });
}

};

export const verifyOTP = async (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) return res.status(400).json({ message: "Email and OTP required" });

  try {
    const record = await prisma.oTP.findFirst({
      where: { email, code:  String(otp).trim() },
      orderBy: { createdAt: "desc" },
    });

    if (!record) return res.status(400).json({ message: "Invalid OTP" });

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (!user.isVerified) {
      await prisma.user.update({ where: { email }, data: { isVerified: true } });
    }

    await prisma.oTP.delete({ where: { id: record.id } });

    res.json({ message: "OTP verified successfully" });
    
  } catch (err) {
    res.status(500).json({ message: "Error verifying OTP" });
    console.log(err);
  }
};

export const signin = async (req, res) => {
  const { email, password, role } = req.body;
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    console.log(user);
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return res.status(401).json({ message: "Invalid credentials" });

    if (!user.isVerified) return res.status(403).json({ message: "OTP not verified" });

    const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "4h" });

    // await sendEnrollmentEmail(email, user.role);

    res.json({ token,role: user.role,email: user.email,image: user.image });
  } catch (err) {
    res.status(500).json({ message: "Signin error" });
  }
};
