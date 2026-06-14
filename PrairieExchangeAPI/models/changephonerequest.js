"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ChangePhoneRequest extends Model {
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
  ChangePhoneRequest.init(
    {
      changePhoneRequestId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      idType: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Change Phone Request must have a ID Type" },
          notEmpty: { msg: "ID Type must not be empty" },
        },
      },
      idNumber: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Change Phone Request must have a ID Number" },
          notEmpty: { msg: "ID Number must not be empty" },
        },
      },
      dob: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Change Phone Request must have a DOB" },
          notEmpty: { msg: "DOB must not be empty" },
        },
      },
      firstName: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Change Phone Request must have a First Name" },
          notEmpty: { msg: "First Name must not be empty" },
        },
      },
      lastName: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Change Phone Request must have a Last Name" },
          notEmpty: { msg: "Last Name must not be empty" },
        },
      },
      phoneNumber: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Change Phone Request must have a Phone Number" },
          notEmpty: { msg: "Phone Number must not be empty" },
        },
      },
      docUrl: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Change Phone Request must have a document url" },
          notEmpty: { msg: "document url must not be empty" },
        },
      },
      status: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Change Phone Request must have a status" },
          notEmpty: { msg: "Status must not be empty" },
        },
      },
    },
    {
      sequelize,
      modelName: "ChangePhoneRequest",
      tableName: "changePhoneRequests",
    }
  );
  return ChangePhoneRequest;
};
