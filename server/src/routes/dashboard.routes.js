import express from "express";
import protect from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";

import {
  recruiterDashboardController,
} from "../controllers/dashboard.controller.js";

const router = express.Router();

router.get(
  "/recruiter",
  protect,
  authorize("recruiter", "admin"),
  recruiterDashboardController
);

export default router;