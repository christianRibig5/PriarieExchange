"use strict";
const { Model } = require("sequelize");
const bcrypt = require("bcrypt");

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // define association here
      this.hasOne(models.UserBusiness, { foreignKey: "userId" });
      this.hasOne(models.UserSetting, { foreignKey: "userId" });
      this.hasOne(models.Chat, { foreignKey: "ownerId", as: "MyChats" });
      this.hasOne(models.WorkingTime, { foreignKey: "userId" });
      this.hasMany(models.CallRequest, { foreignKey: "userId" });
      this.hasMany(models.SwapProduct, { foreignKey: "userId" });
      this.hasMany(models.WorkingDay, { foreignKey: "userId" });
      this.hasMany(models.ProductFeedback, { foreignKey: "userId" });
      this.hasMany(models.ChangePhoneRequest, { foreignKey: "userId" });
      this.hasMany(models.Product, { foreignKey: "userId" });
      this.hasMany(models.Subscription, { foreignKey: "userId" });
      this.hasMany(models.Message, {
        foreignKey: "senderId",
        as: "SentMessages",
      });
      this.hasMany(models.ProductBid, { foreignKey: "bidderId", as: "Bidder" });
      this.hasMany(models.ProductBid, {
        foreignKey: "ownerId",
        as: "Owner",
      });
      this.hasMany(models.Notification, {
        foreignKey: "receiverId",
        as: "Receiver",
      });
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
  User.init(
    {
      userId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      roleId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      firstName: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      lastName: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: { msg: "Must be a valid email address" },
        },
      },
      profilePicture: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "User must have a password" },
          is: {
            args: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,255}$/,
            msg: "Password must be 6 to 20 characters which contain at least one numeric digit, one uppercase and one lowercase letter",
          },
        },
      },
      gender: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      phoneNumber: {
        type: DataTypes.STRING,
        allowNull: true,
        validate: {
          len: {
            args: [11, 20],
            msg: "Phone Number must be up to 11 characters long",
          },
        },
      },
      address: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      DOB: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      token: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      emailToken: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      isConfirmed: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      isVIP: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: "User",
      tableName: "users",
    }
  );

  User.beforeCreate(async (user, options) => {
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(user.password, salt);
    user.password = hashedPassword;
  });

  User.login = async function (email, password) {
    const user = await this.findOne({ where: { email } });

    if (user) {
      const auth = await bcrypt.compare(password, user.password);
      if (auth) return user;

      throw Error("incorrect password");
    }
    throw Error("incorrect email");
  };

  User.adminLogin = async function (email, password) {
    const user = await this.findOne({ where: { email } });

    if (user) {
      const auth = await bcrypt.compare(password, user.password);
      if (auth) return user;

      throw Error("incorrect password");
    }
    throw Error("incorrect email");
  };

  return User;
};
