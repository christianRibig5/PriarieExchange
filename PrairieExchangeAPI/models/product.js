"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Product extends Model {
    static associate(models) {
      // define association here
      this.hasMany(models.CallRequest, {
        foreignKey: "productId",
      });
      this.hasMany(models.Subscription, {
        foreignKey: "productId",
      });
      this.hasMany(models.ProductFormDetail, {
        foreignKey: "productId",
      });
      this.hasMany(models.ProductImage, {
        foreignKey: "productId",
      });
      this.hasMany(models.Chat, {
        foreignKey: "productId",
      });
      this.hasMany(models.ProductFeedback, {
        foreignKey: "productId",
      });
      this.hasMany(models.ProductBid, {
        foreignKey: "productId",
      });
      this.hasMany(models.SwapProduct, {
        foreignKey: "productId",
      });
      this.belongsTo(models.ProductSubCategory, {
        foreignKey: "productSubCategoryId",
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
        productSubCategoryId: undefined,
        userId: undefined,
      };
    }
  }
  Product.init(
    {
      productId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      productSubCategoryId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Product name must be provided" },
          notEmpty: { msg: "Product name must not be empty" },
        },
      },
      description: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Product description must be provided" },
          notEmpty: { msg: "Product description must not be empty" },
        },
      },
      address: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Product address must be provided" },
          notEmpty: { msg: "Product address must not be empty" },
        },
      },
      price: {
        type: DataTypes.DOUBLE,
        allowNull: false,
        validate: {
          notNull: { msg: "Product must have a price" },
        },
      },
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notNull: { msg: "Product must have a quantity" },
        },
      },
      status: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Product status must be provided" },
          notEmpty: { msg: "Product status must not be empty" },
        },
      },
      country: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Product country must be provided" },
          notEmpty: { msg: "Product country must not be empty" },
        },
      },
      state: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Product state must be provided" },
          notEmpty: { msg: "Product state must not be empty" },
        },
      },
      city: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Product city must be provided" },
          notEmpty: { msg: "Product city must not be empty" },
        },
      },
      currency: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      isVIP: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      isSwappable: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: "Product",
      tableName: "products",
    }
  );
  return Product;
};
