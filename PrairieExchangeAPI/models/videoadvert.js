"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class VideoAdvert extends Model {
    static associate(models) {
      // define association here
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
      };
    }
  }
  VideoAdvert.init(
    {
      videoAdvertId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      link: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Video Advert must have a link" },
          notEmpty: { msg: "link must not be empty" },
        },
      },
    },
    {
      sequelize,
      modelName: "VideoAdvert",
      tableName: "videoAdverts",
    }
  );
  return VideoAdvert;
};
