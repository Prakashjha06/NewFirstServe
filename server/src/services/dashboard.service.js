import Job from "../models/Job.js";
import Company from "../models/Company.js";
import Application from "../models/Application.js";

export const getRecruiterDashboard = async (recruiterId) => {
  const totalJobs = await Job.countDocuments({
    recruiter: recruiterId,
  });

  const totalCompanies = await Company.countDocuments({
    owner: recruiterId,
  });

  const jobs = await Job.find({
    recruiter: recruiterId,
  }).select("_id");

  const jobIds = jobs.map((job) => job._id);

  const totalApplications = await Application.countDocuments({
    job: { $in: jobIds },
  });

  const pendingApplications = await Application.countDocuments({
    job: { $in: jobIds },
    status: "Pending",
  });

  const shortlistedApplications = await Application.countDocuments({
    job: { $in: jobIds },
    status: "Shortlisted",
  });

  const acceptedApplications = await Application.countDocuments({
    job: { $in: jobIds },
    status: "Accepted",
  });

  const rejectedApplications = await Application.countDocuments({
    job: { $in: jobIds },
    status: "Rejected",
  });

  return {
    totalJobs,
    totalCompanies,
    totalApplications,
    pendingApplications,
    shortlistedApplications,
    acceptedApplications,
    rejectedApplications,
  };
};