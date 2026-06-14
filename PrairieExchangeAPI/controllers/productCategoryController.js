const {
  Product,
  ProductCategory,
  ProductSubCategory,
  FormItem,
  FormValue,
  ProductImage,
  Chat,
  SubFormItem,
  SubFormValue,
} = require("../models");
const Joi = require("joi");
const cloudinary = require("cloudinary").v2;

const cloud_name = process.env.CLOUD_NAME;
const api_key = process.env.API_KEY;
const api_secret = process.env.API_SECRET;

cloudinary.config({
  cloud_name: cloud_name,
  api_key: api_key,
  api_secret: api_secret,
});

module.exports.get_product_categories = async (req, res) => {
  try {
    const productCategories = await ProductCategory.findAll({
      include: [
        {
          model: ProductSubCategory,
          include: [
            Product,
            {
              model: FormItem,
              include: [
                {
                  model: FormValue,
                  include: [
                    {
                      model: SubFormItem,
                      include: { all: true },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    });
    return res.send({
      success: true,
      data: productCategories,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_product_category = async (req, res) => {
  const { productCategoryId } = req.params;
  try {
    const productCategory = await ProductCategory.findOne({
      where: { productCategoryId },
      include: [
        {
          model: ProductSubCategory,
          include: [
            Product,
            {
              model: FormItem,
              include: [
                {
                  model: FormValue,
                  include: [
                    {
                      model: SubFormItem,
                      include: { all: true },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    });

    if (!productCategory)
      return res.status(404).json({
        success: false,
        data: "Product Category not found",
      });

    return res.json({
      success: true,
      data: productCategory,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.create_product_category = async (req, res) => {
  const { name } = req.body;

  const schema = Joi.object({
    name: Joi.string().required(),
    image: Joi.any(),
  });

  const { error, value } = schema.validate(
    { ...req.body, ...req.files },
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
    let result, imgTag, regex, returnedImageUrl;
    if (req.files.image.type) {
      result = await cloudinary.uploader.upload(req.files.image.path, {
        folder: "caj37/product/categories",
      });
    }

    if (result) {
      imgTag = cloudinary.image(result.public_id, {
        transformation: [
          { width: 500, crop: "scale", quality: "auto" },
          { fetch_format: "auto" },
        ],
      });

      regex = /<img.*?src='(.*?)'/;
      returnedImageUrl = regex.exec(imgTag)[1];
      let returnedImageUrlArr = returnedImageUrl.split("");
      returnedImageUrlArr.splice(4, 0, "s");
      returnedImageUrl = returnedImageUrlArr.join("");
    }
    const productCategory = await ProductCategory.create({
      name: name,
      imageUrl: result == null ? "" : returnedImageUrl,
    });
    return res.json({
      success: true,
      data: productCategory,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.update_product_category = async (req, res) => {
  const { name } = req.body;
  const { productCategoryId } = req.params;

  const schema = Joi.object({
    name: Joi.string().required(),
    image: Joi.any(),
  });

  const { error, value } = schema.validate(
    { ...req.body, ...req.files },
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
    const productCategory = await ProductCategory.findOne({
      where: { productCategoryId },
    });
    if (!productCategory)
      return res.status(404).json({
        success: false,
        data: "Product Category not found",
      });

    if (name) productCategory.name = name;
    if (req.files.image.type) {
      let result;
      result = await cloudinary.uploader.upload(req.files.image.path, {
        folder: "caj37/product/categories",
      });

      let imgTag = cloudinary.image(result.public_id, {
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
      productCategory.imageUrl = returnedImageUrl;
    }

    await productCategory.save();

    return res.json({
      success: true,
      data: productCategory,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.delete_product_category = async (req, res) => {
  const { productCategoryId } = req.params;
  try {
    const productCategory = await ProductCategory.findOne({
      where: { productCategoryId },
    });

    if (!productCategory)
      return res.status(404).json({
        success: false,
        data: "Product Category not found",
      });
    await productCategory.destroy();

    return res.json({
      success: true,
      data: "Product Category deleted!",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ error: error.errors[0].message });
  }
};

// sub categories
module.exports.get_product_sub_categories = async (req, res) => {
  try {
    const productSubCategories = await ProductSubCategory.findAll({
      include: [
        {
          model: FormItem,
          include: [
            {
              model: FormValue,
              include: [
                {
                  model: SubFormItem,
                  include: { all: true },
                },
              ],
            },
          ],
        },
        Product,
        ProductCategory,
      ],
    });
    return res.send({
      success: true,
      data: productSubCategories,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_product_sub_category = async (req, res) => {
  const { productSubCategoryId } = req.params;
  try {
    const productSubCategory = await ProductSubCategory.findOne({
      where: { productSubCategoryId },
      include: [
        {
          model: FormItem,
          include: [
            {
              model: FormValue,
              include: [
                {
                  model: SubFormItem,
                  include: { all: true },
                },
              ],
            },
          ],
        },
        {
          model: Product,
          include: ProductImage,
        },
        ProductCategory,
      ],
    });

    if (!productSubCategory)
      return res.status(404).json({
        success: false,
        data: "Product SubCategory not found",
      });

    return res.json({
      success: true,
      data: productSubCategory,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.create_product_sub_category = async (req, res) => {
  const { name, productCategoryId } = req.body;

  const schema = Joi.object({
    name: Joi.string().required(),
    productCategoryId: Joi.string().required(),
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
    const productCategory = await ProductCategory.findOne({
      where: { productCategoryId },
    });

    if (!productCategory)
      return res.status(404).json({
        success: false,
        data: "Product Category not found",
      });

    const productSubCategory = await ProductSubCategory.create({
      name,
      productCategoryId: productCategory.id,
    });

    return res.json({
      success: true,
      data: productSubCategory,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.update_product_sub_category = async (req, res) => {
  const { name } = req.body;
  const { productSubCategoryId } = req.params;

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
    const productSubCategory = await ProductSubCategory.findOne({
      where: { productSubCategoryId },
    });
    if (!productSubCategory)
      return res.status(404).json({
        success: false,
        data: "Product SubCategory not found",
      });

    if (name) productSubCategory.name = name;

    await productSubCategory.save();

    return res.json({
      success: true,
      data: productSubCategory,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.delete_product_sub_category = async (req, res) => {
  const { productSubCategoryId } = req.params;
  try {
    const productSubCategory = await ProductSubCategory.findOne({
      where: { productSubCategoryId },
    });

    if (!productSubCategory)
      return res.status(404).json({
        success: false,
        data: "Product SubCategory not found",
      });
    await productSubCategory.destroy();

    return res.json({
      success: true,
      data: "Product SubCategory deleted!",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ error: error.errors[0].message });
  }
};

// product SubCategory Form Items
module.exports.get_form_items = async (req, res) => {
  try {
    const formItems = await FormItem.findAll({
      include: [
        ProductSubCategory,
        {
          model: FormValue,
          include: [
            {
              model: SubFormItem,
              include: { all: true },
            },
          ],
        },
      ],
    });
    return res.send({
      success: true,
      data: formItems,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_form_item = async (req, res) => {
  const { formItemId } = req.params;
  try {
    const formItem = await FormItem.findOne({
      where: { formItemId },
      include: [
        ProductSubCategory,
        {
          model: FormValue,
          include: [
            {
              model: SubFormItem,
              include: { all: true },
            },
          ],
        },
      ],
    });

    if (!formItem)
      return res.status(404).json({
        success: false,
        data: "Form Item not found",
      });

    return res.json({
      success: true,
      data: formItem,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.create_form_item = async (req, res) => {
  const { productSubCategoryId, name, type, values } = req.body;

  const schema = Joi.object({
    productSubCategoryId: Joi.string().required(),
    name: Joi.string().required(),
    type: Joi.string().required(),
    values: Joi.array().items(Joi.string()).min(0),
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
    const productSubCategory = await ProductSubCategory.findOne({
      where: { productSubCategoryId },
    });

    if (!productSubCategory)
      return res.status(404).json({
        success: false,
        data: "Product SubCategory not found",
      });

    let formItem = await FormItem.create({
      productSubCategoryId: productSubCategory.id,
      name,
      type,
    });

    if (values && values.length > 0) {
      for (let value of values) {
        await FormValue.create({
          formItemid: formItem.id,
          value,
        });
      }
    }

    formItem = await FormItem.findOne({
      where: { id: formItem.id },
      include: { all: true },
    });

    return res.json({
      success: true,
      data: formItem,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.update_form_item = async (req, res) => {
  const { name, type, values } = req.body;
  const { formItemId } = req.params;

  const schema = Joi.object({
    name: Joi.string().required(),
    type: Joi.string().required(),
    values: Joi.array().items(Joi.string()).min(0),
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
    let formItem = await FormItem.findOne({
      where: { formItemId },
    });
    if (!formItem)
      return res.status(404).json({
        success: false,
        data: "Form Item not found",
      });

    if (name) formItem.name = name;
    if (type) formItem.type = type;

    if (values && values.length > 0) {
      const datas = await FormValue.findAll({
        where: { formItemid: formItem.id },
      });

      if (datas.length > 0) {
        for (let data of datas) {
          data.destroy();
        }
      }

      for (let value of values) {
        await FormValue.create({
          formItemid: formItem.id,
          value,
        });
      }
    }

    await formItem.save();

    formItem = await FormItem.findOne({
      where: { id: formItem.id },
      include: { all: true },
    });

    return res.json({
      success: true,
      data: formItem,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.delete_form_item = async (req, res) => {
  const { formItemId } = req.params;
  try {
    const formItem = await FormItem.findOne({
      where: { formItemId },
    });

    if (!formItem)
      return res.status(404).json({
        success: false,
        data: "Form Item not found",
      });
    await formItem.destroy();

    return res.json({
      success: true,
      data: "Form Item deleted!",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ error: error.errors[0].message });
  }
};

// product SubCategory Form Item --> Sub Form Items
module.exports.get_sub_form_items = async (req, res) => {
  try {
    const subFormItems = await SubFormItem.findAll({
      include: { all: true },
    });
    return res.send({
      success: true,
      data: subFormItems,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_sub_form_item = async (req, res) => {
  const { subFormItemId } = req.params;
  try {
    const subFormItem = await SubFormItem.findOne({
      where: { subFormItemId },
      include: { all: true },
    });

    if (!subFormItem)
      return res.status(404).json({
        success: false,
        data: "Sub Form Item not found",
      });

    return res.json({
      success: true,
      data: subFormItem,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.create_sub_form_item = async (req, res) => {
  const { formValueId, name, type, values } = req.body;

  const schema = Joi.object({
    formValueId: Joi.string().required(),
    name: Joi.string().required(),
    type: Joi.string().required(),
    values: Joi.array().items(Joi.string()).min(0),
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
    const formValue = await FormValue.findOne({
      where: { formValueId },
    });

    if (!formValue)
      return res.status(404).json({
        success: false,
        data: "Form Value not found",
      });

    let subFormItem = await SubFormItem.create({
      formValueId: formValue.id,
      name,
      type,
    });

    if (values && values.length > 0) {
      for (let value of values) {
        await SubFormValue.create({
          subFormItemId: subFormItem.id,
          value,
        });
      }
    }

    subFormItem = await SubFormItem.findOne({
      where: { id: subFormItem.id },
      include: { all: true },
    });

    return res.json({
      success: true,
      data: subFormItem,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.update_sub_form_item = async (req, res) => {
  const { name, type, values } = req.body;
  const { subFormItemId } = req.params;

  const schema = Joi.object({
    name: Joi.string().required(),
    type: Joi.string().required(),
    values: Joi.array().items(Joi.string()).min(0),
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
    let subFormItem = await SubFormItem.findOne({
      where: { subFormItemId },
    });
    if (!subFormItem)
      return res.status(404).json({
        success: false,
        data: "Sub Form Item not found",
      });

    if (name) subFormItem.name = name;
    if (type) subFormItem.type = type;

    if (values && values.length > 0) {
      const datas = await SubFormValue.findAll({
        where: { subFormItemId: subFormItem.id },
      });

      if (datas.length > 0) {
        for (let data of datas) {
          data.destroy();
        }
      }

      for (let value of values) {
        await SubFormValue.create({
          subFormItemId: subFormItem.id,
          value,
        });
      }
    }

    await subFormItem.save();

    subFormItem = await SubFormItem.findOne({
      where: { id: subFormItem.id },
      include: { all: true },
    });

    return res.json({
      success: true,
      data: subFormItem,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.delete_sub_form_item = async (req, res) => {
  const { subFormItemId } = req.params;
  try {
    const subFormItem = await SubFormItem.findOne({
      where: { subFormItemId },
    });

    if (!subFormItem)
      return res.status(404).json({
        success: false,
        data: "Sub Form Item not found",
      });
    await subFormItem.destroy();

    return res.json({
      success: true,
      data: "Sub Form Item deleted!",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ error: error.errors[0].message });
  }
};
