const {
  ProductBid,
  Product,
  User,
  ProductFormDetail,
  ProductImage,
  ProductFeedback,
  ProductSubCategory,
  Chat,
  NotificationType,
  Notification,
  Subscription,
} = require("../models");
const Joi = require("joi");
const sendEmail = require("../utils/sendEmail");

module.exports.get_all_bids = async (req, res) => {
  try {
    const bids = await ProductBid.findAll({
      include: [
        {
          model: User,
          foreignKey: "bidderId",
          as: "Bidder",
        },
        {
          model: User,
          foreignKey: "ownerId",
          as: "Owner",
        },
        {
          model: Product,
          include: [
            ProductImage,
            ProductFormDetail,
            ProductFeedback,
            ProductSubCategory,
            Subscription,
            { model: Chat, include: { all: true } },
          ],
        },
      ],
    });

    return res.send({
      success: true,
      data: bids,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_my_bids = async (req, res) => {
  try {
    const bids = await ProductBid.findAll({
      where: { ownerId: req.user.id },
      include: [
        {
          model: User,
          foreignKey: "bidderId",
          as: "Bidder",
        },
        {
          model: User,
          foreignKey: "ownerId",
          as: "Owner",
        },
        {
          model: Product,
          include: [
            ProductImage,
            ProductFormDetail,
            ProductFeedback,
            ProductSubCategory,
            Subscription,
            { model: Chat, include: { all: true } },
          ],
        },
      ],
    });

    return res.send({
      success: true,
      data: bids,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.get_bidded_products = async (req, res) => {
  try {
    const bids = await ProductBid.findAll({
      where: { bidderId: req.user.id },
      include: [
        {
          model: User,
          foreignKey: "bidderId",
          as: "Bidder",
        },
        {
          model: User,
          foreignKey: "ownerId",
          as: "Owner",
        },
        {
          model: Product,
          include: [
            ProductImage,
            ProductFormDetail,
            ProductFeedback,
            ProductSubCategory,
            Subscription,
            { model: Chat, include: { all: true } },
          ],
        },
      ],
    });

    return res.send({
      success: true,
      data: bids,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.get_a_product_bids = async (req, res) => {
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

    const bids = await ProductBid.findAll({
      where: { productId: product.id },
      include: [
        {
          model: User,
          foreignKey: "bidderId",
          as: "Bidder",
        },
        {
          model: User,
          foreignKey: "ownerId",
          as: "Owner",
        },
        {
          model: Product,
          include: [
            ProductImage,
            ProductFormDetail,
            ProductFeedback,
            ProductSubCategory,
            Subscription,
            { model: Chat, include: { all: true } },
          ],
        },
      ],
    });

    return res.send({
      success: true,
      data: bids,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_a_product_bid = async (req, res) => {
  const { productBidId } = req.params;
  try {
    const bid = await ProductBid.findOne({
      where: { productBidId },
      include: [
        {
          model: User,
          foreignKey: "bidderId",
          as: "Bidder",
        },
        {
          model: User,
          foreignKey: "ownerId",
          as: "Owner",
        },
        {
          model: Product,
          include: [
            ProductImage,
            ProductFormDetail,
            ProductFeedback,
            ProductSubCategory,
            Subscription,
            { model: Chat, include: { all: true } },
          ],
        },
      ],
    });

    if (!bid) {
      return res.status(404).json({
        success: false,
        data: "product bid not found",
      });
    }

    return res.send({
      success: true,
      data: bid,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.create_bid = async (req, res) => {
  const { productId, amount } = req.body;

  const schema = Joi.object({
    productId: Joi.string().required(),
    amount: Joi.number().required(),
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

    const bid = await ProductBid.create({
      bidderId: req.user.id,
      ownerId: product.userId,
      productId: product.id,
      amount,
    });

    //notify product Owner
    const notificationType = await NotificationType.findOne({
      where: { name: "product bid" },
    });

    const receiver = await User.findOne({
      where: { id: product.userId },
    });

    await Notification.create({
      receiverId: product.userId,
      typeId: notificationType.id,
      message: "You Have A New Product Bidding",
      seen: false,
    });

    await sendEmail(
      receiver.email,
      "New Product Bid",
      {
        name: receiver.firstName + " " + receiver.lastName,
        product: product.name,
      },
      "../utils/template/newProductBid.handlebars"
    );

    return res.send({
      success: true,
      data: bid,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.delete_product_bid = async (req, res) => {
  const { productBidId } = req.params;
  try {
    const bid = await ProductBid.findOne({ where: { productBidId } });

    if (!bid) {
      return res.status(404).json({
        success: false,
        data: "bid not found",
      });
    }

    if (req.user.id !== bid.userId) {
      return res.status(400).json({
        success: false,
        data: "you are not allowed to delete this bid",
      });
    }

    await bid.destroy();

    return res.json({
      success: true,
      data: "bid deleted!",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ error: error.errors[0].message });
  }
};
