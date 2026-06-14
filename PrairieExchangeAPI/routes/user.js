const { Router } = require("express");
const {
  update_profile_details,
  get_users,
  get_user,
  get_me,
  toggle_enable_chat,
  toggle_enable_feedback,
  toggle_enable_recommendations,
  toggle_enable_ads,
  toggle_enable_SMS,
  toggle_enable_web_notifications,
  change_phone_number,
  change_email,
  change_user_role,
  request_phone_number_change,
  get_user_number_requests,
  approve_number_change,
  update_user_business,
  update_user_work_time,
  update_user_work_days,
  disable_account,
  update_user_role,
} = require("../controllers/userController");
const { requireAuth } = require("../middlewares/auth");
const { currentUser } = require("../middlewares/currentUser");

const router = Router();

router.post(
  "/update-profile",
  requireAuth,
  currentUser,
  update_profile_details
);
router.post("/enable-chat", requireAuth, currentUser, toggle_enable_chat);
router.post(
  "/enable-feedback",
  requireAuth,
  currentUser,
  toggle_enable_feedback
);
router.post(
  "/enable-recommendations",
  requireAuth,
  currentUser,
  toggle_enable_recommendations
);
router.post("/enable-ads", requireAuth, currentUser, toggle_enable_ads);
router.post("/enable-sms", requireAuth, currentUser, toggle_enable_SMS);
router.post(
  "/enable-web-notifications",
  requireAuth,
  currentUser,
  toggle_enable_web_notifications
);
router.post(
  "/change-phone-number",
  requireAuth,
  currentUser,
  change_phone_number
);
router.post("/change-email", requireAuth, currentUser, change_email);
router.post("/change-role", requireAuth, currentUser, change_user_role);
router.post("/update-user-role", requireAuth, update_user_role);
router.post(
  "/request-number-change",
  requireAuth,
  currentUser,
  request_phone_number_change
);
router.post("/approve-number-change", requireAuth, approve_number_change);
router.post(
  "/update-user-business",
  requireAuth,
  currentUser,
  update_user_business
);
router.post(
  "/update-user-work-time",
  requireAuth,
  currentUser,
  update_user_work_time
);
router.post(
  "/update-user-work-days",
  requireAuth,
  currentUser,
  update_user_work_days
);
router.post("/disable-account", requireAuth, currentUser, disable_account);
router.get("/users", requireAuth, get_users);
router.get("/user/me", requireAuth, currentUser, get_me);
router.get(
  "/user/number-change-requests",
  requireAuth,
  currentUser,
  get_user_number_requests
);
router.get("/user/:userId", requireAuth, get_user);

module.exports = router;
