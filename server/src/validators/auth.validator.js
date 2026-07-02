import { body } from "express-validator";

/* ==========================
   Register
========================== */

export const registerValidator = [
  body("fullName")
    .trim()
    .notEmpty()
    .withMessage("Full name is required"),

  body("email")
    .trim()
    .isEmail()
    .withMessage("Valid email is required"),

  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters"),

  body("phone")
    .isLength({ min: 10, max: 10 })
    .withMessage("Phone number must contain 10 digits"),
];

/* ==========================
   Login
========================== */

export const loginValidator = [
  body("email")
    .trim()
    .isEmail()
    .withMessage("Valid email is required"),

  body("password")
    .notEmpty()
    .withMessage("Password is required"),
];

/* ==========================
   Forgot Password
========================== */

export const forgotPasswordValidator = [
  body("email")
    .trim()
    .isEmail()
    .withMessage("Valid email is required"),
];

/* ==========================
   Verify OTP
========================== */

export const verifyOTPValidator = [
  body("email")
    .trim()
    .isEmail()
    .withMessage("Valid email is required"),

  body("otp")
    .isLength({ min: 6, max: 6 })
    .withMessage("OTP must be 6 digits"),
];

/* ==========================
   Reset Password
========================== */

export const resetPasswordValidator = [
  body("email")
    .trim()
    .isEmail()
    .withMessage("Valid email is required"),

  body("otp")
    .isLength({ min: 6, max: 6 })
    .withMessage("OTP must be 6 digits"),

  body("newPassword")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters"),
];