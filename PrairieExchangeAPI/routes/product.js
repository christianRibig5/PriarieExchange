const { Router } = require("express");
const {
  create_product,
  update_product_details,
  get_all_products,
  get_a_product,
  get_user_products,
  update_product_images,
  delete_product,
  get_a_user_products,
  update_product_status,
  get_all_product_feedbacks,
  get_a_product_feedback,
  create_product_feedback,
  update_product_feedback,
  delete_product_feedback,
  get_products_by_amount,
  get_products_by_name,
  get_products_by_category_and_name,
  get_products_by_country,
  get_products_by_state,
  get_products_by_city,
  delete_product_image,
} = require("../controllers/productController");
const { requireAuth } = require("../middlewares/auth");
const { currentUser } = require("../middlewares/currentUser");

const router = Router();

router.post("/create-product", requireAuth, currentUser, create_product);
router.post("/update-product-status", update_product_status);
router.post("/update-product-details", requireAuth, update_product_details);
router.post("/update-product-images", requireAuth, update_product_images);
router.get("/products", get_all_products);
router.post("/search-products-by-amount", get_products_by_amount);
router.post("/search-products-by-name", get_products_by_name);
router.post(
  "/search-products-by-name-and-subcategory",
  get_products_by_category_and_name
);
router.post("/products-by-country", get_products_by_country);
router.post("/products-by-state", get_products_by_state);
router.post("/products-by-city", get_products_by_city);
router.get("/user-products", requireAuth, currentUser, get_user_products);
router.get("/user-products/:userId", get_a_user_products);
router.get("/product/:productId", get_a_product);
router.delete("/product/:productId", requireAuth, delete_product);

// product feedback routes
router.post(
  "/create-product-feedback",
  requireAuth,
  currentUser,
  create_product_feedback
);
router.get("/product-feedbacks", get_all_product_feedbacks);
router.get("/product-feedbacks/:productId", get_a_product_feedback);
router.post(
  "/update-product-feedback/:productFeedbackId",
  requireAuth,
  currentUser,
  update_product_feedback
);
router.delete(
  "/product-feedback/:productFeedbackId",
  requireAuth,
  currentUser,
  delete_product_feedback
);
router.delete(
  "/product-image/:productImageId",
  requireAuth,
  currentUser,
  delete_product_image
);

module.exports = router;
