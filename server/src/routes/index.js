import { Router } from "express";

import authRoutes from "./auth.routes.js";
import userRoutes from "./user.routes.js";
import jobRoutes from "./job.routes.js";
import companyRoutes from "./company.routes.js";
import applicationRoutes from "./application.routes.js";
import dashboardRoutes from "./dashboard.routes.js";

const router = Router();

// router.use(
//   "/auth",
//   authRoutes
// );

// router.use(
//   "/users",
//   userRoutes
// );

// router.use(
//     "/jobs",
//     jobRoutes
// );

// router.use(
//     "/companies", 
//     companyRoutes
// );

// router.use(
//   "/applications",
//   applicationRoutes
// );


router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/companies", companyRoutes);
router.use("/jobs", jobRoutes);
router.use("/applications", applicationRoutes);
router.use("/dashboard", dashboardRoutes);

export default router;