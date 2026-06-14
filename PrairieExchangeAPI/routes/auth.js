const { Router } = require("express");
const {
  create_user,
  create_admin,
  login,
  adminLogin,
  change_password,
  send_reset_password_mail,
  verify_reset_password,
  reset_password,
  send_phone_otp,
  verify_otp,
  send_email_code,
  verify_email_code,
  verify_account,
  verify_admin_login,
} = require("../controllers/authController");
const { requireAuth } = require("../middlewares/auth");
const { currentUser } = require("../middlewares/currentUser");

const router = Router();

router.post("/sign-up", create_user);
router.post("/sign-up-admin", create_admin);
router.post("/login", login);
router.post("/login-admin", adminLogin);
router.post("/send-reset-password-mail", send_reset_password_mail);
router.post("/reset-password/:userId", reset_password);
router.post("/change-password", requireAuth, currentUser, change_password);
router.post("/send-otp", requireAuth, currentUser, send_phone_otp);
router.post("/verify-otp", requireAuth, currentUser, verify_otp);
router.post("/send-email-code", requireAuth, currentUser, send_email_code);
router.post("/verify-email-code", requireAuth, currentUser, verify_email_code);
router.get("/verify-password/:token", verify_reset_password);
router.get("/verify/:token", verify_account);
router.post("/verify-admin-login", verify_admin_login);

module.exports = router;
