'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class SubFormValue extends Model {
    static associate(models) {
      // define association here
      this.belongsTo(models.SubFormItem, {
        foreignKey: "subFormItemId",
        onDelete: "CASCADE",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
        subFormItemId: undefined,
      };
    }
  };
  SubFormValue.init({
    subFormValueId: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
    },
    subFormItemId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    value: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  }, {
    sequelize,
    modelName: 'SubFormValue',
    tableName: 'subFormValues',
  });
  return SubFormValue;
};