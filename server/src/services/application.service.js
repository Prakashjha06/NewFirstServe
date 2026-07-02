import Application from "../models/Application.js";
import Job from "../models/Job.js";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";

export const applyJob = async (
  applicantId,
  jobId,
  coverLetter
) => {
  // Check Job
  const job = await Job.findById(jobId);

  if (!job) {
    throw new ApiError(404, "Job not found");
  }

  // Check User
  const user = await User.findById(applicantId);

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

  // Add Applicant to Job
  job.applicants.push(applicantId);

  await job.save({
    validateBeforeSave: false,
  });

  return application;
};

export const getMyApplications = async (userId) => {
  const applications = await Application.find({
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

  return applications;
};

export const getJobApplications = async (jobId, recruiterId) => {
  const job = await Job.findOne({
    _id: jobId,
    recruiter: recruiterId,
  });

  if (!job) {
    throw new ApiError(404, "Job not found");
  }

  const applications = await Application.find({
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

  return applications;
};

export const updateApplicationStatus = async (
  applicationId,
  recruiterId,
  status
) => {
  const application = await Application.findById(applicationId)
    .populate("job");

  if (!application) {
    throw new ApiError(404, "Application not found");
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

  return application;
};