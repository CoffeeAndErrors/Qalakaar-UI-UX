import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

/**
 * Send OTP email to user
 * @param {string} email
 * @param {string} otp
 */
export async function sendOTPEmail(email, otp) {
  try {
      const spacedOTP = otp.split("").join(" ");
    await transporter.sendMail({
      from: `"Qalakar" <${process.env.MAIL_USER}>`,
      to: email,
      subject: "Your Signup OTP",
      html: `<head>
    <meta charset="UTF-8">
    <title>OTP Verification Email</title>
    <style>
      body {
        background-color: #ffffff;
        font-family: Arial, sans-serif;
        font-size: 16px;
        line-height: 1.4;
        color: #333333;
        margin: 0;
        padding: 0;
      }

      .container {
        max-width: 600px;
        margin: 0 auto;
        padding: 20px;
        text-align: center;
      }

      .message {
        font-size: 18px;
        font-weight: bold;
        margin-bottom: 20px;
      }

      .body {
        font-size: 16px;
        margin-bottom: 20px;
      }

      .cta {
        display: inline-block;
        padding: 10px 20px;
        background-color: #FFD60A;
        color: #000000;
        text-decoration: none;
        border-radius: 5px;
        font-size: 16px;
        font-weight: bold;
        margin-top: 20px;
      }

      .support {
        font-size: 14px;
        color: #999999;
        margin-top: 20px;
      }

      .highlight {
        font-weight: bold;
      }
    </style>
  </head>

  <body>
    <div class="container">
      <a href="https://ibb.co/Ldk0P364">
      <img src="https://i.ibb.co/gZjr7xws/logo3.png" alt="logo3" border="0">
      </a>
      <br />
      <div class="body">
        <p>Dear User,</p>
        <p>Thank you for registering with Qalakaar. To complete your registration, please use the following OTP
          (One-Time Password) to verify your account:</p>
        <h2 class="highlight">${spacedOTP}</h2>
        <p>This OTP is valid for 5 minutes. If you did not request this verification, please disregard this email.
        Once your account is verified, you will have access to our platform and its features.</p>
      </div>

      <div class="support">
        If you have any questions or need assistance, please feel free to reach out to us at 
        <a href="mailto:info@Qalakaar.com">info@Qalakaar.com</a>. We are here to help!
      </div>
    </div>
  </body>`,
    });

    console.log(`✅ OTP sent to ${email}`);
  } catch (err) {
    console.error("❌ Error sending OTP email:", err);
  }
}
