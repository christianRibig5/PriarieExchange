const { Role, User, AvailableProductBoost, UserSetting } = require("../models");
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const Joi = require("joi");
const sendEmail = require("../utils/sendEmail");
const axios = require("axios");
const shortid = require("shortid");

dotenv.config();
const key = process.env.JWT;
const emailSecret = process.env.EMAIL;
const termii_key = process.env.TERMII_KEY;

// create a jwt token
const createToken = (userId) => {
  return jwt.sign({ userId }, key, {});
};

const createAdminToken = (adminId) => {
  return jwt.sign({ adminId }, key, {});
};

const createEmailToken = (userId) => {
  return jwt.sign({ userId }, emailSecret, { expiresIn: "1d" });
};

shortid.characters(
  "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ$@"
);

module.exports.create_user = async (req, res) => {
  const { firstName, lastName, email, phoneNumber, password } = req.body;

  const schema = Joi.object({
    firstName: Joi.string().required(),
    lastName: Joi.string().required(),
    email: Joi.string().email().required(),
    phoneNumber: Joi.string().required(),
    password: Joi.string().required(),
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
    const role = await Role.findOne({ where: { name: "buyer" } });
    if (!role) {
      return res.status(404).json({
        success: false,
        data: "Role not found",
      });
    }

    const user = await User.create({
      roleId: role.id,
      firstName,
      lastName,
      email,
      phoneNumber,
      password,
      isVIP: false,
    });

    await UserSetting.create({
      userId: user.id,
      enableChat: false,
      enableFeedback: false,
      enableRecommendations: false,
      enableADs: false,
      enableSMS: false,
      enableWebNotifications: false,
    });

    let date = new Date();

    await AvailableProductBoost.create({
      userId: user.id,
      number: 0,
      days: 0,
      endDate: date.toISOString(),
    });

    const emailToken = createEmailToken(user.userId);
    const url = `https://apis.caj37.com/v1/verify/${emailToken}`;

    await sendEmail(
      user.email,
      "Email Verification",
      { name: user.name, url },
      "../utils/template/confirmEmail.handlebars"
    );

    await sendEmail(
      user.email,
      "Account Created Successfully",
      {},
      "../utils/template/registrationConfirmed.handlebars"
    );

    return res.send({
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

module.exports.verify_account = async (req, res) => {
  const { token } = req.params;
  try {
    const { userId } = jwt.verify(token, emailSecret);

    if (!userId) {
      return res.redirect("https://nazycodes.com.ng");
    }

    await User.update({ isConfirmed: true }, { where: { userId } });

    return res.redirect("https://caj37.com");
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.create_admin = async (req, res) => {
  const { email, password } = req.body;

  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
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
    const role = await Role.findOne({ where: { name: "admin" } });
    if (!role) {
      return res.status(404).json({
        success: false,
        data: "Role not found",
      });
    }

    const admin = await User.create({ roleId: role.id, email, password });

    return res.send({
      success: true,
      data: admin,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.login = async (req, res) => {
  const { email, password } = req.body;

  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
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
    let user = await User.login(email, password);

    if (!user.isConfirmed) {
      return res.status(400).json({
        success: false,
        data: "Please Verify Your Account",
      });
    }

    const token = createToken(user.userId);

    return res.json({
      success: true,
      data: user,
      token: token,
    });
  } catch (error) {
    if (
      error.message === "incorrect password" ||
      error.message === "incorrect email"
    ) {
      return res.status(400).json({
        success: false,
        data: "incorrect User details",
      });
    }

    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.verify_admin_login = async (req, res) => {
  const { code, adminId } = req.body;
  try {
    const admin = await User.findOne({
      where: { userId: adminId },
      include: { all: true },
    });

    if (!admin) {
      return res.status(400).json({
        success: false,
        data: "admin not found",
      });
    }

    if (admin.token !== code && admin.token) {
      return res.status(400).json({
        success: false,
        data: "invalid code",
      });
    }

    await User.update({ token: "" }, { where: { userId: admin.userId } });

    const token = createToken(admin.userId);

    return res.json({
      success: true,
      data: admin,
      token: token,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.adminLogin = async (req, res) => {
  const { email, password } = req.body;

  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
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
    let admin = await User.adminLogin(email, password);

    const role = await Role.findOne({
      where: { id: admin.roleId },
    });
    if (role.name !== "admin") {
      return res.status(400).json({
        success: false,
        data: "not an admin",
      });
    }

    const code = shortid.generate();
    await User.update({ token: code }, { where: { userId: admin.userId } });

    await sendEmail(
      admin.email,
      "Login Code",
      { name: "Admin", code: code },
      "../utils/template/loginCode.handlebars"
    );

    return res.json({
      success: true,
      message: "Please Chek Your mail for login code",
      adminId: admin.userId,
    });
  } catch (error) {
    if (
      error.message === "incorrect password" ||
      error.message === "incorrect email"
    ) {
      return res.status(400).json({
        success: false,
        data: "incorrect Admin details",
      });
    }

    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.change_password = async (req, res) => {
  const { oldPassword, password } = req.body;

  const schema = Joi.object({
    oldPassword: Joi.string().required(),
    password: Joi.string().required(),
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

  if (!password.match(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,255}$/)) {
    return res.status(400).json({
      success: false,
      data: "Password must be 6 to 20 characters which contain at least one numeric digit, one uppercase and one lowercase letter",
    });
  }

  try {
    const auth = await bcrypt.compare(oldPassword, req.user.password);
    if (auth) {
      const salt = await bcrypt.genSalt();
      const hashedPassword = await bcrypt.hash(password, salt);
      req.user.password = hashedPassword;
      await req.user.save();
    } else {
      return res.status(400).json({
        success: false,
        data: "wrong old password",
      });
    }

    return res.json({
      success: true,
      data: "password changed",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.send_reset_password_mail = async (req, res) => {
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
    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        data: "user not found",
      });
    }

    const emailToken = createEmailToken(user.userId);
    const url = `https://apis.caj37.com/v1/verify-password/${emailToken}`;

    await sendEmail(
      user.email,
      "Reset Password",
      { name: user.name, url },
      "../utils/template/resetPassword.handlebars"
    );

    return res.json({
      success: true,
      data: "Email sent",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.verify_reset_password = async (req, res) => {
  const { token } = req.params;
  try {
    const { userId } = jwt.verify(token, emailSecret);

    if (!userId) {
      return res.redirect("https://caj37.com/#/unauthorized");
    }

    await User.update({ isConfirmed: true }, { where: { userId } });

    // TODO: redirect to screen with userId that will tell user to enter new password
    return res.redirect(`https://caj37.com/#/reset/password-link/${userId}`);
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.reset_password = async (req, res) => {
  const { userId } = req.params;
  const { password } = req.body;

  try {
    const user = await User.findOne({
      where: { userId },
      include: { all: true },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        data: "user not found",
      });
    }

    if (!password) {
      return res.status(400).json({
        success: false,
        data: "password not passed",
      });
    }

    if (!password.match(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,255}$/)) {
      return res.status(400).json({
        success: false,
        data: "Password must be 6 to 20 characters which contain at least one numeric digit, one uppercase and one lowercase letter",
      });
    }

    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);
    user.password = hashedPassword;
    await user.save();

    return res.json({
      success: true,
      data: "Successful",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.send_phone_otp = async (req, res) => {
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
    const response = await axios.post(
      "https://api.ng.termii.com/api/sms/otp/send",
      {
        api_key: termii_key,
        message_type: "NUMERIC",
        to: phoneNumber,
        from: "ecrts",
        channel: "dnd",
        pin_attempts: 10,
        pin_time_to_live: 5,
        pin_length: 6,
        pin_placeholder: "< 1234 >",
        message_text: "Your pin is < 1234 >",
        pin_type: "NUMERIC",
      }
    );

    return res.json({
      success: true,
      data: response.data,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.data,
    });
  }
};

module.exports.verify_otp = async (req, res) => {
  const { pinId, pin } = req.body;

  const schema = Joi.object({
    pinId: Joi.string().required(),
    pin: Joi.string().required(),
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
    const response = await axios.post(
      "https://api.ng.termii.com/api/sms/otp/verify",
      {
        api_key: termii_key,
        pin_id: pinId,
        pin: pin,
      }
    );

    return res.json({
      success: true,
      data: response.data,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.data,
    });
  }
};

module.exports.send_email_code = async (req, res) => {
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
    const code = shortid.generate();
    await User.update(
      { emailToken: code },
      { where: { userId: req.user.userId } }
    );

    await sendEmail(
      email,
      "Email Code",
      { name: req.user.name, code: code },
      "../utils/template/loginCode.handlebars"
    );

    return res.json({
      success: true,
      data: "Email sent",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.data,
    });
  }
};

module.exports.verify_email_code = async (req, res) => {
  const { code } = req.body;

  const schema = Joi.object({
    code: Joi.string().required(),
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
    if (req.user.emailToken !== code && req.user.emailToken) {
      return res.status(400).json({
        success: false,
        data: "invalid code",
      });
    }

    await User.update(
      { emailToken: "" },
      { where: { userId: req.user.userId } }
    );

    return res.json({
      success: true,
      data: "Verified",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};
