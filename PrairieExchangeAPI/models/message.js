"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Message extends Model {
    static associate(models) {
      // define association here
      this.belongsTo(models.User, {
        foreignKey: "senderId",
        as: "Sender",
        onDelete: "CASCADE",
      });
      this.belongsTo(models.Chat, {
        foreignKey: "chatId",
        onDelete: "CASCADE",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
        senderId: undefined,
        chatId: undefined,
      };
    }
  }
  Message.init(
    {
      messageId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      chatId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      senderId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      message: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: {
          notNull: { msg: "Chat message value must be provided" },
          notEmpty: { msg: "Chat message value must not be empty" },
        },
      },
    },
    {
      sequelize,
      modelName: "Message",
      tableName: "messages",
    }
  );
  return Message;
};
