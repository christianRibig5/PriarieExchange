"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class CallRequest extends Model {
    static associate(models) {
      // define association here
      this.belongsTo(models.Product, {
        foreignKey: "productId",
        onDelete: "CASCADE",
      });
      this.belongsTo(models.User, {
        foreignKey: "userId",
        onDelete: "CASCADE",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
        productId: undefined,
        userId: undefined,
      };
    }
  }
  CallRequest.init(
    {
      callRequestId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      productId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      phoneNumber: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          len: {
            args: [11, 20],
            msg: "Phone Number must be up to 11 characters long",
          },
        },
      },
    },
    {
      sequelize,
      modelName: "CallRequest",
      tableName: "callRequests",
    }
  );
  return CallRequest;
};
