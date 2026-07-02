import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import {
  createJob,
  getAllJobs,
  getJobById,
  deleteJob,
  searchJobs,
} from "../services/job.service.js";

export const createJobController = asyncHandler(async (req, res) => {
  const job = await createJob(req.body, req.user._id);

  return res.status(201).json(
    new ApiResponse(
      201,
      job,
      "Job created successfully"
    )
  );
});

export const getAllJobsController = asyncHandler(async (req, res) => {
  const jobs = await getAllJobs();

  return res.status(200).json(
    new ApiResponse(
      200,
      jobs,
      "Jobs fetched successfully"
    )
  );
});

export const getJobController = asyncHandler(async (req, res) => {
  const job = await getJobById(req.params.id);

  return res.status(200).json(
    new ApiResponse(
      200,
      job,
      "Job fetched successfully"
    )
  );
});

export const updateJobController = asyncHandler(async (req, res) => {
  const job = await updateJob(
    req.params.id,
    req.user._id,
    req.body
  );

  return res.status(200).json(
    new ApiResponse(
      200,
      job,
      "Job updated successfully"
    )
  );
});

export const deleteJobController = asyncHandler(async (req, res) => {
  await deleteJob(
    req.params.id,
    req.user._id
  );

  return res.status(200).json(
    new ApiResponse(
      200,
      null,
      "Job deleted successfully"
    )
  );
});

export const searchJobsController =
  asyncHandler(async (req, res) => {

    const result =
      await searchJobs(req.query);

    return res.status(200).json(
      new ApiResponse(
        200,
        result,
        "Jobs fetched successfully"
      )
    );
  });