const { Router } = require("express");
const {
  get_product_categories,
  get_product_sub_categories,
  get_form_items,
  get_product_category,
  get_product_sub_category,
  get_form_item,
  create_product_category,
  create_product_sub_category,
  create_form_item,
  update_product_category,
  update_product_sub_category,
  update_form_item,
  delete_product_category,
  delete_product_sub_category,
  delete_form_item,
  get_sub_form_items,
  get_sub_form_item,
  create_sub_form_item,
  update_sub_form_item,
  delete_sub_form_item,
} = require("../controllers/productCategoryController");
const { requireAuth } = require("../middlewares/auth");

const router = Router();

// post
router.post("/product-category", requireAuth, create_product_category);
router.post("/product-sub-category", requireAuth, create_product_sub_category);
router.post("/form-item", requireAuth, create_form_item);
router.post("/sub-form-item", requireAuth, create_sub_form_item);
router.post(
  "/update/product-category/:productCategoryId",
  requireAuth,
  update_product_category
);
router.post(
  "/update/product-sub-category/:productSubCategoryId",
  requireAuth,
  update_product_sub_category
);
router.post("/update/form-item/:formItemId", requireAuth, update_form_item);
router.post(
  "/update/sub-form-item/:subFormItemId",
  requireAuth,
  update_sub_form_item
);
// get
router.get("/product-categories", get_product_categories);
router.get("/product-sub-categories", get_product_sub_categories);
router.get("/form-items", get_form_items);
router.get("/sub-form-items", get_sub_form_items);
router.get("/product-category/:productCategoryId", get_product_category);
router.get(
  "/product-sub-category/:productSubCategoryId",
  get_product_sub_category
);
router.get("/form-item/:formItemId", get_form_item);
router.get("/sub-form-item/:subFormItemId", get_sub_form_item);
// delete
router.delete(
  "/product-category/:productCategoryId",
  requireAuth,
  delete_product_category
);
router.delete(
  "/product-sub-category/:productSubCategoryId",
  requireAuth,
  delete_product_sub_category
);
router.delete("/form-item/:formItemId", requireAuth, delete_form_item);
router.delete(
  "/sub-form-item/:subFormItemId",
  requireAuth,
  delete_sub_form_item
);

module.exports = router;
