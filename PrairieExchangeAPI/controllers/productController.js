const {
  Product,
  ProductSubCategory,
  ProductFormDetail,
  ProductImage,
  ProductFeedback,
  User,
  Chat,
  NotificationType,
  Notification,
  CallRequest,
  Subscription,
  ProductBid,
} = require("../models");
const { Op } = require("sequelize");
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

module.exports.get_all_products = async (req, res) => {
  try {
    const products = await Product.findAll({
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
    });
    return res.send({
      success: true,
      data: products,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.get_a_product = async (req, res) => {
  const { productId } = req.params;
  try {
    const product = await Product.findOne({
      where: { productId },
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
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        data: "product not found",
      });
    }

    return res.send({
      success: true,
      data: product,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.get_user_products = async (req, res) => {
  try {
    const products = await Product.findAll({
      where: { userId: req.user.id },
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
    });

    return res.send({
      success: true,
      data: products,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.get_a_user_products = async (req, res) => {
  const { userId } = req.params;
  try {
    const user = await User.findOne({ where: { userId } });
    if (!user) {
      return res.status(404).json({
        success: false,
        data: "user not found",
      });
    }

    const products = await Product.findAll({
      where: { userId: user.id },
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
    });

    return res.send({
      success: true,
      data: products,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.get_products_by_amount = async (req, res) => {
  const { minimum, maximum } = req.body;

  const schema = Joi.object({
    minimum: Joi.number().required(),
    maximum: Joi.number().required(),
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
    const products = await Product.findAll({
      where: {
        price: {
          [Op.between]: [minimum, maximum],
        },
      },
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
    });

    return res.send({
      success: true,
      data: products,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.get_products_by_name = async (req, res) => {
  const { name } = req.body;

  const schema = Joi.object({
    name: Joi.string().required(),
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
    const products = await Product.findAll({
      where: {
        name: {
          [Op.substring]: name,
        },
      },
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
    });

    return res.send({
      success: true,
      data: products,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.get_products_by_country = async (req, res) => {
  const { country } = req.body;

  const schema = Joi.object({
    country: Joi.string().required(),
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
    const products = await Product.findAll({
      where: {
        country: country,
      },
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
    });

    return res.send({
      success: true,
      data: products,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.get_products_by_state = async (req, res) => {
  const { state } = req.body;

  const schema = Joi.object({
    state: Joi.string().required(),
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
    const products = await Product.findAll({
      where: {
        state: state,
      },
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
    });

    return res.send({
      success: true,
      data: products,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.get_products_by_city = async (req, res) => {
  const { city } = req.body;

  const schema = Joi.object({
    city: Joi.string().required(),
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
    const products = await Product.findAll({
      where: {
        city: city,
      },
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
    });

    return res.send({
      success: true,
      data: products,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.get_products_by_category_and_name = async (req, res) => {
  const { subCategoryId, name } = req.body;

  const schema = Joi.object({
    name: Joi.string().required(),
    subCategoryId: Joi.string().required(),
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
    const category = await ProductSubCategory.findOne({
      where: { productSubCategoryId: subCategoryId },
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        data: "sub category not found",
      });
    }

    const products = await Product.findAll({
      where: {
        [Op.and]: [
          { productSubCategoryId: category.id },
          {
            name: {
              [Op.substring]: name,
            },
          },
        ],
      },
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
    });

    return res.send({
      success: true,
      data: products,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.create_product = async (req, res) => {
  const {
    productSubCategoryId,
    name,
    description,
    address,
    country,
    state,
    city,
    price,
    quantity,
    productDetails,
    isSwappable,
    currency,
  } = req.body;
  const { images } = req.files;

  const schema = Joi.object({
    productSubCategoryId: Joi.string().required(),
    name: Joi.string().required(),
    description: Joi.string().required(),
    address: Joi.string().required(),
    country: Joi.string().required(),
    price: Joi.number().required(),
    quantity: Joi.number().required(),
    state: Joi.string().required(),
    city: Joi.string().required(),
    currency: Joi.string().required(),
    isSwappable: Joi.boolean().required(),
    images: Joi.array().items(Joi.any()).min(1).required(),
    productDetails: Joi.array().items(Joi.string()).min(1).required(),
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
    const productSubCategory = await ProductSubCategory.findOne({
      where: { productSubCategoryId },
    });
    if (!productSubCategory) {
      return res.status(404).json({
        success: false,
        data: "product subcategory not found",
      });
    }

    let multiplePicturePromise = images.map((picture) =>
      cloudinary.uploader.upload(picture.path, {
        folder: "caj37/product",
      })
    );

    let imageResponses = await Promise.all(multiplePicturePromise);

    let product = await Product.create({
      productSubCategoryId: productSubCategory.id,
      userId: req.user.id,
      status: "reviewing",
      boostedDays: 0,
      name,
      description,
      address,
      country,
      price,
      state,
      city,
      quantity,
      isSwappable,
      currency,
    });

    let productFormDetailsPromise = productDetails.map((productDetail) => {
      let detail = JSON.parse(productDetail);

      return ProductFormDetail.create({
        productId: product.id,
        title: detail.title,
        value: detail.value,
      });
    });

    await Promise.all(productFormDetailsPromise);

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

      ProductImage.create({
        productId: product.id,
        imageUrl: returnedImageUrl,
      });
    });

    await Promise.all(productImages);

    let notificationType = await NotificationType.findOne({
      where: { name: "new product" },
    });

    await Notification.create({
      receiverId: product.userId,
      typeId: notificationType.id,
      message: "You Have A New Product",
      seen: false,
    });

    await sendEmail(
      req.user.email,
      "New Product",
      {
        name: req.user.firstName + " " + req.user.lastName,
        product: product.name,
      },
      "../utils/template/newProduct.handlebars"
    );

    notificationType = await NotificationType.findOne({
      where: { name: "product status" },
    });

    await Notification.create({
      receiverId: product.userId,
      typeId: notificationType.id,
      message: `Your Product: ${product.name} is under review`,
      seen: false,
    });

    product = await Product.findOne({
      where: { id: product.id },
      include: { all: true },
    });

    return res.send({
      success: true,
      data: product,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
      // data: error.errors[0].message,
    });
  }
};

module.exports.update_product_details = async (req, res) => {
  const {
    productId,
    productSubCategoryId,
    name,
    description,
    address,
    country,
    price,
    state,
    city,
    quantity,
    productDetails,
    isSwappable,
    currency,
  } = req.body;

  let details = Joi.object({
    title: Joi.string().required(),
    value: Joi.string().required(),
  });

  const schema = Joi.object({
    productSubCategoryId: Joi.string(),
    productId: Joi.string(),
    name: Joi.string(),
    description: Joi.string(),
    address: Joi.string(),
    country: Joi.string(),
    price: Joi.number(),
    quantity: Joi.number(),
    state: Joi.string(),
    city: Joi.string(),
    currency: Joi.string(),
    isSwappable: Joi.boolean(),
    productDetails: Joi.array().items(details).min(0),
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
    let product = await Product.findOne({
      where: { productId },
    });
    if (!product) {
      return res.status(404).json({
        success: false,
        data: "product not found",
      });
    }

    const productSubCategory = await ProductSubCategory.findOne({
      where: { productSubCategoryId },
    });
    if (!productSubCategory) {
      return res.status(404).json({
        success: false,
        data: "product subcategory not found",
      });
    }

    if (productDetails.length > 0) {
      let productFormDetails = await ProductFormDetail.findAll({
        where: { productId: product.id },
      });

      if (productFormDetails.length > 0) {
        let destroyedProductFormDetail = productFormDetails.map(
          (productFormDetail) => productFormDetail.destroy()
        );

        await Promise.all(destroyedProductFormDetail);
      }

      let productFormDetailsPromise = productDetails.map((productDetail) => {
        return ProductFormDetail.create({
          productId: product.id,
          title: productDetail.title,
          value: productDetail.value,
        });
      });

      await Promise.all(productFormDetailsPromise);
    }

    if (name) product.name = name;
    if (description) product.description = description;
    if (address) product.address = address;
    if (country) product.country = country;
    if (price) product.price = price;
    if (state) product.state = state;
    if (city) product.city = city;
    if (currency) product.currency = currency;
    if (quantity) product.quantity = quantity;
    if (isSwappable) product.isSwappable = isSwappable;

    await product.save();

    product = await Product.findOne({
      where: { id: product.id },
      include: { all: true },
    });

    return res.send({
      success: true,
      data: product,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.update_product_images = async (req, res) => {
  const { productId } = req.body;
  const { images } = req.files;

  const schema = Joi.object({
    productId: Joi.string().required(),
    images: Joi.array().items(Joi.any()).min(1).required(),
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
    let multiplePicturePromise = images.map((picture) =>
      cloudinary.uploader.upload(picture.path, {
        folder: "caj37/product",
      })
    );

    let imageResponses = await Promise.all(multiplePicturePromise);

    let product = await Product.findOne({
      where: { productId },
    });
    if (!product) {
      multiplePicturePromise = imageResponses.map((picture) =>
        cloudinary.uploader.destroy(picture.public_id, function (_) {})
      );
      await Promise.all(multiplePicturePromise);
      return res.status(404).json({
        success: false,
        data: "product not found",
      });
    }

    let productImages = imageResponses.map((productImage) => {
      let imgTag = cloudinary.image(productImage.public_id, {
        transformation: [
          { width: 500, crop: "scale", quality: "auto" },
          { fetch_format: "auto" },
        ],
      });

      let regex = /<img.*?src='(.*?)'/;
      let returnedImageUrl = regex.exec(imgTag)[1];
      let returnedImageUrlArr = returnedImageUrl.split("");
      returnedImageUrlArr.splice(4, 0, "s");
      returnedImageUrl = returnedImageUrlArr.join("");

      ProductImage.create({
        productId: product.id,
        imageUrl: returnedImageUrl,
      });
    });

    await Promise.all(productImages);

    product = await Product.findOne({
      where: { id: product.id },
      include: { all: true },
    });

    return res.send({
      success: true,
      data: product,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.update_product_status = async (req, res) => {
  const { productId, status } = req.body;

  const schema = Joi.object({
    productId: Joi.string().required(),
    status: Joi.string().required(),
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
    if (!product)
      return res.status(404).json({
        success: false,
        data: "product not found",
      });

    product.status = status;
    await product.save();

    if (status === "active") {
      //notify product Owner
      const notificationType = await NotificationType.findOne({
        where: { name: "product status" },
      });

      await Notification.create({
        receiverId: product.userId,
        typeId: notificationType.id,
        message: `Your Product: ${product.name} has been approved`,
        seen: false,
      });
    } else if (status === "declined") {
      //notify product Owner
      const notificationType = await NotificationType.findOne({
        where: { name: "product status" },
      });

      await Notification.create({
        receiverId: product.userId,
        typeId: notificationType.id,
        message: `Your Product: ${product.name} has been declined`,
        seen: false,
      });
    } else if (status === "closed") {
      //notify product Owner
      const notificationType = await NotificationType.findOne({
        where: { name: "product status" },
      });

      await Notification.create({
        receiverId: product.userId,
        typeId: notificationType.id,
        message: `Your Product: ${product.name} has been closed`,
        seen: false,
      });
    }

    return res.send({
      success: true,
      data: product,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.delete_product = async (req, res) => {
  const { productId } = req.params;
  try {
    const product = await Product.findOne({ where: { productId } });

    if (!product)
      return res.status(404).json({
        success: false,
        data: "product not found",
      });
    await product.destroy();

    return res.json({
      success: true,
      data: "product deleted!",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ error: error.errors[0].message });
  }
};

module.exports.delete_product_image = async (req, res) => {
  const { productImageId } = req.params;
  try {
    const image = await ProductImage.findOne({ where: { productImageId } });

    if (!image)
      return res.status(404).json({
        success: false,
        data: "image not found",
      });
    await image.destroy();

    return res.json({
      success: true,
      data: "image deleted!",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ error: error.errors[0].message });
  }
};

// Product Feedback Functions
module.exports.get_all_product_feedbacks = async (req, res) => {
  try {
    const productFeedbacks = await ProductFeedback.findAll({
      include: { all: true },
    });

    return res.send({
      success: true,
      data: productFeedbacks,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.get_a_product_feedback = async (req, res) => {
  const { productId } = req.params;
  try {
    const product = await Product.findOne({ where: { productId } });
    if (!product) {
      return res.status(404).json({
        success: false,
        data: "product not found",
      });
    }

    const productFeedbacks = await ProductFeedback.findAll({
      where: { productId: product.id },
      include: { all: true },
    });

    return res.send({
      success: true,
      data: productFeedbacks,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.create_product_feedback = async (req, res) => {
  const { productId, rating, description } = req.body;

  const schema = Joi.object({
    productId: Joi.string().required(),
    rating: Joi.number().required(),
    description: Joi.string().required(),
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

    const productFeedback = await ProductFeedback.create({
      userId: req.user.id,
      productId: product.id,
      rating,
      description,
    });

    return res.send({
      success: true,
      data: productFeedback,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.update_product_feedback = async (req, res) => {
  const { productFeedbackId } = req.params;
  const { rating, description } = req.body;

  const schema = Joi.object({
    rating: Joi.number().required(),
    description: Joi.string().required(),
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
    let productFeedback = await ProductFeedback.findOne({
      where: { productFeedbackId },
    });

    if (!productFeedback) {
      return res.status(404).json({
        success: false,
        data: "product feedback not found",
      });
    }

    if (req.user.id != productFeedback.userId) {
      return res.status(400).json({
        success: false,
        data: "not authorised to edit this feedback",
      });
    }

    productFeedback.rating = rating;
    productFeedback.description = description;
    await productFeedback.save();

    productFeedback = await ProductFeedback.findOne({
      where: { id: productFeedback.id },
      include: { all: true },
    });

    return res.send({
      success: true,
      data: productFeedback,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.delete_product_feedback = async (req, res) => {
  const { productFeedbackId } = req.params;
  try {
    const productFeedback = await ProductFeedback.findOne({
      where: { productFeedbackId },
    });

    if (!productFeedback)
      return res.status(404).json({
        success: false,
        data: "product feedback not found",
      });

    if (req.user.id != productFeedback.userId) {
      return res.status(400).json({
        success: false,
        data: "not authorised to delete this feedback",
      });
    }

    await productFeedback.destroy();

    return res.json({
      success: true,
      data: "product feedback deleted!",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ error: error.errors[0].message });
  }
};
