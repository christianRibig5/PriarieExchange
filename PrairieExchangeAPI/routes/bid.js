const { Router } = require("express");
const {
  get_all_bids,
  get_my_bids,
  get_bidded_products,
  get_a_product_bids,
  get_a_product_bid,
  create_bid,
  delete_product_bid,
} = require("../controllers/bidController");
const { requireAuth } = require("../middlewares/auth");
const { currentUser } = require("../middlewares/currentUser");

const router = Router();

router.post("/bid-for-product", requireAuth, currentUser, create_bid);
router.get("/get-all-product-bids", requireAuth, currentUser, get_all_bids);
router.get("/get-my-bids", requireAuth, currentUser, get_my_bids);
router.get(
  "/get-bidded-products",
  requireAuth,
  currentUser,
  get_bidded_products
);
router.get(
  "/get-product-bids/:productId",
  requireAuth,
  currentUser,
  get_a_product_bids
);
router.get(
  "/get-product-bid/:productBidId",
  requireAuth,
  currentUser,
  get_a_product_bid
);
router.delete(
  "/delete-bid/:productBidId",
  requireAuth,
  currentUser,
  delete_product_bid
);

module.exports = router;
