// import asyncHandler from "../utils/asyncHandler.js";
// import ApiResponse from "../utils/ApiResponse.js";

// import {
//   scheduleInterview,
//   getStudentInterviews,
//   getRecruiterInterviews,
//   updateInterview,
//   cancelInterview,
// } from "../services/interview.service.js";

// // Schedule Interview
// export const scheduleInterviewController =
//   asyncHandler(async (req, res) => {
//     const interview = await scheduleInterview(
//       req.user._id,
//       req.body
//     );

//     return res.status(201).json(
//       new ApiResponse(
//         201,
//         interview,
//         "Interview scheduled successfully"
//       )
//     );
//   });

// // Student Interviews
// export const getStudentInterviewsController =
//   asyncHandler(async (req, res) => {
//     const interviews =
//       await getStudentInterviews(req.user._id);

//     return res.status(200).json(
//       new ApiResponse(
//         200,
//         interviews,
//         "Student interviews fetched successfully"
//       )
//     );
//   });

// // Recruiter Interviews
// export const getRecruiterInterviewsController =
//   asyncHandler(async (req, res) => {
//     const interviews =
//       await getRecruiterInterviews(req.user._id);

//     return res.status(200).json(
//       new ApiResponse(
//         200,
//         interviews,
//         "Recruiter interviews fetched successfully"
//       )
//     );
//   });

// // Update Interview
// export const updateInterviewController =
//   asyncHandler(async (req, res) => {
//     const interview = await updateInterview(
//       req.params.id,
//       req.user._id,
//       req.body
//     );

//     return res.status(200).json(
//       new ApiResponse(
//         200,
//         interview,
//         "Interview updated successfully"
//       )
//     );
//   });

// // Cancel Interview
// export const cancelInterviewController =
//   asyncHandler(async (req, res) => {
//     const interview = await cancelInterview(
//       req.params.id,
//       req.user._id
//     );

//     return res.status(200).json(
//       new ApiResponse(
//         200,
//         interview,
//         "Interview cancelled successfully"
//       )
//     );
//   });







import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import {
  scheduleInterview,
  getMyInterviews,
  getRecruiterInterviews,
  updateInterview,
  deleteInterview,
} from "../services/interview.service.js";

// ===============================
// Schedule Interview
// ===============================
export const scheduleInterviewController =
  asyncHandler(async (req, res) => {

    const {
      applicationId,
      interviewDate,
      mode,
      meetingLink,
      venue,
      notes,
    } = req.body;

    const interview =
      await scheduleInterview(
        req.user._id,
        applicationId,
        interviewDate,
        mode,
        meetingLink,
        venue,
        notes
      );

    return res.status(201).json(
      new ApiResponse(
        201,
        interview,
        "Interview scheduled successfully"
      )
    );
  });

// ===============================
// Student Interviews
// ===============================
export const getMyInterviewsController =
  asyncHandler(async (req, res) => {

    const interviews =
      await getMyInterviews(req.user._id);

    return res.status(200).json(
      new ApiResponse(
        200,
        interviews,
        "Interviews fetched successfully"
      )
    );
  });

// ===============================
// Recruiter Interviews
// ===============================
export const getRecruiterInterviewsController =
  asyncHandler(async (req, res) => {

    const interviews =
      await getRecruiterInterviews(
        req.user._id
      );

    return res.status(200).json(
      new ApiResponse(
        200,
        interviews,
        "Interviews fetched successfully"
      )
    );
  });

// ===============================
// Update Interview
// ===============================
export const updateInterviewController =
  asyncHandler(async (req, res) => {

    const interview =
      await updateInterview(
        req.params.interviewId,
        req.user._id,
        req.body
      );

    return res.status(200).json(
      new ApiResponse(
        200,
        interview,
        "Interview updated successfully"
      )
    );
  });

// ===============================
// Delete Interview
// ===============================
export const deleteInterviewController =
  asyncHandler(async (req, res) => {

    await deleteInterview(
      req.params.interviewId,
      req.user._id
    );

    return res.status(200).json(
      new ApiResponse(
        200,
        null,
        "Interview deleted successfully"
      )
    );
  });