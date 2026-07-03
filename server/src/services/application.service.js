import Application from "../models/Application.js";
import Job from "../models/Job.js";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import { createNotification } from "./notification.service.js";

// ===============================
// Apply Job
// ===============================
export const applyJob = async (
  applicantId,
  jobId,
  coverLetter
) => {
  console.log("========== APPLY JOB START ==========");

  // Check Job
  const job = await Job.findById(jobId);

  console.log("Job:", job?._id);

  if (!job) {
    throw new ApiError(404, "Job not found");
  }

  // Check User
  const user = await User.findById(applicantId);

  console.log("User:", user?.fullName);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  // Resume Required
  if (!user.resume) {
    throw new ApiError(
      400,
      "Please upload your resume first."
    );
  }

  // Prevent Duplicate Applications
  const existingApplication =
    await Application.findOne({
      applicant: applicantId,
      job: jobId,
    });

  console.log("Existing Application:", existingApplication);

  if (existingApplication) {
    throw new ApiError(
      400,
      "You have already applied for this job."
    );
  }

  // Create Application
  const application =
    await Application.create({
      applicant: applicantId,
      job: jobId,
      resume: user.resume,
      coverLetter,
    });

  console.log("Application Created:", application._id);

  // Create Notification
  console.log("Creating Notification...");

  const notification =
    await createNotification(
      job.recruiter,
      "New Job Application",
      `${user.fullName} applied for "${job.title}"`,
      "APPLICATION"
    );

  console.log("Notification Created:", notification._id);

  // Add Applicant to Job
  job.applicants.push(applicantId);

  await job.save({
    validateBeforeSave: false,
  });

  console.log("Job Updated");
  console.log("========== APPLY JOB END ==========");

  return application;
};

// ===============================
// Get My Applications
// ===============================
export const getMyApplications = async (
  userId
) => {
  return await Application.find({
    applicant: userId,
  })
    .populate({
      path: "job",
      populate: {
        path: "company",
      },
    })
    .sort({
      createdAt: -1,
    });
};

// ===============================
// Get Applications of One Job
// ===============================
export const getJobApplications = async (
  jobId,
  recruiterId
) => {
  const job = await Job.findOne({
    _id: jobId,
    recruiter: recruiterId,
  });

  if (!job) {
    throw new ApiError(404, "Job not found");
  }

  return await Application.find({
    job: jobId,
  })
    .populate(
      "applicant",
      "fullName email phone resume college cgpa skills"
    )
    .populate(
      "job",
      "title company"
    );
};

// ===============================
// Update Application Status
// ===============================
export const updateApplicationStatus = async (
  applicationId,
  recruiterId,
  status
) => {
  const application =
    await Application.findById(
      applicationId
    ).populate("job");

  if (!application) {
    throw new ApiError(
      404,
      "Application not found"
    );
  }

  if (
    application.job.recruiter.toString() !==
    recruiterId.toString()
  ) {
    throw new ApiError(
      403,
      "You are not authorized"
    );
  }

  application.status = status;

  await application.save();

  console.log("Updating Status Notification...");

  const notification =
    await createNotification(
      application.applicant,
      "Application Status Updated",
      `Your application for "${application.job.title}" has been ${status}.`,
      "APPLICATION"
    );

  console.log("Notification Created:", notification._id);

  return application;
};