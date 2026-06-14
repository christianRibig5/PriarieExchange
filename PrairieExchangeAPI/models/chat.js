"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Chat extends Model {
    static associate(models) {
      // define association here
      this.belongsTo(models.User, {
        foreignKey: "ownerId",
        as: "Owner",
        onDelete: "CASCADE",
      });
      this.belongsTo(models.User, {
        foreignKey: "clientId",
        as: "Client",
        onDelete: "CASCADE",
      });
      this.belongsTo(models.Product, {
        foreignKey: "productId",
        onDelete: "CASCADE",
      });
      this.hasMany(models.Message, {
        foreignKey: "chatId",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
        productId: undefined,
        ownerId: undefined,
        clientId: undefined,
      };
    }
  }
  Chat.init(
    {
      chatId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      productId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      ownerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      clientId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Chat",
      tableName: "chats",
    }
  );
  return Chat;
};
