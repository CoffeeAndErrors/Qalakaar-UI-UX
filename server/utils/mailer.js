import nodemailer from "nodemailer";

// Configure transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

/**
 * Send issue notification based on priority only
 * @param {"ADMIN"|"COORDINATOR"} priority
 * @param {string} title
 * @param {string} description
 */
export async function sendMail(priority, title, description) {
  try {
    const mailTo =
      priority === "ADMIN"
        ? process.env.ADMIN_EMAIL
        : priority === "COORDINATOR"
        ? process.env.COORDINATOR_EMAIL
        : null;

    if (!mailTo) throw new Error("Invalid priority — must be ADMIN or COORDINATOR");

    await transporter.sendMail({
      from: `"Qalakar Issues" <${process.env.MAIL_USER}>`,
      to: mailTo,
      subject: `🚨 New Issue Reported: ${title}`,
      html: `
        <h3>New Issue Submitted</h3>
        <p><strong>Priority:</strong> ${priority}</p>
        <p><strong>Title:</strong> ${title}</p>
        <p><strong>Description:</strong></p>
        <p>${description}</p>
      `,
    });

    console.log(`📧 Issue mail sent based on priority: ${priority}`);
  } catch (err) {
    console.error("❌ Error sending issue mail:", err);
  }
}
