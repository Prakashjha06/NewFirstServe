const applicationRejectedTemplate = (
  studentName,
  jobTitle,
  companyName
) => {
  return `
    <div style="font-family:Arial;padding:20px">

      <h2>Hello ${studentName}</h2>

      <p>

      Unfortunately your application
      for
      <strong>${jobTitle}</strong>

      at

      <strong>${companyName}</strong>

      was not selected.

      </p>

      <p>

      Keep applying.
      Better opportunities await.

      </p>

      <hr>

      <h3>FirstServe Team</h3>

    </div>
  `;
};

export default applicationRejectedTemplate;