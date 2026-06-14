const { Router } = require("express");
const {
  get_all_adverts,
  get_all_picture_adverts,
  get_all_video_adverts,
  get_a_picture_advert,
  get_a_video_advert,
  create_a_video_advert,
  create_a_picture_advert,
  update_a_picture_advert,
  update_a_video_advert,
  delete_video_advert,
  delete_picture_advert,
} = require("../controllers/advertController");
const { requireAuth } = require("../middlewares/auth");

const router = Router();

router.post("/add-video-advert", requireAuth, create_a_video_advert);
router.post("/add-picture-advert", requireAuth, create_a_picture_advert);
router.post(
  "/update-picture-advert/:pictureAdvertId",
  requireAuth,
  update_a_picture_advert
);
router.post(
  "/update-video-advert/:videoAdvertId",
  requireAuth,
  update_a_video_advert
);
router.get("/all-adverts", get_all_adverts);
router.get("/picture-adverts", get_all_picture_adverts);
router.get("/video-adverts", get_all_video_adverts);
router.get("/picture-advert/:pictureAdvertId", get_a_picture_advert);
router.get("/video-advert/:videoAdvertId", get_a_video_advert);
router.delete("/video-advert/:videoAdvertId", delete_video_advert);
router.delete("/picture-advert/:pictureAdvertId", delete_picture_advert);

module.exports = router;
