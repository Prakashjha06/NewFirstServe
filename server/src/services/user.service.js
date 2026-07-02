import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";
import Job from "../models/Job.js";


// ===============================
// Get Profile
// ===============================
export const getProfile = async (userId) => {
  const user = await User.findById(userId).select(
    "-password -refreshToken"
  );

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return user;
};

// ===============================
// Update Profile
// ===============================
export const updateProfile = async (userId, data) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  if (data.fullName) {
    user.fullName = data.fullName;
  }

  if (data.phone) {
    user.phone = data.phone;
  }

  await user.save({
    validateBeforeSave: false,
  });

  return await User.findById(userId).select(
    "-password -refreshToken"
  );
};

// ===============================
// Upload Avatar
// ===============================
export const uploadAvatar = async (userId, file) => {
  if (!file) {
    throw new ApiError(400, "Please upload an image.");
  }

  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const result = await new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "newfirstserve/avatar",
      },
      (error, result) => {
        if (error) return reject(error);

        resolve(result);
      }
    );

    streamifier
      .createReadStream(file.buffer)
      .pipe(uploadStream);
  });

  user.avatar = result.secure_url;

  await user.save({
    validateBeforeSave: false,
  });

  return await User.findById(userId).select(
    "-password -refreshToken"
  );
};
export const uploadResume = async (userId, file) => {
  if (!file) {
    throw new ApiError(400, "Please upload a resume.");
  }

  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const result = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "newfirstserve/resume",
        resource_type: "raw",
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );

    streamifier.createReadStream(file.buffer).pipe(stream);
  });

  user.resume = result.secure_url;

  await user.save({
    validateBeforeSave: false,
  });

  return user;
};

export const updateStudentProfile = async (
  userId,
  profileData
) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  user.college = profileData.college ?? user.college;
  user.cgpa = profileData.cgpa ?? user.cgpa;
  user.passingYear = profileData.passingYear ?? user.passingYear;
  user.skills = profileData.skills ?? user.skills;
  user.linkedin = profileData.linkedin ?? user.linkedin;
  user.github = profileData.github ?? user.github;
  user.portfolio = profileData.portfolio ?? user.portfolio;

  await user.save({ validateBeforeSave: false });

  return user;
};

export const getStudentProfile = async (userId) => {
  const user = await User.findById(userId).select(
    "-password -refreshToken"
  );

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return user;
};

export const saveJob = async (userId, jobId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const job = await Job.findById(jobId);

  if (!job) {
    throw new ApiError(404, "Job not found");
  }

  if (user.savedJobs.includes(jobId)) {
    throw new ApiError(400, "Job already saved");
  }

  user.savedJobs.push(jobId);

  await user.save();

  return user;
};

export const removeSavedJob = async (userId, jobId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  user.savedJobs = user.savedJobs.filter(
    (id) => id.toString() !== jobId
  );

  await user.save();

  return user;
};

export const getSavedJobs = async (userId) => {
  const user = await User.findById(userId).populate({
    path: "savedJobs",
    populate: {
      path: "company recruiter",
    },
  });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return user.savedJobs;
};