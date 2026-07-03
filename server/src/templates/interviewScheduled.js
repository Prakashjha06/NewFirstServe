const interviewScheduledTemplate = (
  studentName,
  company,
  date,
  meetingLink
) => {

  return `
    <div style="font-family:Arial;padding:20px">

      <h2>Interview Scheduled</h2>

      <p>Hello ${studentName}</p>

      <p>

      Your interview with
      <strong>${company}</strong>

      has been scheduled.

      </p>

      <p>

      Date:
      <strong>${date}</strong>

      </p>

      <p>

      Meeting Link:

      <a href="${meetingLink}">
        Join Interview
      </a>

      </p>

    </div>
  `;
};

export default interviewScheduledTemplate;