"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ProductSubCategory extends Model {
    static associate(models) {
      // define association here
      this.hasMany(models.FormItem, {
        foreignKey: "productSubCategoryId",
      });
      this.hasMany(models.Product, {
        foreignKey: "productSubCategoryId",
      });
      this.belongsTo(models.ProductCategory, {
        foreignKey: "productCategoryId",
        onDelete: "CASCADE",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
        productCategoryId: undefined,
      };
    }
  }
  ProductSubCategory.init(
    {
      productSubCategoryId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      productCategoryId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: {
          notNull: { msg: "Product Subcategory name must be provided" },
          notEmpty: { msg: "Product Subcategory name must not be empty" },
        },
      },
    },
    {
      sequelize,
      modelName: "ProductSubCategory",
      tableName: "productSubCategories",
    }
  );
  return ProductSubCategory;
};
