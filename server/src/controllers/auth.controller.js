import User from "../models/User.js";

import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import {
  registerUser,
  loginUser,
  logoutUser,
  changePassword,
  forgotPassword,
  verifyOTP,
  resetPassword,
} from "../services/auth.service.js";

import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/generateTokens.js";

/* ======================================================
   Register
====================================================== */

export const register = asyncHandler(async (req, res) => {
  const user = await registerUser(req.body);

  return res.status(201).json(
    new ApiResponse(
      201,
      user,
      "User registered successfully"
    )
  );
});

/* ======================================================
   Login
====================================================== */

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await loginUser(email, password);

  const accessToken = generateAccessToken(user);

  const refreshToken = generateRefreshToken(user);

  user.refreshToken = refreshToken;

  await user.save({
    validateBeforeSave: false,
  });

  const loggedInUser = await User.findById(user._id).select(
    "-password -refreshToken"
  );

  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 30 * 24 * 60 * 60 * 1000,
  };

  return res
    .status(200)
    .cookie("refreshToken", refreshToken, options)
    .json(
      new ApiResponse(
        200,
        {
          accessToken,
          user: loggedInUser,
        },
        "Login successful"
      )
    );
});

/* ======================================================
   Logout
====================================================== */

export const logout = asyncHandler(async (req, res) => {
  await logoutUser(req.user._id);

  return res
    .clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    })
    .status(200)
    .json(
      new ApiResponse(
        200,
        null,
        "Logout successful"
      )
    );
});

/* ======================================================
   Change Password
====================================================== */

export const updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  await changePassword(
    req.user._id,
    currentPassword,
    newPassword
  );

  return res.status(200).json(
    new ApiResponse(
      200,
      null,
      "Password updated successfully"
    )
  );
});

/* ======================================================
   Forgot Password
====================================================== */

export const forgotPasswordController =
  asyncHandler(async (req, res) => {
    const { email } = req.body;

    await forgotPassword(email);

    return res.status(200).json(
      new ApiResponse(
        200,
        null,
        "OTP sent successfully"
      )
    );
  });

/* ======================================================
   Verify OTP
====================================================== */

export const verifyOTPController =
  asyncHandler(async (req, res) => {
    const { email, otp } = req.body;

    await verifyOTP(email, otp);

    return res.status(200).json(
      new ApiResponse(
        200,
        null,
        "OTP verified successfully"
      )
    );
  });

/* ======================================================
   Reset Password
====================================================== */

export const resetPasswordController =
  asyncHandler(async (req, res) => {
    const {
      email,
      otp,
      newPassword,
    } = req.body;

    await resetPassword(
      email,
      otp,
      newPassword
    );

    return res.status(200).json(
      new ApiResponse(
        200,
        null,
        "Password reset successfully"
      )
    );
  });