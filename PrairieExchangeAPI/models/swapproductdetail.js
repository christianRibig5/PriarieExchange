"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class SwapProductDetail extends Model {
    static associate(models) {
      // define association here
      this.hasMany(models.SwapProductFormItem, {
        foreignKey: "swapProductDetailId",
      });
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
  SwapProductDetail.init(
    {
      swapProductDetailId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      swapProductId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "SwapProductDetail",
      tableName: "swapProductDetails",
    }
  );
  return SwapProductDetail;
};
