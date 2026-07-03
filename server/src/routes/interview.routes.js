import express from "express";
import protect from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";

import {
  scheduleInterviewController,
  getMyInterviewsController,
  getRecruiterInterviewsController,
  updateInterviewController,
  deleteInterviewController,
} from "../controllers/interview.controller.js";

const router = express.Router();

// Recruiter schedules interview
router.post(
  "/",
  protect,
  authorize("recruiter"),
  scheduleInterviewController
);

// Student views own interviews
router.get(
  "/my",
  protect,
  authorize("student"),
  getMyInterviewsController
);

// Recruiter views all interviews
router.get(
  "/recruiter",
  protect,
  authorize("recruiter"),
  getRecruiterInterviewsController
);

// Recruiter updates interview
router.put(
  "/:interviewId",
  protect,
  authorize("recruiter"),
  updateInterviewController
);

// Recruiter deletes interview
router.delete(
  "/:interviewId",
  protect,
  authorize("recruiter"),
  deleteInterviewController
);

export default router;