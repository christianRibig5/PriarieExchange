"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ProductImage extends Model {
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
  ProductImage.init(
    {
      productImageId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      productId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      imageUrl: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: {
          notNull: { msg: "Product Image image url must be provided" },
          notEmpty: { msg: "Product Image image url must not be empty" },
        },
      },
    },
    {
      sequelize,
      modelName: "ProductImage",
      tableName: "productImages",
    }
  );
  return ProductImage;
};
