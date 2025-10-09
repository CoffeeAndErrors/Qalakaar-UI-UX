import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";
import { uploadVideoToCloudinary } from "../utils/portfolioUploader.js";

const prisma = new PrismaClient();
const saltRound = 10;

// Submit or update onboarding
export const submitOnboarding = async (req, res) => {
  try {
    const { email, name, phone, location, profile, genre, skills } = req.body;

    if (!req.files || !req.files.portfolio) {
      return res.status(400).json({ message: "Portfolio video is required" });
    }

    const user = req.user;
    if (!user) return res.status(401).json({ message: "Unauthorized" });

    req.setTimeout(5 * 60 * 1000); // 5 minutes max

    const portfolioFile = req.files.portfolio;
    const cloudRes = await uploadVideoToCloudinary(portfolioFile.tempFilePath, "portfolios");

    // Check if onboarding exists
    const existing = await prisma.onboarding.findUnique({ where: { userId: user.id } });

    if (existing) {
      // Only ADMIN or the user themselves can update
      if (req.user.role !== "ADMIN" && existing.userId !== user.id) {
        return res.status(403).json({ message: "Forbidden: You cannot update this form" });
      }

      const updated = await prisma.onboarding.update({
        where: { id: existing.id },
        data: {
          email: email || existing.email,
          name: name || existing.name,
          phone: phone || existing.phone,
          location: location || existing.location,
          profile: profile || existing.profile,
          genre: genre || existing.genre,
          skills: skills || existing.skills,
          portfolio: cloudRes.secure_url,
        },
      });

      console.log("Onboarding updated via submitOnboarding:", updated);
      return res.status(200).json({
        message: "Onboarding updated successfully",
        onboarding: updated,
        action: "updated",
      });
    }

    // Create new onboarding
    const onboarding = await prisma.onboarding.create({
      data: {
        email,
        name,
        phone,
        location,
        profile,
        genre,
        skills,
        portfolio: cloudRes.secure_url,
        status: "PENDING",
        userId: user.id,
      },
    });

    console.log("New onboarding created:", onboarding);
    res.status(201).json({
      message: "Onboarding submitted successfully",
      onboarding,
      action: "created",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error submitting onboarding", error: err.message });
  }
};

// Get pending onboardings
export const getPendingOnboardings = async (_req, res) => {
  try {
    const pending = await prisma.onboarding.findMany({ where: { status: "PENDING" } });
    res.json(pending);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching onboardings", error: err.message });
  }
};

// Approve onboarding
export const approveOnboarding = async (req, res) => {
  const onboardingId = Number(req.params.id);
  try {
    const onboarding = await prisma.onboarding.findUnique({ where: { id: onboardingId } });
    if (!onboarding) return res.status(404).json({ message: "Onboarding not found" });

    const tempPassword = "TempPass123!";
    const hashedPassword = await bcrypt.hash(tempPassword, saltRound);

    const newUser = await prisma.user.create({
      data: { email: onboarding.email, password: hashedPassword, role: "ARTIST" },
    });

    await prisma.artistProfile.create({
      data: {
        userId: newUser.id,
        genre: onboarding.genre,
        experience: 0,
        phone: onboarding.phone,
        location: onboarding.location,
        profile: onboarding.profile,
        skills: onboarding.skills,
        portfolio: onboarding.portfolio,
      },
    });

    await prisma.onboarding.update({
      where: { id: onboardingId },
      data: { status: "APPROVED", userId: newUser.id },
    });

    console.log("Onboarding approved and user created:", newUser);
    res.json({ message: "Onboarding approved and user created", user: newUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error approving onboarding", error: err.message });
  }
};

// Get all onboardings (admin)
export const getAllonboardingForm = async (req, res) => {
  try {
    const onboardings = await prisma.onboarding.findMany();
    console.log("All onboardings fetched by admin:", onboardings);
    res.json(onboardings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching onboardings", error: err.message });
  }
};

// Delete onboarding
export const deleteOnboarding = async (req, res) => {
  const onboardingId = Number(req.params.id);

  try {
    const existing = await prisma.onboarding.findUnique({ where: { id: onboardingId } });
    if (!existing) return res.status(404).json({ message: "Onboarding not found" });

    await prisma.onboarding.delete({ where: { id: onboardingId } });
    console.log("Onboarding deleted:", existing);
    res.json({ message: "Onboarding deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting onboarding", error: err.message });
  }
};

// Update onboarding explicitly (admin or owner)
export const updateOnboarding = async (req, res) => {
  const onboardingId = Number(req.params.id);

  try {
    const existing = await prisma.onboarding.findUnique({ where: { id: onboardingId } });
    if (!existing) return res.status(404).json({ message: "Onboarding not found" });

    if (req.user.role !== "ADMIN" && existing.userId !== req.user.id) {
      return res.status(403).json({ message: "Forbidden: You cannot edit this form" });
    }

    let portfolioUrl = existing.portfolio;
    if (req.files && req.files.portfolio) {
      const cloudRes = await uploadVideoToCloudinary(req.files.portfolio.tempFilePath, "portfolios");
      portfolioUrl = cloudRes.secure_url;
    }

    const updated = await prisma.onboarding.update({
      where: { id: onboardingId },
      data: {
        email: req.body.email || existing.email,
        name: req.body.name || existing.name,
        phone: req.body.phone || existing.phone,
        location: req.body.location || existing.location,
        profile: req.body.profile || existing.profile,
        genre: req.body.genre || existing.genre,
        skills: req.body.skills || existing.skills,
        portfolio: portfolioUrl,
      },
    });

    console.log("Onboarding updated via updateOnboarding:", updated);
    res.json({ message: "Onboarding updated successfully", onboarding: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating onboarding", error: err.message });
  }
};
