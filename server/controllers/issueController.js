import { PrismaClient } from "@prisma/client";
import { sendMail } from "../utils/mailer.js";
import { auth, adminOnly } from "../middleware/auth.js";

const prisma = new PrismaClient();

export const submitIssue = async (req, res) => {
  const { eventId, title, description, priority } = req.body;

  if (!["ADMIN", "COORDINATOR"].includes(priority))
    return res.status(400).json({ message: "Invalid priority — must be ADMIN or COORDINATOR" });

  try {
    const recipientEmail = priority === "ADMIN" ? process.env.ADMIN_EMAIL : process.env.COORDINATOR_EMAIL;
    if (!recipientEmail) throw new Error("Recipient email not configured");

    const issue = await prisma.issue.create({
      data: {
        userId: req.user.id,
        eventId,
        title,
        description,
        priority,
        recipient: recipientEmail,
      },
    });

    await sendMail(priority, title, description);

    res.status(201).json({ message: "Issue submitted successfully", issue });
  } catch (err) {
    res.status(500).json({ message: "Error submitting issue", error: err.message });
  }
};

export const getAllIssues = async (req, res) => {
  try {
    const issues = await prisma.issue.findMany({
      include: {
        user: { select: { id: true, email: true, role: true } }, 
      },
    });
    // console.log("All issues fetched by admin:", issues);
    res.json(issues);
  } catch (err) {
    res.status(500).json({ message: "Error fetching issues", error: err.message });
  }
};

export const updateIssue = async (req, res) => {
  const { id } = req.params;
  const { title, description, priority } = req.body;

  if (!["ADMIN", "COORDINATOR"].includes(priority)) {
    return res.status(400).json({ message: "Invalid priority — must be ADMIN or COORDINATOR" });
  }

  try {
    const issue = await prisma.issue.update({
      where: {
        id: Number(id),
        userId: req.user.id, 
      },
      data: {
        title,
        description,
        priority,
      },
    });
    res.json(issue);
  } catch (err) {
    if (err.code === 'P2025') {
      res.status(404).json({ message: "Issue not found or not authorized" });
    } else {
      res.status(500).json({ message: "Error updating issue", error: err.message });
    }
  }
};

export const deleteIssue = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.issue.delete({
      where: {
        id: Number(id),
        userId: req.user.id,
      },
    });
    res.json({ message: "Issue deleted successfully" });
  } catch (err) {
    // if (err.code === 'P2025') {
    //   res.status(404).json({ message: "Issue not found or not authorized" });
    // } else {
      res.status(500).json({ message: "Error deleting issue", error: err.message });
      console.log(err);
    // }
  }
};
