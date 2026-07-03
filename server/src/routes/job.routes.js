import express from "express";

import protect from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";

import {
  createJobController,
  getAllJobsController,
  getJobController,
  updateJobController,
  deleteJobController,
  searchJobsController,
} from "../controllers/job.controller.js";

const router = express.Router();

router
  .route("/")
  .post(
    protect,
    authorize("recruiter", "admin"),
    createJobController
    )
  .get(getAllJobsController);

router.get(
  "/search",
  searchJobsController
);

router
  .route("/:id")
  .get(getJobController)
  .put(protect, updateJobController)
  .delete(protect, deleteJobController);

export default router;