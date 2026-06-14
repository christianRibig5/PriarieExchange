const {
  SwapProduct,
  SwapProductDetail,
  SwapProductFormItem,
  SwapProductImage,
  Product,
  User,
} = require("../models");
const Joi = require("joi");
const cloudinary = require("cloudinary").v2;
const sendEmail = require("../utils/sendEmail");

const cloud_name = process.env.CLOUD_NAME;
const api_key = process.env.API_KEY;
const api_secret = process.env.API_SECRET;

cloudinary.config({
  cloud_name: cloud_name,
  api_key: api_key,
  api_secret: api_secret,
});

module.exports.get_all_swap_products = async (req, res) => {
  try {
    const swapProducts = await SwapProduct.findAll({
      include: [
        {
          model: SwapProductDetail,
          include: [SwapProductFormItem],
        },
        SwapProductImage,
        {
          model: Product,
          include: [
            User,
            ProductImage,
            ProductFormDetail,
            ProductFeedback,
            ProductSubCategory,
            CallRequest,
            Subscription,
            { model: ProductBid, include: { all: true } },
            { model: Chat, include: { all: true } },
          ],
        },
        User,
      ],
    });
    return res.send({
      success: true,
      data: swapProducts,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_swap_product = async (req, res) => {
  const { swapProductId } = req.params;

  try {
    const swapProduct = await SwapProduct.findOne({
      where: { swapProductId },
      include: [
        {
          model: SwapProductDetail,
          include: [SwapProductFormItem],
        },
        SwapProductImage,
        {
          model: Product,
          include: [
            User,
            ProductImage,
            ProductFormDetail,
            ProductFeedback,
            ProductSubCategory,
            CallRequest,
            Subscription,
            { model: ProductBid, include: { all: true } },
            { model: Chat, include: { all: true } },
          ],
        },
        User,
      ],
    });
    return res.send({
      success: true,
      data: swapProduct,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_swap_products_by_product_id = async (req, res) => {
  const { productId } = req.params;

  try {
    const product = await Product.findOne({
      where: { productId },
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        data: "Product not found",
      });
    }

    const swapProducts = await SwapProduct.findAll({
      where: { productId: product.id },
      include: [
        {
          model: SwapProductDetail,
          include: [SwapProductFormItem],
        },
        SwapProductImage,
        {
          model: Product,
          include: [
            User,
            ProductImage,
            ProductFormDetail,
            ProductFeedback,
            ProductSubCategory,
            CallRequest,
            Subscription,
            { model: ProductBid, include: { all: true } },
            { model: Chat, include: { all: true } },
          ],
        },
        User,
      ],
    });
    return res.send({
      success: true,
      data: swapProducts,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_swap_products_by_user_id = async (req, res) => {
  const { userId } = req.params;

  try {
    const user = await User.findOne({
      where: { userId },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        data: "User not found",
      });
    }

    const swapProducts = await SwapProduct.findAll({
      where: { userId: user.id },
      include: [
        {
          model: SwapProductDetail,
          include: [SwapProductFormItem],
        },
        SwapProductImage,
        {
          model: Product,
          include: [
            User,
            ProductImage,
            ProductFormDetail,
            ProductFeedback,
            ProductSubCategory,
            CallRequest,
            Subscription,
            { model: ProductBid, include: { all: true } },
            { model: Chat, include: { all: true } },
          ],
        },
        User,
      ],
    });
    return res.send({
      success: true,
      data: swapProducts,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_my_swap_products = async (req, res) => {
  try {
    const swapProducts = await SwapProduct.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: SwapProductDetail,
          include: [SwapProductFormItem],
        },
        SwapProductImage,
        {
          model: Product,
          include: [
            User,
            ProductImage,
            ProductFormDetail,
            ProductFeedback,
            ProductSubCategory,
            CallRequest,
            Subscription,
            { model: ProductBid, include: { all: true } },
            { model: Chat, include: { all: true } },
          ],
        },
        User,
      ],
    });
    return res.send({
      success: true,
      data: swapProducts,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.create_swap_product = async (req, res) => {
  const { productId, details } = req.body;
  const { images } = req.files;

  const schema = Joi.object({
    productId: Joi.string().required(),
    images: Joi.array().items(Joi.any()).min(1).required(),
    details: Joi.array().items(Joi.string()).min(1).required(),
  });

  const { error, value } = schema.validate(
    { ...req.body, images },
    { abortEarly: false }
  );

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

    let swapProduct = await SwapProduct.create({
      productId: product.id,
      userId: req.user.id,
    });

    const swapProductDetail = await SwapProductDetail.create({
      swapProductId: swapProduct.id,
    });

    let multiplePicturePromise = images.map((picture) =>
      cloudinary.uploader.upload(picture.path, {
        folder: "caj37/swap-product",
      })
    );

    let imageResponses = await Promise.all(multiplePicturePromise);

    let swapProductFormDetailsPromise = details.map((detail) => {
      let data = JSON.parse(detail);

      SwapProductFormItem.create({
        swapProductDetailId: swapProductDetail.id,
        title: data.title,
        value: data.value,
      });
    });

    await Promise.all(swapProductFormDetailsPromise);

    let productImages = imageResponses.map((productImage) => {
      let imgTag = cloudinary.image(productImage.public_id, {
        transformation: [
          { width: 500, crop: "scale", quality: "auto" },
          { fetch_format: "auto" },
        ],
      });

      var regex = /<img.*?src='(.*?)'/;
      var returnedImageUrl = regex.exec(imgTag)[1];
      let returnedImageUrlArr = returnedImageUrl.split("");
      returnedImageUrlArr.splice(4, 0, "s");
      returnedImageUrl = returnedImageUrlArr.join("");

      SwapProductImage.create({
        swapProductId: swapProduct.id,
        imageUrl: returnedImageUrl,
      });
    });

    await Promise.all(productImages);

    swapProduct = await SwapProduct.findAll({
      where: { id: swapProduct.id },
      include: [
        {
          model: SwapProductDetail,
          include: [SwapProductFormItem],
        },
        SwapProductImage,
        Product,
        User,
      ],
    });

    return res.send({
      success: true,
      data: swapProduct,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      // data: error.errors[0].message,
      error: error,
    });
  }
};

module.exports.update_swap_product = async (req, res) => {
  const { swapProductId, productId, details } = req.body;
  const { images } = req.files;

  const schema = Joi.object({
    swapProductId: Joi.string().required(),
    productId: Joi.string().required(),
    images: Joi.array().items(Joi.any()).min(1).required(),
    details: Joi.array().items(Joi.string()).min(1).required(),
  });

  const { error, value } = schema.validate(
    { ...req.body, images },
    { abortEarly: false }
  );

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
    let swapProduct = await SwapProduct.findOne({
      where: { swapProductId },
    });

    if (!swapProduct) {
      return res.status(404).json({
        success: false,
        data: "Swap Product not found",
      });
    }

    const product = await Product.findOne({
      where: { productId },
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        data: "product not found",
      });
    }

    let swapProductDetail = await SwapProductDetail.findOne({
      where: { swapProductId: swapProduct.id },
    });
    await swapProductDetail.destroy();

    swapProductDetail = await SwapProductDetail.create({
      swapProductId: swapProduct.id,
    });

    let multiplePicturePromise = images.map((picture) =>
      cloudinary.uploader.upload(picture.path, {
        folder: "caj37/swap-product",
      })
    );

    let imageResponses = await Promise.all(multiplePicturePromise);

    let swapProductFormDetailsPromise = details.map((detail) => {
      let data = JSON.parse(detail);

      return SwapProductFormItem.create({
        swapProductDetailId: swapProductDetail.id,
        title: data.title,
        value: data.value,
      });
    });

    await Promise.all(swapProductFormDetailsPromise);

    let swapImages = await SwapProductImage.findAll({
      where: { swapProductId: swapProduct.id },
    });

    for (let swapImage of swapImages) {
      swapImage.destroy();
    }

    let productImages = imageResponses.map((productImage) => {
      let imgTag = cloudinary.image(productImage.public_id, {
        transformation: [
          { width: 500, crop: "scale", quality: "auto" },
          { fetch_format: "auto" },
        ],
      });

      var regex = /<img.*?src='(.*?)'/;
      var returnedImageUrl = regex.exec(imgTag)[1];
      let returnedImageUrlArr = returnedImageUrl.split("");
      returnedImageUrlArr.splice(4, 0, "s");
      returnedImageUrl = returnedImageUrlArr.join("");

      SwapProductImage.create({
        swapProductId: swapProduct.id,
        imageUrl: returnedImageUrl,
      });
    });

    await Promise.all(productImages);

    swapProduct = await SwapProduct.findAll({
      where: { id: swapProduct.id },
      include: [
        {
          model: SwapProductDetail,
          include: [SwapProductFormItem],
        },
        SwapProductImage,
        Product,
        User,
      ],
    });

    return res.send({
      success: true,
      data: swapProduct,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.delete_swap_product = async (req, res) => {
  const { swapProductId } = req.params;
  try {
    const swapProduct = await SwapProduct.findOne({ where: { swapProductId } });

    if (!swapProduct)
      return res.status(404).json({
        success: false,
        data: "swap product not found",
      });
    await swapProduct.destroy();

    return res.json({
      success: true,
      data: "swap product deleted!",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ error: error.errors[0].message });
  }
};
