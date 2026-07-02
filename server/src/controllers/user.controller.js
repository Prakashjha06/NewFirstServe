import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import { uploadResume } from "../services/user.service.js";

import {
  updateStudentProfile,
  getStudentProfile,
} from "../services/user.service.js";

import {
  saveJob,
  removeSavedJob,
  getSavedJobs,
} from "../services/user.service.js";

import {
  getProfile,
  updateProfile,
  uploadAvatar,
} from "../services/user.service.js";
export const uploadUserAvatar = asyncHandler(async (req, res) => {
  const user = await uploadAvatar(req.user._id, req.file);

  return res.status(200).json(
    new ApiResponse(
      200,
      user,
      "Avatar uploaded successfully"
    )
  );
});

export const profile = asyncHandler(
  async (req, res) => {
    const user = await getProfile(
      req.user._id
    );

    return res.status(200).json(
      new ApiResponse(
        200,
        user,
        "Profile fetched successfully"
      )
    );
  }
);

export const updateUserProfile =
  asyncHandler(async (req, res) => {
    const user =
      await updateProfile(
        req.user._id,
        req.body
      );

    return res.status(200).json(
      new ApiResponse(
        200,
        user,
        "Profile updated successfully"
      )
    );
  });

  export const uploadUserResume = asyncHandler(async (req, res) => {
  const user = await uploadResume(req.user._id, req.file);

  return res.status(200).json(
    new ApiResponse(
      200,
      user,
      "Resume uploaded successfully"
    )
  );
});
export const updateStudent =
  asyncHandler(async (req, res) => {
    const user =
      await updateStudentProfile(
        req.user._id,
        req.body
      );

    return res.status(200).json(
      new ApiResponse(
        200,
        user,
        "Student profile updated successfully"
      )
    );
  });

export const getStudent =
  asyncHandler(async (req, res) => {
    const user =
      await getStudentProfile(
        req.user._id
      );

    return res.status(200).json(
      new ApiResponse(
        200,
        user,
        "Student profile fetched successfully"
      )
    );
  });

  export const saveJobController =
asyncHandler(async (req, res) => {

  const user = await saveJob(
    req.user._id,
    req.params.jobId
  );

  return res.status(200).json(
    new ApiResponse(
      200,
      user,
      "Job saved successfully"
    )
  );
});

export const removeSavedJobController =
asyncHandler(async (req, res) => {

  const user = await removeSavedJob(
    req.user._id,
    req.params.jobId
  );

  return res.status(200).json(
    new ApiResponse(
      200,
      user,
      "Saved job removed successfully"
    )
  );
});

export const getSavedJobsController =
asyncHandler(async (req, res) => {

  const jobs = await getSavedJobs(req.user._id);

  return res.status(200).json(
    new ApiResponse(
      200,
      jobs,
      "Saved jobs fetched successfully"
    )
  );
});