import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import {
  applyJob,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus,
} from "../services/application.service.js";

export const applyJobController =
  asyncHandler(async (req, res) => {
    const { jobId, coverLetter } =
      req.body;

    const application =
      await applyJob(
        req.user._id,
        jobId,
        coverLetter
      );

    return res.status(201).json(
      new ApiResponse(
        201,
        application,
        "Applied successfully"
      )
    );
  });

export const getMyApplicationsController =
  asyncHandler(async (req, res) => {
    const applications =
      await getMyApplications(req.user._id);

    return res.status(200).json(
      new ApiResponse(
        200,
        applications,
        "Applications fetched successfully"
      )
    );
  });

export const getJobApplicationsController =
  asyncHandler(async (req, res) => {

    const applications =
      await getJobApplications(
        req.params.jobId,
        req.user._id
      );

    return res.status(200).json(
      new ApiResponse(
        200,
        applications,
        "Applications fetched successfully"
      )
    );
  });
export const updateApplicationStatusController =
  asyncHandler(async (req, res) => {

    const application =
      await updateApplicationStatus(
        req.params.applicationId,
        req.user._id,
        req.body.status
      );

    return res.status(200).json(
      new ApiResponse(
        200,
        application,
        "Application updated successfully"
      )
    );
  });