"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class State extends Model {
    static associate(models) {
      // define association here
      this.hasMany(models.City, {
        foreignKey: "stateId",
      });
      this.belongsTo(models.Country, {
        foreignKey: "countryId",
        onDelete: "CASCADE",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
        countryId: undefined,
      };
    }
  }
  State.init(
    {
      stateId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      countryId: {
        type: DataTypes.INTEGER,
        allowNull: false,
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
      modelName: "State",
      tableName: "states",
    }
  );
  return State;
};
