import User from "../models/User.js";
import Company from "../models/Company.js";
import Job from "../models/Job.js";
import Application from "../models/Application.js";
import Interview from "../models/Interview.js";
import ApiError from "../utils/ApiError.js";

// ============================
// Dashboard
// ============================
export const getDashboardStats = async () => {

  const [
    users,
    companies,
    jobs,
    applications,
    interviews,
  ] = await Promise.all([
    User.countDocuments(),
    Company.countDocuments(),
    Job.countDocuments(),
    Application.countDocuments(),
    Interview.countDocuments(),
  ]);

  return {
    users,
    companies,
    jobs,
    applications,
    interviews,
  };
};

// ============================
// Users
// ============================
export const getAllUsers = async () => {
  return await User.find()
    .select("-password -refreshToken")
    .sort({ createdAt: -1 });
};

export const getUserById = async (id) => {

  const user = await User.findById(id)
    .select("-password -refreshToken");

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return user;
};

export const blockUser = async (id) => {

  const user = await User.findById(id);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  user.isActive = false;

  await user.save();

  return user;
};

export const activateUser = async (id) => {

  const user = await User.findById(id);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  user.isActive = true;

  await user.save();

  return user;
};

export const deleteUser = async (id) => {

  await User.findByIdAndDelete(id);

  return true;
};