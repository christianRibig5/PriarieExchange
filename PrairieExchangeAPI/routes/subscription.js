const { Router } = require("express");
const {
  create_subscription,
  get_a_product_subscription,
  get_a_subscription,
  get_all_subscriptions,
} = require("../controllers/subscriptionController");
const { requireAuth } = require("../middlewares/auth");
const { currentUser } = require("../middlewares/currentUser");

const router = Router();

router.post("/subscribe", requireAuth, currentUser, create_subscription);
router.get(
  "/get-product-subscriptions/:productId",
  requireAuth,
  currentUser,
  get_a_product_subscription
);
router.get(
  "/get-subscription/:subscriptionId",
  requireAuth,
  currentUser,
  get_a_subscription
);
router.get(
  "/get-subscriptions",
  requireAuth,
  currentUser,
  get_all_subscriptions
);

module.exports = router;
