"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class UserBusiness extends Model {
    static associate(models) {
      // define association here
      this.belongsTo(models.User, {
        foreignKey: "userId",
        onDelete: "CASCADE",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
        userId: undefined,
      };
    }
  }
  UserBusiness.init(
    {
      userBusinessId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "User Business must have a Name" },
          notEmpty: { msg: "Name must not be empty" },
          len: {
            args: [3, 1000],
            msg: "User Business name must be up to 3 characters long",
          },
        },
      },
      address: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "User Business must have an address" },
          notEmpty: { msg: "Address must not be empty" },
          len: {
            args: [3, 1000],
            msg: "Address must be up to 3 characters long",
          },
        },
      },
      about: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "User Business must have an about" },
          notEmpty: { msg: "about must not be empty" },
          len: {
            args: [3, 1000],
            msg: "about must be up to 3 characters long",
          },
        },
      },
      shopUrl: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "User Business must have a shopUrl" },
          notEmpty: { msg: "shopUrl must not be empty" },
        },
      },
      ownDelivery: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      showAddress: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "UserBusiness",
      tableName: "userBusinesses",
    }
  );
  return UserBusiness;
};
