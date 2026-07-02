import transporter from "../config/mail.js";

export const sendMail = async (
  to,
  subject,
  html
) => {
  await transporter.sendMail({
    from: `"FirstServe" <${process.env.MAIL_USER}>`,
    to,
    subject,
    html,
  });
};