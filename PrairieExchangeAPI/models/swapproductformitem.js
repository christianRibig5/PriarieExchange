"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class SwapProductFormItem extends Model {
    static associate(models) {
      // define association here
      this.belongsTo(models.SwapProductDetail, {
        foreignKey: "swapProductDetailId",
        onDelete: "CASCADE",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
        swapProductDetailId: undefined,
      };
    }
  }
  SwapProductFormItem.init(
    {
      swapProductFormItemId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      swapProductDetailId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      value: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "SwapProductFormItem",
      tableName: "swapProductFormItems",
    }
  );
  return SwapProductFormItem;
};
