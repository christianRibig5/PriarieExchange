const {
  Favourite,
  Product,
  ProductImage,
  ProductSubCategory,
  ProductFormDetail,
  ProductFeedback,
  User,
  Chat,
  Subscription,
} = require("../models");
const Joi = require("joi");

module.exports.get_my_favourites = async (req, res) => {
  try {
    const favourites = await Favourite.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: Product,
          include: [
            ProductImage,
            ProductSubCategory,
            ProductFormDetail,
            ProductFeedback,
            Subscription,
            { model: Chat, include: { all: true } },
          ],
        },
        User,
      ],
    });

    return res.send({
      success: true,
      data: favourites,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.get_a_user_product_favourites = async (req, res) => {
  const { userId } = req.params;
  try {
    const user = await User.findOne({ where: { userId } });
    if (!user) {
      return res.status(404).json({
        success: false,
        data: "user not found",
      });
    }

    const favourites = await Favourite.findAll({
      where: { userId: user.id },
      include: [
        {
          model: Product,
          include: [
            ProductImage,
            ProductSubCategory,
            ProductFormDetail,
            ProductFeedback,
            Subscription,
            { model: Chat, include: { all: true } },
          ],
        },
        User,
      ],
    });

    return res.send({
      success: true,
      data: favourites,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.add_favourite_product = async (req, res) => {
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
    const product = await Product.findOne({ where: { productId } });
    if (!product) {
      return res.status(404).json({
        success: false,
        data: "product not found",
      });
    }

    const isAdded = await Favourite.findOne({
      where: {
        userId: req.user.id,
        productId: product.id,
      },
    });

    if (isAdded) {
      return res.status(400).json({
        success: false,
        data: "Already added this ti favourites",
      });
    }

    const favourite = await Favourite.create({
      userId: req.user.id,
      productId: product.id,
    });

    return res.send({
      success: true,
      data: favourite,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.delete_favourite_product = async (req, res) => {
  const { favouriteId } = req.params;
  try {
    const favourite = await Favourite.findOne({
      where: { favouriteId },
    });

    if (!favourite)
      return res.status(404).json({
        success: false,
        data: "favourite product not found",
      });

    if (req.user.id != favourite.userId) {
      return res.status(400).json({
        success: false,
        data: "not authorised to delete this favourite product",
      });
    }

    await favourite.destroy();

    return res.json({
      success: true,
      data: "favourite product deleted!",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ error: error.errors[0].message });
  }
};
