const interviewReminderTemplate = (
  studentName,
  company,
  date
) => {

  return `
    <div style="font-family:Arial;padding:20px">

      <h2>Interview Reminder</h2>

      <p>

      Dear ${studentName},

      This is a reminder that
      your interview with

      <strong>${company}</strong>

      is scheduled for

      <strong>${date}</strong>

      </p>

      <p>

      Best of luck!

      </p>

    </div>
  `;
};

export default interviewReminderTemplate;