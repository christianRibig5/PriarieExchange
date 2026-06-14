const {
  CallRequest,
  User,
  Product,
  NotificationType,
  Notification,
} = require("../models");
const Joi = require("joi");
const sendEmail = require("../utils/sendEmail");

module.exports.get_all_call_requests = async (req, res) => {
  try {
    const requests = await CallRequest.findAll({});

    return res.send({
      success: true,
      data: requests,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.get_a_call_request = async (req, res) => {
  const { callRequestId } = req.params;
  try {
    const request = await CallRequest.findOne({
      where: { callRequestId },
    });

    if (!request) {
      return res.status(404).json({
        success: false,
        data: "call request not found",
      });
    }

    return res.send({
      success: true,
      data: request,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.get_user_call_requests = async (req, res) => {
  try {
    const requests = await CallRequest.findAll({
      where: { userId: req.user.id },
    });

    return res.send({
      success: true,
      data: requests,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.create_call_request = async (req, res) => {
  const { productId, name, phone } = req.body;

  const schema = Joi.object({
    productId: Joi.string().required(),
    name: Joi.string().required(),
    phone: Joi.string().required(),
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
    const product = await Product.findOne({ where: { productId } });
    if (!product) {
      return res.status(404).json({
        success: false,
        data: "product not found",
      });
    }

    const request = await CallRequest.create({
      productId: product.id,
      userId: product.userId,
      name: name,
      phoneNumber: phone,
    });

    const notificationType = await NotificationType.findOne({
      where: { name: "call request" },
    });
    console.log("here", notificationType);

    await Notification.create({
      receiverId: product.userId,
      typeId: notificationType.id,
      message: "You Have A New Call Request",
      seen: false,
    });

    const receiver = await User.findOne({
      where: { id: product.userId },
    });

    await sendEmail(
      receiver.email,
      "New Product Call Request",
      {
        name: receiver.firstName + " " + receiver.lastName,
        product: product.name,
      },
      "../utils/template/newProductCallRequest.handlebars"
    );

    return res.send({
      success: true,
      data: request,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};
