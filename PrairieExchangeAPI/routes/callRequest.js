const { Router } = require("express");
const {
  get_all_call_requests,
  get_a_call_request,
  create_call_request,
  get_user_call_requests,
} = require("../controllers/callRequestController");
const { requireAuth } = require("../middlewares/auth");
const { currentUser } = require("../middlewares/currentUser");

const router = Router();

router.get("/call-requests", requireAuth, currentUser, get_all_call_requests);
router.get(
  "/call-request/:callRequestId",
  requireAuth,
  currentUser,
  get_a_call_request
);
router.get(
  "/user-call-requests",
  requireAuth,
  currentUser,
  get_user_call_requests
);
router.post("/call-request", create_call_request);

module.exports = router;
