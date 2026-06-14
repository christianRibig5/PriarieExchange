const { Admins } = require("../models");

module.exports.get_admins = async (req, res) => {
  try {
    const admins = await Admins.findAll();

    return res.send({
      success: true,
      data: admins,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_an_admin = async (req, res) => {
  const { adminId } = req.params;

  try {
    const admin = await Admins.findOne({
      where: { adminId },
    });

    if (!admin) {
      return res.status(404).json({
        success: false,
        data: "Admin not found",
      });
    }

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

module.exports.get_logged_in_admin = async (req, res) => {
  try {
    return res.send({
      success: true,
      data: req.admin,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};
