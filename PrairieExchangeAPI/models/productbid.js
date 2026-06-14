"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ProductBid extends Model {
    static associate(models) {
      // define association here
      this.belongsTo(models.User, {
        foreignKey: "bidderId",
        as: "Bidder",
        onDelete: "CASCADE",
      });
      this.belongsTo(models.User, {
        foreignKey: "ownerId",
        as: "Owner",
        onDelete: "CASCADE",
      });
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
        bidderId: undefined,
        ownerId: undefined,
      };
    }
  }
  ProductBid.init(
    {
      productBidId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      bidderId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      ownerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      productId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      amount: {
        type: DataTypes.DOUBLE,
        allowNull: false,
        validate: {
          notNull: { msg: "Product Bid must have an amount" },
        },
      },
    },
    {
      sequelize,
      modelName: "ProductBid",
      tableName: "productBids",
    }
  );
  return ProductBid;
};
