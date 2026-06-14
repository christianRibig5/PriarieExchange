"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ProductFormDetail extends Model {
    static associate(models) {
      // define association here
      this.belongsTo(models.Product, {
        foreignKey: "productId",
        onDelete: "CASCADE",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
        productId: undefined,
      };
    }
  }
  ProductFormDetail.init(
    {
      productFormDetailId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      productId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: {
          notNull: { msg: "Product Form Detail title must be provided" },
          notEmpty: { msg: "Product Form Detail title must not be empty" },
        },
      },
      value: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: {
          notNull: { msg: "Product Form Detail value must be provided" },
          notEmpty: { msg: "Product Form Detail value must not be empty" },
        },
      },
    },
    {
      sequelize,
      modelName: "ProductFormDetail",
      tableName: "productFormDetails",
    }
  );
  return ProductFormDetail;
};
