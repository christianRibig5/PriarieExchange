const { Router } = require("express");
const {
  add_favourite_product,
  get_my_favourites,
  get_a_user_product_favourites,
  delete_favourite_product,
} = require("../controllers/favouriteController");
const { requireAuth } = require("../middlewares/auth");
const { currentUser } = require("../middlewares/currentUser");

const router = Router();

router.post("/add-favourite", requireAuth, currentUser, add_favourite_product);
router.get("/get-favourites", requireAuth, currentUser, get_my_favourites);
router.get(
  "/get-favourites/:userId",
  requireAuth,
  get_a_user_product_favourites
);
router.delete(
  "/delete-favourite/:favouriteId",
  requireAuth,
  currentUser,
  delete_favourite_product
);

module.exports = router;
