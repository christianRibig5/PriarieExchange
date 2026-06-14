const { Router } = require("express");
const {
  seedCountryStateCity,
  default_data,
  test,
  googleFileUpload,
} = require("../controllers/appController");

const router = Router();

router.post("/seedDefaultCountryData", seedCountryStateCity);
router.post("/image", googleFileUpload);
router.get("/default", default_data);
// router.post("/test", test);

module.exports = router;
