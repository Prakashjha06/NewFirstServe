const otpTemplate = (name, otp) => {
  return `
    <div style="font-family:Arial;padding:20px">
      <h2>FirstServe Password Reset</h2>

      <p>Hello <b>${name}</b>,</p>

      <p>Your OTP is:</p>

      <h1 style="letter-spacing:6px;color:#2563eb">
        ${otp}
      </h1>

      <p>This OTP is valid for 5 minutes.</p>

      <br/>

      <p>If you didn't request this, ignore this email.</p>

      <br/>

      <b>FirstServe Team</b>
    </div>
  `;
};

export default otpTemplate;