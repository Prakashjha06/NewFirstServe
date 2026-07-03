import express from "express";
import protect from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";

import {
  applyJobController,
  getMyApplicationsController,
  getJobApplicationsController,
  updateApplicationStatusController,
} from "../controllers/application.controller.js";

const router = express.Router();

router.post(
  "/apply",
  protect,
  authorize("student"),
  applyJobController
);

router.get(
  "/my",
  protect,
  getMyApplicationsController
);

router.get(
  "/job/:jobId",
  protect,
  getJobApplicationsController
);

router.put(
  "/:applicationId/status",
  protect,
  updateApplicationStatusController
);

export default router;