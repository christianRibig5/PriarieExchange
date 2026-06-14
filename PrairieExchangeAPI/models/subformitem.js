"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class SubFormItem extends Model {
    static associate(models) {
      // define association here
      this.hasMany(models.SubFormValue, {
        foreignKey: "subFormItemId",
      });
      this.belongsTo(models.FormValue, {
        foreignKey: "formValueId",
        onDelete: "CASCADE",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
        formValueId: undefined,
      };
    }
  }
  SubFormItem.init(
    {
      subFormItemId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      formValueId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      type: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "SubFormItem",
      tableName: "subFormItems",
    }
  );
  return SubFormItem;
};
