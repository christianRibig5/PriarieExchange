const { BoostAdsModel, AvailableProductBoost, User } = require("../models");
const Joi = require("joi");

module.exports.get_boost_ads = async (req, res) => {
  try {
    const boostAds = await BoostAdsModel.findAll({});
    return res.send({
      success: true,
      data: boostAds,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_boost_ad = async (req, res) => {
  const { boostAdsModelId } = req.params;
  try {
    const boostAdsModel = await BoostAdsModel.findOne({
      where: { boostAdsModelId },
    });

    if (!boostAdsModel)
      return res.status(404).json({
        success: false,
        data: "Boost Ads Model not found",
      });

    return res.json({
      success: true,
      data: boostAdsModel,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.create_boost_ad = async (req, res) => {
  const { name, description, price, days, numberOfAds } = req.body;

  const schema = Joi.object({
    name: Joi.string().required(),
    description: Joi.string().required(),
    price: Joi.number().required(),
    days: Joi.number().required(),
    numberOfAds: Joi.number().required(),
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
    const boostAd = await BoostAdsModel.create({
      name,
      description,
      price,
      days,
      numberOfAds,
    });
    return res.json({
      success: true,
      data: boostAd,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.update_boost_ad = async (req, res) => {
  const { name, description, price, days, numberOfAds } = req.body;
  const { boostAdsModelId } = req.params;

  const schema = Joi.object({
    name: Joi.string().required(),
    description: Joi.string().required(),
    price: Joi.number().required(),
    days: Joi.number().required(),
    numberOfAds: Joi.number().required(),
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
    const boostAdsModel = await BoostAdsModel.findOne({
      where: { boostAdsModelId },
    });
    if (!boostAdsModel)
      return res.status(404).json({
        success: false,
        data: "Boost Ads Model not found",
      });

    boostAdsModel.name = name;
    boostAdsModel.description = description;
    boostAdsModel.price = price;
    boostAdsModel.days = days;
    boostAdsModel.numberOfAds = numberOfAds;

    await boostAdsModel.save();

    return res.json({
      success: true,
      data: boostAdsModel,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.delete_boost_ad = async (req, res) => {
  const { boostAdsModelId } = req.params;
  try {
    const boostAdsModel = await BoostAdsModel.findOne({
      where: { boostAdsModelId },
    });

    if (!boostAdsModel)
      return res.status(404).json({
        success: false,
        data: "Boost Ads Model not found",
      });
    await boostAdsModel.destroy();

    return res.json({
      success: true,
      data: "Boost Ads Model deleted!",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ error: error.errors[0].message });
  }
};

module.exports.get_product_boosts = async (req, res) => {
  try {
    const productBoosts = await AvailableProductBoost.findAll({});
    return res.send({
      success: true,
      data: productBoosts,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_product_boost = async (req, res) => {
  const { availableProductBoostId } = req.params;
  try {
    const boost = await AvailableProductBoost.findOne({
      where: { availableProductBoostId },
    });

    if (!boost)
      return res.status(404).json({
        success: false,
        data: "Product Boost not found",
      });

    return res.json({
      success: true,
      data: boost,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_my_product_boost = async (req, res) => {
  try {
    const boost = await AvailableProductBoost.findOne({
      where: { userId: req.user.id },
    });

    if (!boost)
      return res.status(404).json({
        success: false,
        data: "Product Boost not found",
      });

    return res.json({
      success: true,
      data: boost,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.update_product_boost = async (req, res) => {
  const { number, days } = req.body;

  const schema = Joi.object({
    number: Joi.number().required(),
    days: Joi.number().required(),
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
    let productBoost = await AvailableProductBoost.findOne({
      where: { userId: req.user.id },
    });

    if (!productBoost) {
      let date = new Date();
      productBoost = await AvailableProductBoost.create({
        userId: req.user.id,
        number: 0,
        days: 0,
        endDate: date.toISOString(),
      });
    }

    productBoost.number = productBoost.number + number;
    productBoost.days = days;

    let date = new Date();
    let expiry = productBoost.days;
    date.setDate(date.getDate() + expiry);

    productBoost.endDate = date.toISOString();
    await productBoost.save();

    req.user.isVIP = true;
    await req.user.save();

    return res.json({
      success: true,
      data: productBoost,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};
