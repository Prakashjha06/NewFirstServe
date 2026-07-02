import jwt from "jsonwebtoken";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

const protect = asyncHandler(async (req, res, next) => {
  console.log("=================================");
  console.log("Authorization Header:", req.headers.authorization);
  console.log("=================================");

  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    throw new ApiError(401, "Access denied. No token provided.");
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET
    );

    console.log("Decoded Token:", decoded);

    const user = await User.findById(decoded._id).select(
      "-password -refreshToken"
    );

    if (!user) {
      throw new ApiError(401, "User not found.");
    }

    req.user = user;

    next();
  } catch (error) {
    console.log("JWT Error:", error.message);

    throw new ApiError(401, "Invalid or expired token.");
  }
});

export default protect;