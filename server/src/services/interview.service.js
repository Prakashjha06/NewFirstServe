// import Interview from "../models/Interview.js";
// import Application from "../models/Application.js";
// import ApiError from "../utils/ApiError.js";
// import { createNotification } from "./notification.service.js";

// // ===============================
// // Schedule Interview
// // ===============================
// export const scheduleInterview = async (
//   recruiterId,
//   interviewData
// ) => {
//   const {
//     applicationId,
//     interviewDate,
//     meetingLink,
//     interviewType,
//     location,
//     notes,
//   } = interviewData;

//   const application = await Application.findById(
//     applicationId
//   )
//     .populate("job")
//     .populate("applicant");

//   if (!application) {
//     throw new ApiError(404, "Application not found");
//   }

//   if (
//     application.job.recruiter.toString() !==
//     recruiterId.toString()
//   ) {
//     throw new ApiError(
//       403,
//       "You are not authorized"
//     );
//   }

//   const interview = await Interview.create({
//     application: application._id,
//     job: application.job._id,
//     recruiter: recruiterId,
//     student: application.applicant._id,
//     interviewDate,
//     meetingLink,
//     interviewType,
//     location,
//     notes,
//   });

//   application.status = "Interview Scheduled";
//   await application.save();

//   await createNotification(
//     application.applicant._id,
//     "Interview Scheduled",
//     `Your interview for "${application.job.title}" has been scheduled.`,
//     "INTERVIEW"
//   );

//   return interview;
// };

// // ===============================
// // Student Interviews
// // ===============================
// export const getStudentInterviews = async (
//   studentId
// ) => {
//   return await Interview.find({
//     student: studentId,
//   })
//     .populate("job")
//     .populate("recruiter", "fullName email")
//     .sort({
//       interviewDate: 1,
//     });
// };

// // ===============================
// // Recruiter Interviews
// // ===============================
// export const getRecruiterInterviews =
//   async (recruiterId) => {
//     return await Interview.find({
//       recruiter: recruiterId,
//     })
//       .populate("student", "fullName email")
//       .populate("job")
//       .sort({
//         interviewDate: 1,
//       });
//   };

// // ===============================
// // Update Interview
// // ===============================
// export const updateInterview = async (
//   interviewId,
//   recruiterId,
//   data
// ) => {
//   const interview =
//     await Interview.findById(interviewId);

//   if (!interview) {
//     throw new ApiError(
//       404,
//       "Interview not found"
//     );
//   }

//   if (
//     interview.recruiter.toString() !==
//     recruiterId.toString()
//   ) {
//     throw new ApiError(
//       403,
//       "Unauthorized"
//     );
//   }

//   Object.assign(interview, data);

//   await interview.save();

//   return interview;
// };

// // ===============================
// // Cancel Interview
// // ===============================
// export const cancelInterview = async (
//   interviewId,
//   recruiterId
// ) => {
//   const interview =
//     await Interview.findById(interviewId);

//   if (!interview) {
//     throw new ApiError(
//       404,
//       "Interview not found"
//     );
//   }

//   if (
//     interview.recruiter.toString() !==
//     recruiterId.toString()
//   ) {
//     throw new ApiError(
//       403,
//       "Unauthorized"
//     );
//   }

//   interview.status = "Cancelled";

//   await interview.save();

//   return interview;
// };


import Interview from "../models/Interview.js";
import Application from "../models/Application.js";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import { createNotification } from "./notification.service.js";
import { sendInterviewEmail } from "../utils/interviewEmail.js";

export const scheduleInterview = async (
  recruiterId,
  applicationId,
  interviewDate,
  mode,
  meetingLink,
  venue,
  notes
) => {

  const application = await Application.findById(applicationId)
    .populate("job")
    .populate("applicant");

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

  const existingInterview =
    await Interview.findOne({
      application: applicationId,
    });

  if (existingInterview) {
    throw new ApiError(
      400,
      "Interview already scheduled"
    );
  }

  const interview =
    await Interview.create({
      application: applicationId,
      recruiter: recruiterId,
      student: application.applicant._id,
      job: application.job._id,
      interviewDate,
      mode,
      meetingLink,
      venue,
      notes,
    });

  // Notification
  await createNotification(
    application.applicant._id,
    "Interview Scheduled",
    `Your interview for "${application.job.title}" has been scheduled.`,
    "INTERVIEW"
  );

  // Email
  await sendInterviewEmail(
    application.applicant.email,
    application.applicant.fullName,
    application.job.title,
    interviewDate,
    mode,
    meetingLink,
    venue
  );

  return interview;
};

// ===============================
// Get Student Interviews
// ===============================
export const getMyInterviews = async (studentId) => {
  return await Interview.find({
    student: studentId,
  })
    .populate("job", "title company")
    .populate("recruiter", "fullName email")
    .sort({
      interviewDate: 1,
    });
};

// ===============================
// Get Recruiter Interviews
// ===============================
export const getRecruiterInterviews = async (
  recruiterId
) => {
  return await Interview.find({
    recruiter: recruiterId,
  })
    .populate("student", "fullName email phone")
    .populate("job", "title company")
    .sort({
      interviewDate: 1,
    });
};

// ===============================
// Update Interview
// ===============================
export const updateInterview = async (
  interviewId,
  recruiterId,
  data
) => {
  const interview =
    await Interview.findById(interviewId);

  if (!interview) {
    throw new ApiError(
      404,
      "Interview not found"
    );
  }

  if (
    interview.recruiter.toString() !==
    recruiterId.toString()
  ) {
    throw new ApiError(
      403,
      "You are not authorized"
    );
  }

  Object.assign(interview, data);

  await interview.save();

  return interview;
};

// ===============================
// Delete Interview
// ===============================
export const deleteInterview = async (
  interviewId,
  recruiterId
) => {
  const interview =
    await Interview.findById(interviewId);

  if (!interview) {
    throw new ApiError(
      404,
      "Interview not found"
    );
  }

  if (
    interview.recruiter.toString() !==
    recruiterId.toString()
  ) {
    throw new ApiError(
      403,
      "You are not authorized"
    );
  }

  await interview.deleteOne();

  return true;
};


