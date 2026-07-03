import dotenv from "dotenv";
dotenv.config();

import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT),
  secure: false,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

export const sendEmail = async ({
  to,
  subject,
  html,
}) => {
  return await transporter.sendMail({
    from: `"FirstServe" <${process.env.MAIL_USER}>`,
    to,
    subject,
    html,
  });
};

export default transporter;