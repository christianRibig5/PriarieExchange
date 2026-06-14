"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class LoanApplication extends Model {
    static associate(models) {
      // define association here
      this.hasMany(models.LoanInsurance, {
        foreignKey: "loanApplicationId",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
      };
    }
  }
  LoanApplication.init(
    {
      loanApplicationId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      occupation: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      address: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      phoneNumber: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      loanAmount: {
        type: DataTypes.DOUBLE,
        allowNull: false,
      },
      paymentDuration: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "LoanApplication",
      tableName: "loanApplications",
    }
  );
  return LoanApplication;
};
