"use strict";
const { v4: uuidv4 } = require("uuid");

module.exports = {
  up: async (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert("notificationTypes", [
      {
        notificationTypeId: uuidv4(),
        name: "general",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        notificationTypeId: uuidv4(),
        name: "chat",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        notificationTypeId: uuidv4(),
        name: "new product",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        notificationTypeId: uuidv4(),
        name: "product bid",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        notificationTypeId: uuidv4(),
        name: "call request",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        notificationTypeId: uuidv4(),
        name: "product status",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete("notificationTypes", null, {});
  },
};
