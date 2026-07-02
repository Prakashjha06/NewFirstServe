import { Router } from "express";

import {
  register,
  login,
  logout,
  updatePassword,
  forgotPasswordController,
  verifyOTPController,
  resetPasswordController,
} from "../controllers/auth.controller.js";

import protect from "../middleware/auth.middleware.js";

import {
  registerValidator,
  loginValidator,
  forgotPasswordValidator,
  verifyOTPValidator,
  resetPasswordValidator,
} from "../validators/auth.validator.js";

import validate from "../middleware/validate.middleware.js";

const router = Router();

/* ===========================
   Authentication
=========================== */

router.post(
  "/register",
  registerValidator,
  validate,
  register
);

router.post(
  "/login",
  loginValidator,
  validate,
  login
);

router.post(
  "/logout",
  protect,
  logout
);

router.put(
  "/change-password",
  protect,
  updatePassword
);

/* ===========================
   Forgot Password
=========================== */

router.post(
  "/forgot-password",
  forgotPasswordValidator,
  validate,
  forgotPasswordController
);

router.post(
  "/verify-otp",
  verifyOTPValidator,
  validate,
  verifyOTPController
);

router.post(
  "/reset-password",
  resetPasswordValidator,
  validate,
  resetPasswordController
);

export default router;