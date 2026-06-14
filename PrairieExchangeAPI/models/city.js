"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class City extends Model {
    static associate(models) {
      // define association here
      this.belongsTo(models.State, {
        foreignKey: "stateId",
        onDelete: "CASCADE",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
        stateId: undefined,
      };
    }
  }
  City.init(
    {
      cityId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      stateId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: {
          notNull: { msg: "City name must be provided" },
          notEmpty: { msg: "City name must not be empty" },
        },
      },
    },
    {
      sequelize,
      modelName: "City",
      tableName: "cities",
    }
  );
  return City;
};
