const {
  User,
  UserSetting,
  UserBusiness,
  Role,
  ChangePhoneRequest,
  WorkingTime,
  WorkingDay,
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

module.exports.update_profile_details = async (req, res) => {
  const { oldImageUrl, firstName, lastName, address, dob, gender } = req.body;

  if (oldImageUrl) {
    let index = oldImageUrl.lastIndexOf("/") + 1;
    let filename = oldImageUrl.substr(index);
    index = filename.lastIndexOf(".");
    let newFileName = filename.slice(0, index);
    cloudinary.uploader.destroy(
      `caj37/profile/${newFileName}`,
      function (_) {}
    );
  }

  try {
    if (req.files.image) {
      let result = await cloudinary.uploader.upload(req.files.image.path, {
        folder: "caj37/profile",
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

      req.user.profilePicture = returnedImageUrl;
    }

    if (firstName) req.user.firstName = firstName;
    if (lastName) req.user.lastName = lastName;
    if (address) req.user.address = address;
    if (dob) req.user.DOB = dob;
    if (gender) req.user.gender = gender;
    await req.user.save();

    return res.json({
      success: true,
      data: req.user,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_users = async (req, res) => {
  try {
    const users = await User.findAll({
      include: { all: true },
    });
    return res.send({
      success: true,
      data: users,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.get_user = async (req, res) => {
  const { userId } = req.params;
  try {
    const user = await User.findOne({
      where: { userId },
      include: { all: true },
    });

    if (!user)
      return res.status(404).json({
        success: false,
        data: "user not found",
      });

    return res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_me = async (req, res) => {
  try {
    return res.json({
      success: true,
      data: req.user,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.toggle_enable_chat = async (req, res) => {
  const { enable } = req.body;

  const schema = Joi.object({
    enable: Joi.boolean().required(),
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
    const userSetting = await UserSetting.findOne({
      where: { userId: req.user.id },
    });

    userSetting.enableChat = enable;
    await userSetting.save();

    return res.json({
      success: true,
      data: userSetting,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.toggle_enable_feedback = async (req, res) => {
  const { enable } = req.body;

  const schema = Joi.object({
    enable: Joi.boolean().required(),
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
    const userSetting = await UserSetting.findOne({
      where: { userId: req.user.id },
    });

    userSetting.enableFeedback = enable;
    await userSetting.save();

    return res.json({
      success: true,
      data: userSetting,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.toggle_enable_recommendations = async (req, res) => {
  const { enable } = req.body;

  const schema = Joi.object({
    enable: Joi.boolean().required(),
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
    const userSetting = await UserSetting.findOne({
      where: { userId: req.user.id },
    });

    userSetting.enableRecommendations = enable;
    await userSetting.save();

    return res.json({
      success: true,
      data: userSetting,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.toggle_enable_ads = async (req, res) => {
  const { enable } = req.body;

  const schema = Joi.object({
    enable: Joi.boolean().required(),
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
    const userSetting = await UserSetting.findOne({
      where: { userId: req.user.id },
    });

    userSetting.enableADs = enable;
    await userSetting.save();

    return res.json({
      success: true,
      data: userSetting,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.toggle_enable_SMS = async (req, res) => {
  const { enable } = req.body;

  const schema = Joi.object({
    enable: Joi.boolean().required(),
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
    const userSetting = await UserSetting.findOne({
      where: { userId: req.user.id },
    });

    userSetting.enableSMS = enable;
    await userSetting.save();

    return res.json({
      success: true,
      data: userSetting,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.toggle_enable_web_notifications = async (req, res) => {
  const { enable } = req.body;

  const schema = Joi.object({
    enable: Joi.boolean().required(),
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
    const userSetting = await UserSetting.findOne({
      where: { userId: req.user.id },
    });

    userSetting.enableWebNotifications = enable;
    await userSetting.save();

    return res.json({
      success: true,
      data: userSetting,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.change_phone_number = async (req, res) => {
  const { phoneNumber } = req.body;

  const schema = Joi.object({
    phoneNumber: Joi.string().required(),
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
    req.user.phoneNumber = phoneNumber;
    await req.user.save();

    return res.json({
      success: true,
      data: req.user,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.change_email = async (req, res) => {
  const { email } = req.body;

  const schema = Joi.object({
    email: Joi.string().email().required(),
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
    req.user.email = email;
    await req.user.save();

    return res.json({
      success: true,
      data: req.user,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.change_user_role = async (req, res) => {
  try {
    const role = await Role.findOne({ where: { name: "seller" } });
    if (!role) {
      return res.status(404).json({
        success: false,
        data: "Role not found",
      });
    }

    req.user.roleId = role.id;
    await req.user.save();

    return res.json({
      success: true,
      data: req.user,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.request_phone_number_change = async (req, res) => {
  const { idType, idNumber, dob, firstName, lastName, phoneNumber } = req.body;

  const schema = Joi.object({
    idType: Joi.string().required(),
    idNumber: Joi.string().required(),
    dob: Joi.string().required(),
    firstName: Joi.string().required(),
    lastName: Joi.string().required(),
    phoneNumber: Joi.string().required(),
    docImage: Joi.any().required(),
  });

  const { error, value } = schema.validate(
    { ...req.body, docImage: req.files.docImage },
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
    let result = await cloudinary.uploader.upload(req.files.docImage.path, {
      folder: "caj37/documents",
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

    const request = await ChangePhoneRequest.create({
      userId: req.user.id,
      idType,
      idNumber,
      dob,
      firstName,
      lastName,
      phoneNumber,
      docUrl: returnedImageUrl,
      status: "pending",
    });

    return res.json({
      success: true,
      data: request,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_user_number_requests = async (req, res) => {
  try {
    const requests = await ChangePhoneRequest.findAll({
      where: { status: "pending" },
      include: { all: true },
    });
    return res.json({
      success: true,
      data: requests,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.approve_number_change = async (req, res) => {
  const { requestId } = req.body;

  const schema = Joi.object({
    requestId: Joi.string().required(),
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
    let request = await ChangePhoneRequest.findOne({
      where: { changePhoneRequestId: requestId },
      include: { all: true },
    });
    if (!request) {
      return res.status(404).json({
        success: false,
        data: "request not found",
      });
    }

    const user = await User.findOne({
      where: { userId: request.User.userId },
    });

    request.status = "approved";
    await request.save();
    user.phoneNumber = request.phoneNumber;
    await user.save();

    request = await ChangePhoneRequest.findOne({
      where: { changePhoneRequestId: requestId },
      include: { all: true },
    });

    return res.json({
      success: true,
      data: request,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.update_user_business = async (req, res) => {
  const {
    name,
    address,
    about,
    shopUrl,
    ownDelivery,
    showAddress,
    start,
    end,
    days,
  } = req.body;

  const schema = Joi.object({
    name: Joi.string().required(),
    address: Joi.string().required(),
    about: Joi.string().required(),
    shopUrl: Joi.string().required(),
    ownDelivery: Joi.boolean().required(),
    showAddress: Joi.boolean().required(),
    start: Joi.string().required(),
    end: Joi.string().required(),
    days: Joi.array().items(Joi.string()).min(1),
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
    let old = await UserBusiness.findAll({
      where: { userId: req.user.id },
    });

    if (old.length > 0) {
      for (const data of old) {
        await data.destroy();
      }
    }

    await UserBusiness.create({
      userId: req.user.id,
      name,
      address,
      about,
      shopUrl,
      ownDelivery,
      showAddress,
    });

    old = await WorkingTime.findAll({
      where: { userId: req.user.id },
    });

    if (old.length > 0) {
      for (const data of old) {
        await data.destroy();
      }
    }

    await WorkingTime.create({
      userId: req.user.id,
      start,
      end,
    });

    old = await WorkingDay.findAll({
      where: { userId: req.user.id },
    });

    if (old.length > 0) {
      for (const data of old) {
        data.destroy();
      }
    }

    for (const day of days) {
      await WorkingDay.create({
        userId: req.user.id,
        day,
      });
    }

    const role = await Role.findOne({ where: { name: "seller" } });
    if (!role) {
      return res.status(404).json({
        success: false,
        data: "Role not found",
      });
    }

    req.user.roleId = role.id;
    await req.user.save();

    const user = await User.findOne({
      where: { id: req.user.id },
      include: { all: true },
    });

    return res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.update_user_work_time = async (req, res) => {
  const { start, end } = req.body;

  const schema = Joi.object({
    start: Joi.string().required(),
    end: Joi.string().required(),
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
    let old = await WorkingTime.findAll({
      where: { userId: req.user.id },
    });

    if (old.length > 0) {
      for (const data of old) {
        await data.destroy();
      }
    }

    const workTime = await WorkingTime.create({
      userId: req.user.id,
      start,
      end,
    });

    return res.json({
      success: true,
      data: workTime,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.update_user_work_days = async (req, res) => {
  const { days } = req.body;

  const schema = Joi.object({
    days: Joi.array().items(Joi.string()).min(1),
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
    const old = await WorkingDay.findAll({
      where: { userId: req.user.id },
    });

    if (old.length > 0) {
      for (const data of old) {
        data.destroy();
      }
    }
    let workDays;
    for (const day of days) {
      workDays = await WorkingDay.create({
        userId: req.user.id,
        day,
      });
    }

    workDays = await WorkingDay.findAll({
      where: { userId: req.user.id },
    });

    return res.json({
      success: true,
      data: workDays,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.update_user_role = async (req, res) => {
  const { roleId, userId } = req.body;

  const schema = Joi.object({
    roleId: Joi.string().required(),
    userId: Joi.string().required(),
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
    const role = await Role.findOne({
      where: { roleId },
    });

    if (!role) {
      return res.status(404).json({
        success: false,
        data: "Role not found",
      });
    }

    const user = await User.findOne({
      where: { userId },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        data: "User not found",
      });
    }

    user.roleId = role.id;
    await user.save();

    return res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.disable_account = async (req, res) => {
  try {
    req.user.isConfirmed = false;
    await req.user.save();

    return res.json({
      success: true,
      data: "Account Disabled",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};
