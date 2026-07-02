import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import generateOTP from "../utils/generateOTP.js";
import { sendMail } from "./mail.service.js";
import otpTemplate from "../templates/otp.template.js";

export const registerUser = async (userData) => {
  const existingUser = await User.findOne({
    email: userData.email,
  });

  if (existingUser) {
    throw new ApiError(409, "Email already exists");
  }

  const createdUser = await User.create(userData);

  const user = await User.findById(createdUser._id).select(
    "-password -refreshToken"
  );

  return user;
};

export const loginUser = async (email, password) => {
  const user = await User.findOne({ email }).select(
    "+password +refreshToken"
  );

  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  const isPasswordCorrect = await user.comparePassword(password);

  if (!isPasswordCorrect) {
    throw new ApiError(401, "Invalid email or password");
  }

  return user;
};

export const logoutUser = async (userId) => {
  await User.findByIdAndUpdate(userId, {
    refreshToken: "",
  });

  return true;
};

export const changePassword = async (
  userId,
  currentPassword,
  newPassword
) => {
  const user = await User.findById(userId).select(
    "+password"
  );

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const isCorrect = await user.comparePassword(
    currentPassword
  );

  if (!isCorrect) {
    throw new ApiError(
      400,
      "Current password is incorrect"
    );
  }

  user.password = newPassword;

  await user.save();

  return true;
};

export const forgotPassword = async (email) => {
  const user = await User.findOne({ email }).select(
    "+otp +otpExpiry"
  );

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const otp = generateOTP();

  user.otp = otp;

  user.otpExpiry = new Date(
    Date.now() +
      Number(process.env.OTP_EXPIRY_MINUTES) *
        60 *
        1000
  );

  await user.save({
    validateBeforeSave: false,
  });

  await sendMail(
    user.email,
    "FirstServe Password Reset OTP",
    otpTemplate(user.fullName, otp)
  );

  return true;
};
export const verifyOTP = async (
  email,
  otp
) => {
  const user = await User.findOne({ email }).select(
    "+otp +otpExpiry"
  );

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  if (
    user.otp !== otp ||
    !user.otpExpiry ||
    user.otpExpiry < new Date()
  ) {
    throw new ApiError(
      400,
      "Invalid or expired OTP"
    );
  }

  return true;
};

export const resetPassword = async (
  email,
  otp,
  newPassword
) => {
  const user = await User.findOne({ email }).select(
    "+otp +otpExpiry +password"
  );

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  if (
    user.otp !== otp ||
    !user.otpExpiry ||
    user.otpExpiry < new Date()
  ) {
    throw new ApiError(
      400,
      "Invalid or expired OTP"
    );
  }

  user.password = newPassword;

  user.otp = "";

  user.otpExpiry = null;

  await user.save();

  return true;
};