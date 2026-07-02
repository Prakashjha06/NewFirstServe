import express from "express";
import protect from "../middleware/auth.middleware.js";

import {
  recruiterDashboardController,
} from "../controllers/dashboard.controller.js";

const router = express.Router();

router.get(
  "/recruiter",
  protect,
  recruiterDashboardController
);

export default router;