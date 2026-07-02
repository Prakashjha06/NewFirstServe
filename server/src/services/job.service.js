import Job from "../models/Job.js";
import ApiError from "../utils/ApiError.js";

export const createJob = async (jobData, recruiterId) => {
  return await Job.create({
    ...jobData,
    recruiter: recruiterId,
  });
};

export const getAllJobs = async () => {
  return await Job.find()
    .populate("company")
    .populate("recruiter", "-password -refreshToken")
    .sort({ createdAt: -1 });
};

export const getJobById = async (jobId) => {
  const job = await Job.findById(jobId)
    .populate("company")
    .populate("recruiter", "-password -refreshToken");

  if (!job) {
    throw new ApiError(404, "Job not found");
  }

  return job;
};

export const updateJob = async (
  jobId,
  recruiterId,
  updateData
) => {
  const job = await Job.findById(jobId);

  if (!job) {
    throw new ApiError(404, "Job not found");
  }

  if (job.recruiter.toString() !== recruiterId.toString()) {
    throw new ApiError(
      403,
      "You are not authorized to update this job"
    );
  }

  Object.assign(job, updateData);

  await job.save();

  return job;
};

export const deleteJob = async (
  jobId,
  recruiterId
) => {
  const job = await Job.findById(jobId);

  if (!job) {
    throw new ApiError(404, "Job not found");
  }

  if (job.recruiter.toString() !== recruiterId.toString()) {
    throw new ApiError(
      403,
      "You are not authorized to delete this job"
    );
  }

  await job.deleteOne();

  return true;
};

export const searchJobs = async (query) => {
  const {
    keyword,
    location,
    experience,
    jobType,
    minSalary,
    maxSalary,
    page = 1,
    limit = 10,
    sort = "latest",
  } = query;

  const filter = {};

  // Keyword Search
  if (keyword) {
    filter.$or = [
      { title: { $regex: keyword, $options: "i" } },
      { description: { $regex: keyword, $options: "i" } },
      { skills: { $regex: keyword, $options: "i" } },
    ];
  }

  // Location
  if (location) {
    filter.location = {
      $regex: location,
      $options: "i",
    };
  }

  // Experience
  if (experience) {
    filter.experience = experience;
  }

  // Job Type
  if (jobType) {
    filter.jobType = jobType;
  }

  // Salary
  if (minSalary || maxSalary) {
    filter.salary = {};

    if (minSalary)
      filter.salary.$gte = Number(minSalary);

    if (maxSalary)
      filter.salary.$lte = Number(maxSalary);
  }

  let sortOption = { createdAt: -1 };

  if (sort === "salary") {
    sortOption = { salary: -1 };
  }

  const jobs = await Job.find(filter)
    .populate("company")
    .populate(
      "recruiter",
      "fullName email"
    )
    .sort(sortOption)
    .skip((page - 1) * limit)
    .limit(Number(limit));

  const totalJobs = await Job.countDocuments(filter);

  return {
    jobs,
    totalJobs,
    currentPage: Number(page),
    totalPages: Math.ceil(totalJobs / limit),
  };
};