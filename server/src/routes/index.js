import { Router } from "express";

import authRoutes from "./auth.routes.js";
import userRoutes from "./user.routes.js";
import jobRoutes from "./job.routes.js";
import companyRoutes from "./company.routes.js";
import applicationRoutes from "./application.routes.js";
import dashboardRoutes from "./dashboard.routes.js";
import notificationRoutes from "./notification.routes.js";
import adminRoutes from "./admin.routes.js";
import interviewRoutes from "./interview.routes.js";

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
router.use("/notifications", notificationRoutes);
router.use("/admin",adminRoutes);
router.use("/interviews", interviewRoutes);

export default router;