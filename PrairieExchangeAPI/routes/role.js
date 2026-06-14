const { Router } = require("express");
const {
  get_roles,
  get_role,
  create_role,
  update_role,
  delete_role,
} = require("../controllers/roleController");

const router = Router();

router.post("/role", create_role);
router.get("/roles", get_roles);
router.get("/role/:roleId", get_role);
router.put("/role/:roleId", update_role);
router.delete("/role/:roleId", delete_role);

module.exports = router;
