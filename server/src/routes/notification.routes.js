import express from "express";

import protect from "../middleware/auth.middleware.js";

import {
  getNotificationsController,
  markAsReadController,
  markAllAsReadController,
  deleteNotificationController,
  unreadCountController,
} from "../controllers/notification.controller.js";

const router = express.Router();

router.get(
  "/",
  protect,
  getNotificationsController
);

router.get(
  "/unread-count",
  protect,
  unreadCountController
);

router.put(
  "/:id/read",
  protect,
  markAsReadController
);

router.put(
  "/read-all",
  protect,
  markAllAsReadController
);

router.delete(
  "/:id",
  protect,
  deleteNotificationController
);

export default router;