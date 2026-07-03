import dotenv from "dotenv";

// Load .env BEFORE importing mail.js
dotenv.config();

import { sendEmail } from "../config/mail.js";

console.log("MAIL_HOST:", process.env.MAIL_HOST);
console.log("MAIL_PORT:", process.env.MAIL_PORT);
console.log("MAIL_USER:", process.env.MAIL_USER);

try {
  await sendEmail({
    to: process.env.MAIL_USER,
    subject: "FirstServe Test Email",
    html: `
      <h2>🎉 Email Service Working</h2>
      <p>This is a test email from FirstServe.</p>
    `,
  });

  console.log("✅ Email Sent Successfully");
} catch (error) {
  console.error("❌ Email Error:");
  console.error(error);
}