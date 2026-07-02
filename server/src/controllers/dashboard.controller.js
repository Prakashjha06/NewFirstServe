import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import { getRecruiterDashboard } from "../services/dashboard.service.js";

export const recruiterDashboardController =
  asyncHandler(async (req, res) => {

    const dashboard = await getRecruiterDashboard(
      req.user._id
    );

    return res.status(200).json(
      new ApiResponse(
        200,
        dashboard,
        "Dashboard fetched successfully"
      )
    );
  });