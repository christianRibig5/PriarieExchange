"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Country extends Model {
    static associate(models) {
      // define association here
      this.hasMany(models.State, {
        foreignKey: "countryId",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
      };
    }
  }
  Country.init(
    {
      countryId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      iso2: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Country",
      tableName: "countries",
    }
  );
  return Country;
};
