"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ProductFeedback extends Model {
    static associate(models) {
      // define association here
      this.belongsTo(models.Product, {
        foreignKey: "productId",
      });
      this.belongsTo(models.User, {
        foreignKey: "userId",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
        userId: undefined,
        productId: undefined,
      };
    }
  }
  ProductFeedback.init(
    {
      productFeedbackId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      productId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      rating: {
        type: DataTypes.DOUBLE,
        allowNull: false,
        validate: {
          notNull: { msg: "Product must have a rating" },
        },
      },
      description: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: {
          notNull: { msg: "Product description name must be provided" },
          notEmpty: { msg: "Product description name must not be empty" },
        },
      },
    },
    {
      sequelize,
      modelName: "ProductFeedback",
      tableName: "productFeedbacks",
    }
  );
  return ProductFeedback;
};
