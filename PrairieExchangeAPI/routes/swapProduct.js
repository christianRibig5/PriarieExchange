const { Router } = require("express");
const {
  get_all_swap_products,
  get_swap_product,
  get_swap_products_by_product_id,
  get_swap_products_by_user_id,
  get_my_swap_products,
  create_swap_product,
  update_swap_product,
  delete_swap_product,
} = require("../controllers/swapProductController");
const { requireAuth } = require("../middlewares/auth");
const { currentUser } = require("../middlewares/currentUser");

const router = Router();

router.post("/swap-product", requireAuth, currentUser, create_swap_product);
router.post(
  "/update-swap-product",
  requireAuth,
  currentUser,
  update_swap_product
);
router.get(
  "/all-swap-products",
  requireAuth,
  currentUser,
  get_all_swap_products
);
router.get(
  "/swap-product/:swapProductId",
  requireAuth,
  currentUser,
  get_swap_product
);
router.get("/my-swap-products", requireAuth, currentUser, get_my_swap_products);
router.get(
  "/swap-products-by-user/:userId",
  requireAuth,
  currentUser,
  get_swap_products_by_user_id
);
router.get(
  "/swap-products-by-product/:productId",
  requireAuth,
  currentUser,
  get_swap_products_by_product_id
);
router.delete(
  "/delete-swap-product/:swapProductId",
  requireAuth,
  currentUser,
  delete_swap_product
);

module.exports = router;
