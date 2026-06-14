"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class SwapProduct extends Model {
    static associate(models) {
      // define association here
      this.hasOne(models.SwapProductDetail, {
        foreignKey: "swapProductId",
      });
      this.hasMany(models.SwapProductImage, {
        foreignKey: "swapProductId",
      });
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
  SwapProduct.init(
    {
      swapProductId: {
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
    },
    {
      sequelize,
      modelName: "SwapProduct",
      tableName: "swapProducts",
    }
  );
  return SwapProduct;
};
