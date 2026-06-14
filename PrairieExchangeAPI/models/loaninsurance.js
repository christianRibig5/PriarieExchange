"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class LoanInsurance extends Model {
    static associate(models) {
      // define association here
      this.belongsTo(models.LoanApplication, {
        foreignKey: "loanApplicationId",
        onDelete: "CASCADE",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
        loanApplicationId: undefined,
      };
    }
  }
  LoanInsurance.init(
    {
      loanInsuranceId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      loanApplicationId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      typeOfCar: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      yearOfManufacture: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      locationOfUse: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "LoanInsurance",
      tableName: "loanInsurances",
    }
  );
  return LoanInsurance;
};
