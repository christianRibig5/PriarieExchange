"use strict";
const { v4: uuidv4 } = require("uuid");

module.exports = {
  up: async (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert("roles", [
      {
        roleId: uuidv4(),
        name: "seller",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        roleId: uuidv4(),
        name: "buyer",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        roleId: uuidv4(),
        name: "admin",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete("roles", null, {});
  },
};
