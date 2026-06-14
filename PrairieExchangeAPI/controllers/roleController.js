const { Role } = require("../models");

module.exports.get_roles = async (req, res) => {
  try {
    const roles = await Role.findAll({});
    return res.send({
      success: true,
      data: roles,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_role = async (req, res) => {
  const { roleId } = req.params;
  try {
    const role = await Role.findOne({
      where: { roleId },
    });

    if (!role)
      return res.status(404).json({
        success: false,
        data: "Role not found",
      });

    return res.json({
      success: true,
      data: role,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.create_role = async (req, res) => {
  const { name } = req.body;
  try {
    const createdRole = await Role.create({ name });
    return res.json({
      success: true,
      data: createdRole,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.update_role = async (req, res) => {
  const { name } = req.body;
  const { roleId } = req.params;

  try {
    const roleToUpdate = await Role.findOne({
      where: { roleId },
    });
    if (!roleToUpdate)
      return res.status(404).json({
        success: false,
        data: "Role not found",
      });

    if (name) roleToUpdate.name = name;

    await roleToUpdate.save();

    return res.json({
      success: true,
      data: roleToUpdate,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.delete_role = async (req, res) => {
  const { roleId } = req.params;
  try {
    const role = await Role.findOne({ where: { roleId } });

    if (!role)
      return res.status(404).json({
        success: false,
        data: "Role not found",
      });
    await role.destroy();

    return res.json({
      success: true,
      data: "role deleted!",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ error: error.errors[0].message });
  }
};
