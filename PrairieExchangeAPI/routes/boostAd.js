const { Router } = require("express");
const {
  get_boost_ads,
  get_boost_ad,
  create_boost_ad,
  update_boost_ad,
  delete_boost_ad,
  get_product_boosts,
  get_product_boost,
  get_my_product_boost,
  update_product_boost,
} = require("../controllers/boostAdsModelController");
const { requireAuth } = require("../middlewares/auth");
const { currentUser } = require("../middlewares/currentUser");

const router = Router();

router.post("/create-boost-ad", requireAuth, currentUser, create_boost_ad);
router.post(
  "/update-boost-ad/:boostAdsModelId",
  requireAuth,
  currentUser,
  update_boost_ad
);
router.post(
  "/delete-boost-ad/:boostAdsModelId",
  requireAuth,
  currentUser,
  delete_boost_ad
);
router.post(
  "/update-product-boost",
  requireAuth,
  currentUser,
  update_product_boost
);
router.get("/get-boost-ads", requireAuth, currentUser, get_boost_ads);
router.get(
  "/get-boost-ad/:boostAdsModelId",
  requireAuth,
  currentUser,
  get_boost_ad
);
router.get("/get-product-boosts", requireAuth, currentUser, get_product_boosts);
router.get(
  "/get-product-boost/:availableProductBoostId",
  requireAuth,
  currentUser,
  get_product_boost
);
router.get(
  "/get-my-product-boost",
  requireAuth,
  currentUser,
  get_my_product_boost
);

module.exports = router;
