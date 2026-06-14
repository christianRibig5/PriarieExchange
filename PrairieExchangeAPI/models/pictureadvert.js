"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class PictureAdvert extends Model {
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
  PictureAdvert.init(
    {
      pictureAdvertId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      imageUrl: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Picture Advert must have an image url" },
          notEmpty: { msg: "image url must not be empty" },
        },
      },
    },
    {
      sequelize,
      modelName: "PictureAdvert",
      tableName: "pictureAdverts",
    }
  );
  return PictureAdvert;
};
