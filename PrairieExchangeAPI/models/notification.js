"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Notification extends Model {
    static associate(models) {
      // define association here
      this.belongsTo(models.User, {
        foreignKey: "receiverId",
        as: "Receiver",
        onDelete: "CASCADE",
      });
      this.belongsTo(models.NotificationType, {
        foreignKey: "typeId",
        onDelete: "CASCADE",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
        receiverId: undefined,
        typeId: undefined,
      };
    }
  }
  Notification.init(
    {
      notificationId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      receiverId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      typeId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      message: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: {
          notNull: { msg: "Notification message must be provided" },
          notEmpty: { msg: "Notification message must not be empty" },
        },
      },
      seen: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Notification",
      tableName: "notifications",
    }
  );
  return Notification;
};
