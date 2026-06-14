"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class FormValue extends Model {
    static associate(models) {
      // define association here
      this.hasMany(models.SubFormItem, {
        foreignKey: "formValueId",
      });
      this.belongsTo(models.FormItem, {
        foreignKey: "formItemid",
        onDelete: "CASCADE",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
        formItemid: undefined,
      };
    }
  }
  FormValue.init(
    {
      formValueId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      formItemid: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      value: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: {
          notNull: { msg: "FormItem value must be provided" },
          notEmpty: { msg: "FormItem value must not be empty" },
        },
      },
    },
    {
      sequelize,
      modelName: "FormValue",
      tableName: "formValues",
    }
  );
  return FormValue;
};
