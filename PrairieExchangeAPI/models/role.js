"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Role extends Model {
    static associate(models) {
      // define association here
      this.hasMany(models.Admins, { foreignKey: "roleId" });
      this.hasMany(models.User, { foreignKey: "roleId" });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
      };
    }
  }
  Role.init(
    {
      roleId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      name: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: {
          notNull: { msg: "role name must be provided" },
          notEmpty: { msg: "role name must not be empty" },
        },
      },
    },
    {
      sequelize,
      modelName: "Role",
      tableName: "roles",
    }
  );
  return Role;
};
