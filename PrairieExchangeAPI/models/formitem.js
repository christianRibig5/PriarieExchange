"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class FormItem extends Model {
    static associate(models) {
      // define association here
      this.hasMany(models.FormValue, {
        foreignKey: "formItemId",
      });
      this.belongsTo(models.ProductSubCategory, {
        foreignKey: "productSubCategoryId",
        onDelete: "CASCADE",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
        productSubCategoryId: undefined,
      };
    }
  }
  FormItem.init(
    {
      formItemId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      productSubCategoryId: {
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
      modelName: "FormItem",
      tableName: "formItems",
    }
  );
  return FormItem;
};
