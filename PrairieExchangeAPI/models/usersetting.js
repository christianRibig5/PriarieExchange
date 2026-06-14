"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class UserSetting extends Model {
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
  UserSetting.init(
    {
      userSettingId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      enableChat: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      enableFeedback: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      enableRecommendations: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      enableADs: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      enableSMS: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      enableWebNotifications: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "UserSetting",
      tableName: "userSettings",
    }
  );
  return UserSetting;
};
