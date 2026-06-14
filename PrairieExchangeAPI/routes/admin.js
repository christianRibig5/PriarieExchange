const { Router } = require("express");
const {
  get_admins,
  get_an_admin,
  get_logged_in_admin,
} = require("../controllers/adminController");
const { isAdmin } = require("../middlewares/isAdmin");

const router = Router();

// router.get("/", home);
router.get("/admins", isAdmin, get_admins);
router.get("/admin", isAdmin, get_logged_in_admin);
router.get("/admin/:adminId", isAdmin, get_an_admin);
// router.post("/test", test);

module.exports = router;
