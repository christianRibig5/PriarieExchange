"use strict";
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("userSettings", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      userSettingId: {
        allowNull: false,
        type: Sequelize.STRING,
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        onDelete: "CASCADE",
        references: {
          model: "users",
          key: "id",
          as: "userId",
        },
      },
      enableChat: {
        allowNull: false,
        type: Sequelize.BOOLEAN,
      },
      enableFeedback: {
        allowNull: false,
        type: Sequelize.BOOLEAN,
      },
      enableRecommendations: {
        allowNull: false,
        type: Sequelize.BOOLEAN,
      },
      enableADs: {
        allowNull: false,
        type: Sequelize.BOOLEAN,
      },
      enableSMS: {
        allowNull: false,
        type: Sequelize.BOOLEAN,
      },
      enableWebNotifications: {
        allowNull: false,
        type: Sequelize.BOOLEAN,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("userSettings");
  },
};
