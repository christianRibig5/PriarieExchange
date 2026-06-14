"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class NotificationType extends Model {
    static associate(models) {
      // define association here
      this.hasMany(models.Notification, { foreignKey: "typeId" });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
      };
    }
  }
  NotificationType.init(
    {
      notificationTypeId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      name: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: {
          notNull: { msg: "Notification Type name must be provided" },
          notEmpty: { msg: "Notification Type name must not be empty" },
        },
      },
    },
    {
      sequelize,
      modelName: "NotificationType",
      tableName: "notificationTypes",
    }
  );
  return NotificationType;
};
