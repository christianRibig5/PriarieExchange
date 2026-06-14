"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class SwapProductImage extends Model {
    static associate(models) {
      // define association here
      this.belongsTo(models.SwapProduct, {
        foreignKey: "swapProductId",
        onDelete: "CASCADE",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
        swapProductId: undefined,
      };
    }
  }
  SwapProductImage.init(
    {
      swapProductImageId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      swapProductId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      imageUrl: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "SwapProductImage",
      tableName: "swapProductImages",
    }
  );
  return SwapProductImage;
};
