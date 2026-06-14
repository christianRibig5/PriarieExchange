const { Router } = require("express");
const {
  get_countries,
  get_states,
  get_cities,
  get_a_country,
  get_a_state,
  get_a_city,
  create_a_country,
  create_a_state,
  create_a_city,
  update_a_country,
  update_a_state,
  update_a_city,
  delete_a_country,
  delete_a_state,
  delete_a_city,
} = require("../controllers/countryController");
const { requireAuth } = require("../middlewares/auth");

const router = Router();

router.get("/countries", get_countries);
router.get("/states", get_states);
router.get("/cities", get_cities);
router.get("/country/:countryId", get_a_country);
router.get("/state/:stateId", get_a_state);
router.get("/city/:cityId", get_a_city);
router.post("/country", requireAuth, create_a_country);
router.post("/state", requireAuth, create_a_state);
router.post("/city", requireAuth, create_a_city);
router.post("/update-country", requireAuth, update_a_country);
router.post("/update-state", requireAuth, update_a_state);
router.post("/update-city", requireAuth, update_a_city);
router.delete("/delete-country/:countryId", requireAuth, delete_a_country);
router.delete("/delete-state/:stateId", requireAuth, delete_a_state);
router.delete("/delete-city/:cityId", requireAuth, delete_a_city);

module.exports = router;
