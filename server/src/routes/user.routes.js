import { Router } from "express";

import protect from "../middleware/auth.middleware.js";

import {
  profile,
  updateUserProfile,
} from "../controllers/user.controller.js";
import upload from "../middleware/upload.middleware.js";

import {
  uploadUserAvatar,
} from "../controllers/user.controller.js";

import {
  updateStudent,
  getStudent,
  saveJobController,
removeSavedJobController,
getSavedJobsController,
} from "../controllers/user.controller.js";

import { uploadUserResume } from "../controllers/user.controller.js";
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
  user.passingYear =
    profileData.passingYear ?? user.passingYear;
  user.skills = profileData.skills ?? user.skills;
  user.linkedin =
    profileData.linkedin ?? user.linkedin;
  user.github =
    profileData.github ?? user.github;
  user.portfolio =
    profileData.portfolio ?? user.portfolio;

  await user.save({
    validateBeforeSave: false,
  });

  return user;
};

export const getStudentProfile = async (
  userId
) => {
  const user = await User.findById(userId).select(
    "-password -refreshToken"
  );

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return user;
};
const router = Router();

router.get(
  "/profile",
  protect,
  profile
);

router.put(
  "/profile",
  protect,
  updateUserProfile
);
router.put(
  "/upload-avatar",
  protect,
  upload.single("avatar"),
  uploadUserAvatar
);
router.put(
  "/upload-resume",
  protect,
  upload.single("resume"),
  uploadUserResume
);
router.put(
  "/student-profile",
  protect,
  updateStudent
);

router.get(
  "/student-profile",
  protect,
  getStudent
);

router.post(
  "/saved-jobs/:jobId",
  protect,
  saveJobController
);

router.delete(
  "/saved-jobs/:jobId",
  protect,
  removeSavedJobController
);

router.get(
  "/saved-jobs",
  protect,
  getSavedJobsController
);

export default router;