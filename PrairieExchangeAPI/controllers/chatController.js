const {
  Chat,
  User,
  Product,
  ProductImage,
  ProductFormDetail,
  ProductFeedback,
  ProductSubCategory,
  NotificationType,
  Notification,
  Subscription,
  Message,
} = require("../models");
const { Op } = require("sequelize");
const Joi = require("joi");

module.exports.get_user_chats = async (req, res) => {
  try {
    const chats = await Chat.findAll({
      where: {
        [Op.or]: [{ ownerId: req.user.id }, { clientId: req.user.id }],
      },
      include: [
        {
          model: User,
          foreignKey: "ownerId",
          as: "Owner",
        },
        {
          model: User,
          foreignKey: "clientId",
          as: "Client",
        },
        {
          model: Message,
          include: { all: true },
        },
        {
          model: Product,
          include: [
            ProductImage,
            ProductFormDetail,
            ProductFeedback,
            ProductSubCategory,
            Subscription,
          ],
        },
      ],
    });

    return res.send({
      success: true,
      data: chats,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_chat = async (req, res) => {
  const { chatId } = req.params;
  try {
    const chat = await Chat.findOne({
      where: { chatId },
      include: [
        {
          model: User,
          foreignKey: "ownerId",
          as: "Owner",
        },
        {
          model: User,
          foreignKey: "clientId",
          as: "Client",
        },
        {
          model: Message,
          include: { all: true },
        },
        {
          model: Product,
          include: [
            ProductImage,
            ProductFormDetail,
            ProductFeedback,
            ProductSubCategory,
            Subscription,
          ],
        },
      ],
    });

    if (!chat) {
      return res.status(404).json({
        success: false,
        data: "Chat not found",
      });
    }

    return res.send({
      success: true,
      data: chat,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.send_message = async (req, res) => {
  const { productId, receiverId, message, clientId, chatId } = req.body;

  const schema = Joi.object({
    chatId: Joi.string(),
    productId: Joi.string().required(),
    clientId: Joi.string().required(),
    receiverId: Joi.string().required(),
    message: Joi.string().required(),
  });

  const { error, value } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    let errorMessages = [];
    for (const err of error.details) {
      let errorMessage =
        err.path.join(" > ") +
        err.message.slice(err.message.lastIndexOf('"') + 1);
      errorMessage =
        errorMessage.charAt(0).toUpperCase() + errorMessage.slice(1);
      errorMessages.push(errorMessage);
    }

    return res.status(400).json({
      success: false,
      data: errorMessages,
    });
  }

  try {
    const product = await Product.findOne({
      where: { productId },
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        data: "product not found",
      });
    }

    const receiver = await User.findOne({
      where: { userId: receiverId },
    });

    if (!receiver) {
      return res.status(404).json({
        success: false,
        data: "Receiver not found",
      });
    }

    const client = await User.findOne({
      where: { userId: clientId },
    });

    if (!client) {
      return res.status(404).json({
        success: false,
        data: "Client not found",
      });
    }

    let chat;
    if (chatId) {
      chat = await Chat.findOne({
        where: {
          chatId,
        },
      });
    }

    if (!chat) {
      chat = await Chat.create({
        productId: product.id,
        ownerId: product.userId,
        clientId: client.id,
      });
    }

    let chatMessage = await Message.create({
      chatId: chat.id,
      senderId: req.user.id,
      message,
    });

    //notify receiver
    const notificationType = await NotificationType.findOne({
      where: { name: "chat" },
    });

    await Notification.create({
      receiverId: receiver.id,
      typeId: notificationType.id,
      message: "You Have A New Chat Message",
      seen: false,
    });

    chatMessage = await Message.findOne({
      where: { id: chatMessage.id },
      include: [
        {
          model: User,
          foreignKey: "senderId",
          as: "Sender",
        },
        {
          model: Chat,
          include: [
            {
              model: User,
              foreignKey: "ownerId",
              as: "Owner",
            },
            {
              model: User,
              foreignKey: "clientId",
              as: "Client",
            },
            {
              model: Message,
              include: { all: true },
            },
            {
              model: Product,
              include: [
                ProductImage,
                ProductFormDetail,
                ProductFeedback,
                ProductSubCategory,
                Subscription,
              ],
            },
          ],
        },
      ],
    });

    return res.send({
      success: true,
      data: chatMessage,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.delete_message = async (req, res) => {
  const { messageId } = req.params;
  try {
    const message = await Message.findOne({ where: { messageId } });

    if (!message) {
      return res.status(404).json({
        success: false,
        data: "message not found",
      });
    }

    if (req.user.id !== message.senderId) {
      return res.status(400).json({
        success: false,
        data: "you are not allowed to delete this message",
      });
    }

    await message.destroy();

    return res.json({
      success: true,
      data: "message deleted!",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ error: error.errors[0].message });
  }
};
