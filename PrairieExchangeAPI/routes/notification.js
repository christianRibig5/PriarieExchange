const { Router } = require("express");
const {
  get_notification_types,
  get_notification_type,
  create_notification_type,
  update_notification_type,
  delete_notification_type,
  get_all_notifications,
  get_my_notifications,
  get_a_notification,
  create_notification,
  mark_as_read,
  delete_notification,
  mark_all_as_read,
} = require("../controllers/notificationController");
const { requireAuth } = require("../middlewares/auth");
const { currentUser } = require("../middlewares/currentUser");

const router = Router();

router.get(
  "/get-notification-types",
  requireAuth,
  currentUser,
  get_notification_types
);
router.get(
  "/get-notification-type/:notificationTypeId",
  requireAuth,
  currentUser,
  get_notification_type
);
router.post(
  "/create-notification-type",
  requireAuth,
  currentUser,
  create_notification_type
);
router.post(
  "/update-notification-type/:notificationTypeId",
  requireAuth,
  currentUser,
  update_notification_type
);
router.delete(
  "/delete-notification-type/:notificationTypeId",
  requireAuth,
  currentUser,
  delete_notification_type
);

// Notifications
router.get(
  "/get-notifications",
  requireAuth,
  currentUser,
  get_all_notifications
);
router.get(
  "/get-my-notifications",
  requireAuth,
  currentUser,
  get_my_notifications
);
router.get(
  "/get-notification/:notificationId",
  requireAuth,
  currentUser,
  get_a_notification
);
router.post(
  "/create-notification",
  requireAuth,
  currentUser,
  create_notification
);
router.post(
  "/mark-as-read/:notificationId",
  // requireAuth,
  // currentUser,
  mark_as_read
);
router.post("/mark-all-as-read", requireAuth, currentUser, mark_all_as_read);
router.delete(
  "/delete-notification/:notificationId",
  // requireAuth,
  // currentUser,
  delete_notification
);

module.exports = router;
