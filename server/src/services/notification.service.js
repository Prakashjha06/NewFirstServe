import Notification from "../models/Notification.js";
import ApiError from "../utils/ApiError.js";

// ===============================
// Create Notification
// ===============================
export const createNotification = async (
  user,
  title,
  message,
  type = "SYSTEM"
) => {
  console.log("========== Notification ==========");
  console.log("User:", user);
  console.log("Title:", title);
  console.log("Message:", message);

  const notification = await Notification.create({
    user,
    title,
    message,
    type,
  });

  console.log("Notification Created Successfully");
  console.log(notification);

  return notification;
};

// ===============================
// Get Notifications
// ===============================
export const getNotifications = async (userId) => {
  return await Notification.find({
    user: userId,
  }).sort({
    createdAt: -1,
  });
};

// ===============================
// Mark One Notification Read
// ===============================
export const markAsRead = async (
  notificationId,
  userId
) => {
  const notification =
    await Notification.findOne({
      _id: notificationId,
      user: userId,
    });

  if (!notification) {
    throw new ApiError(
      404,
      "Notification not found"
    );
  }

  notification.isRead = true;

  await notification.save();

  return notification;
};

// ===============================
// Mark All Notifications Read
// ===============================
export const markAllAsRead = async (
  userId
) => {
  await Notification.updateMany(
    {
      user: userId,
      isRead: false,
    },
    {
      isRead: true,
    }
  );

  return true;
};

// ===============================
// Delete Notification
// ===============================
export const deleteNotification = async (
  notificationId,
  userId
) => {
  const notification =
    await Notification.findOne({
      _id: notificationId,
      user: userId,
    });

  if (!notification) {
    throw new ApiError(
      404,
      "Notification not found"
    );
  }

  await notification.deleteOne();

  return true;
};

// ===============================
// Unread Notification Count
// ===============================
export const getUnreadCount = async (
  userId
) => {
  return await Notification.countDocuments({
    user: userId,
    isRead: false,
  });
};