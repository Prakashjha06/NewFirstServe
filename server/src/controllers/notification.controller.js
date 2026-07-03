import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import {
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  getUnreadCount,
} from "../services/notification.service.js";

export const getNotificationsController =
  asyncHandler(async (req, res) => {
    const notifications = await getNotifications(req.user._id);

    return res.status(200).json(
      new ApiResponse(
        200,
        notifications,
        "Notifications fetched successfully"
      )
    );
  });

export const markAsReadController =
  asyncHandler(async (req, res) => {
    const notification = await markAsRead(
      req.params.id,
      req.user._id
    );

    return res.status(200).json(
      new ApiResponse(
        200,
        notification,
        "Notification marked as read"
      )
    );
  });

export const markAllAsReadController =
  asyncHandler(async (req, res) => {
    await markAllAsRead(req.user._id);

    return res.status(200).json(
      new ApiResponse(
        200,
        null,
        "All notifications marked as read"
      )
    );
  });

export const deleteNotificationController =
  asyncHandler(async (req, res) => {
    await deleteNotification(
      req.params.id,
      req.user._id
    );

    return res.status(200).json(
      new ApiResponse(
        200,
        null,
        "Notification deleted successfully"
      )
    );
  });

export const unreadCountController =
  asyncHandler(async (req, res) => {
    const count = await getUnreadCount(req.user._id);

    return res.status(200).json(
      new ApiResponse(
        200,
        { unread: count },
        "Unread count fetched successfully"
      )
    );
  });