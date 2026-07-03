import transporter from "../config/mail.js";

export const sendInterviewEmail = async (
  email,
  name,
  jobTitle,
  interviewDate,
  mode,
  meetingLink,
  venue
) => {
  const html = `
    <div style="font-family:Arial,sans-serif;padding:20px">
      <h2 style="color:#2563eb">
        Interview Invitation
      </h2>

      <p>Hello <strong>${name}</strong>,</p>

      <p>
        Congratulations!
      </p>

      <p>
        You have been shortlisted for the position of
        <strong>${jobTitle}</strong>.
      </p>

      <table
        cellpadding="8"
        cellspacing="0"
        style="border-collapse:collapse"
      >
        <tr>
          <td><strong>Date & Time</strong></td>
          <td>${new Date(interviewDate).toLocaleString()}</td>
        </tr>

        <tr>
          <td><strong>Mode</strong></td>
          <td>${mode}</td>
        </tr>

        ${
          mode === "Online"
            ? `
        <tr>
          <td><strong>Meeting Link</strong></td>
          <td>${meetingLink}</td>
        </tr>
        `
            : `
        <tr>
          <td><strong>Venue</strong></td>
          <td>${venue}</td>
        </tr>
        `
        }
      </table>

      <br>

      <p>
        Please join on time and keep your resume ready.
      </p>

      <br>

      <h3>Best of Luck! 🚀</h3>

      <p>
        <strong>FirstServe Team</strong>
      </p>
    </div>
  `;

  await transporter.sendMail({
    from: `"FirstServe" <${process.env.MAIL_USER}>`,
    to: email,
    subject: "Interview Invitation",
    html,
  });
};