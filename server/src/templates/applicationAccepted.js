const applicationAcceptedTemplate = (
  studentName,
  jobTitle,
  companyName
) => {
  return `
    <div style="font-family:Arial;padding:20px">
      <h2>🎉 Congratulations ${studentName}</h2>

      <p>
        Your application for
        <strong>${jobTitle}</strong>
        at
        <strong>${companyName}</strong>
        has been accepted.
      </p>

      <p>
        The recruiter will contact you shortly.
      </p>

      <hr>

      <h3>FirstServe Team</h3>
    </div>
  `;
};

export default applicationAcceptedTemplate;