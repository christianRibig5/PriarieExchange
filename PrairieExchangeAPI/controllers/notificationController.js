const { NotificationType, Notification, User } = require("../models");
const { Op } = require("sequelize");
const Joi = require("joi");

module.exports.get_notification_types = async (req, res) => {
  try {
    const notificationTypes = await NotificationType.findAll({
      include: { all: true },
    });
    return res.send({
      success: true,
      data: notificationTypes,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_notification_type = async (req, res) => {
  const { notificationTypeId } = req.params;
  try {
    const notificationType = await NotificationType.findOne({
      where: { notificationTypeId },
      include: { all: true },
    });

    if (!notificationType)
      return res.status(404).json({
        success: false,
        data: "Notification Type not found",
      });

    return res.json({
      success: true,
      data: notificationType,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.create_notification_type = async (req, res) => {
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
    const createdNotificationType = await NotificationType.create({ name });
    return res.json({
      success: true,
      data: createdNotificationType,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.update_notification_type = async (req, res) => {
  const { name } = req.body;
  const { notificationTypeId } = req.params;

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
    const notificationType = await NotificationType.findOne({
      where: { notificationTypeId },
    });
    if (!notificationType)
      return res.status(404).json({
        success: false,
        data: "Notification Type not found",
      });

    notificationType.name = name;

    await notificationType.save();

    return res.json({
      success: true,
      data: notificationType,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.delete_notification_type = async (req, res) => {
  const { notificationTypeId } = req.params;
  try {
    const notificationType = await NotificationType.findOne({
      where: { notificationTypeId },
    });

    if (!notificationType)
      return res.status(404).json({
        success: false,
        data: "Notification Type not found",
      });
    await notificationType.destroy();

    return res.json({
      success: true,
      data: "Notification Type deleted!",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ error: error.errors[0].message });
  }
};

module.exports.get_all_notifications = async (req, res) => {
  try {
    const notifications = await Notification.findAll({
      include: { all: true },
    });
    return res.send({
      success: true,
      data: notifications,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_my_notifications = async (req, res) => {
  try {
    const notifications = await Notification.findAll({
      where: { receiverId: req.user.id },
      include: { all: true },
    });
    return res.send({
      success: true,
      data: notifications,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_a_notification = async (req, res) => {
  const { notificationId } = req.params;
  try {
    const notification = await Notification.findOne({
      where: { notificationId },
      include: { all: true },
    });

    if (!notification) {
      return res.status(404).json({
        success: false,
        data: "Notification Not found",
      });
    }

    return res.send({
      success: true,
      data: notification,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.create_notification = async (req, res) => {
  const { notificationTypeId, receiverId, message } = req.body;

  const schema = Joi.object({
    notificationTypeId: Joi.string().required(),
    receiverId: Joi.string().required(),
    message: Joi.string().required(),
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
    const notificationType = await NotificationType.findOne({
      where: { notificationTypeId },
    });

    if (!notificationType) {
      return res.status(404).json({
        success: false,
        data: "Notification Type Not found",
      });
    }

    const receiver = await User.findOne({
      where: { userId: receiverId },
    });

    if (!receiver) {
      return res.status(404).json({
        success: false,
        data: "Receiver Not found",
      });
    }

    const notification = await Notification.create({
      receiverId: receiver.id,
      typeId: notificationType.id,
      message: message,
      seen: false,
    });

    return res.send({
      success: true,
      data: notification,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.mark_as_read = async (req, res) => {
  const { notificationId } = req.params;

  try {
    const notification = await Notification.findOne({
      where: { notificationId },
    });
    if (!notification)
      return res.status(404).json({
        success: false,
        data: "Notification not found",
      });

    notification.seen = true;

    await notification.save();

    return res.json({
      success: true,
      data: notification,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.mark_all_as_read = async (req, res) => {
  try {
    const notifications = await Notification.findAll({
      where: { receiverId: req.user.id },
    });

    for (const notification of notifications) {
      notification.seen = true;

      await notification.save();
    }

    return res.json({
      success: true,
      data: notifications,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.delete_notification = async (req, res) => {
  const { notificationId } = req.params;
  try {
    const notification = await Notification.findOne({
      where: { notificationId },
    });

    if (!notification)
      return res.status(404).json({
        success: false,
        data: "notification not found",
      });
    await notification.destroy();

    return res.json({
      success: true,
      data: "notification deleted!",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ error: error.errors[0].message });
  }
};
