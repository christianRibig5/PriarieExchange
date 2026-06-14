const { Router } = require("express");
const {
  get_user_chats,
  get_chat,
  send_message,
  delete_message,
} = require("../controllers/chatController");
const { requireAuth } = require("../middlewares/auth");
const { currentUser } = require("../middlewares/currentUser");

const router = Router();

router.post("/send-message", requireAuth, currentUser, send_message);
router.get("/get-my-messages", requireAuth, currentUser, get_user_chats);
router.get("/get-chat/:chatId", requireAuth, currentUser, get_chat);
router.delete("/delete-chat/:chatId", requireAuth, currentUser, delete_message);

module.exports = router;
