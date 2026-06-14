const { Subscription, Product, AvailableProductBoost } = require("../models");
const Joi = require("joi");
const sendEmail = require("../utils/sendEmail");

module.exports.get_all_subscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.findAll({
      include: { all: true },
    });

    return res.send({
      success: true,
      data: subscriptions,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_a_subscription = async (req, res) => {
  const { subscriptionId } = req.params;
  try {
    const subscription = await Subscription.findOne({
      where: { subscriptionId },
      include: { all: true },
    });

    return res.send({
      success: true,
      data: subscription,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_a_product_subscription = async (req, res) => {
  const { productId } = req.params;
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

    const subscriptions = await Subscription.findAll({
      where: { productId: product.id },
      include: { all: true },
    });

    return res.send({
      success: true,
      data: subscriptions,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.create_subscription = async (req, res) => {
  const { productId } = req.body;

  const schema = Joi.object({
    productId: Joi.string().required(),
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

    const subscriptions = await Subscription.findAll({
      where: { userId: req.user.id },
    });

    const userProductBoost = await AvailableProductBoost.findOne({
      where: { userId: req.user.id },
    });

    if (subscriptions.length >= userProductBoost.number) {
      return res.status(400).json({
        success: false,
        data: "Maximum number of Products to boost reached",
      });
    }

    let subscription = await Subscription.create({
      productId: product.id,
      userId: req.user.id,
    });

    await sendEmail(
      req.user.email,
      "New Product Subscription",
      {
        name: req.user.name,
        product: product.name,
        days: userProductBoost.days,
      },
      "../utils/template/subscription.handlebars"
    );

    product.isVIP = true;
    await product.save();

    subscription = await Subscription.findOne({
      where: { id: subscription.id },
      include: { all: true },
    });

    return res.send({
      success: true,
      data: subscription,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};
