"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ProductCategory extends Model {
    static associate(models) {
      // define association here
      this.hasMany(models.ProductSubCategory, {
        foreignKey: "productCategoryId",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
      };
    }
  }
  ProductCategory.init(
    {
      productCategoryId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      name: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: {
          notNull: { msg: "Product Category name must be provided" },
          notEmpty: { msg: "Product Category name must not be empty" },
        },
      },
      imageUrl: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "ProductCategory",
      tableName: "productCategories",
    }
  );
  return ProductCategory;
};
