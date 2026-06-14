"use strict";
const { Model } = require("sequelize");
const bcrypt = require("bcrypt");

module.exports = (sequelize, DataTypes) => {
  class Admins extends Model {
    static associate(models) {
      // define association here
      this.belongsTo(models.Role, {
        foreignKey: "roleId",
        onDelete: "CASCADE",
      });
    }

    toJSON() {
      return {
        ...this.get(),
        id: undefined,
        roleId: undefined,
        password: undefined,
      };
    }
  }
  Admins.init(
    {
      adminId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      roleId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: { msg: "Must be a valid email address" },
        },
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Admin must have a password" },
          is: {
            args: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,255}$/,
            msg: "Password must be 6 to 20 characters which contain at least one numeric digit, one uppercase and one lowercase letter",
          },
        },
      },
      token: {
        allowNull: true,
        type: DataTypes.STRING,
      },
    },
    {
      sequelize,
      modelName: "Admins",
      tableName: "admins",
    }
  );

  Admins.beforeCreate(async (admin, options) => {
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(admin.password, salt);
    admin.password = hashedPassword;
  });

  Admins.login = async function (email, password) {
    const admin = await this.findOne({ where: { email } });

    if (admin) {
      const auth = await bcrypt.compare(password, admin.password);
      if (auth) return admin;

      throw Error("incorrect password");
    }
    throw Error("incorrect email");
  };

  return Admins;
};
