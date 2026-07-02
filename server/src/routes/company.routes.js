import express from "express";
import protect from "../middleware/auth.middleware.js";

import {
  createCompanyController,
  getAllCompaniesController,
  getCompanyByIdController,
} from "../controllers/company.controller.js";

const router = express.Router();

router
  .route("/")
  .post(protect, createCompanyController)
  .get(getAllCompaniesController);

router.get(
  "/:id",
  getCompanyByIdController
);

export default router;