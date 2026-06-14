"use strict";
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("loanInsurances", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      loanInsuranceId: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      loanApplicationId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        onDelete: "CASCADE",
        references: {
          model: "loanApplications",
          key: "id",
          as: "loanApplicationId",
        },
      },
      typeOfCar: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      yearOfManufacture: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      locationOfUse: {
        type: Sequelize.STRING,
        allowNull: false,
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
    await queryInterface.dropTable("loanInsurances");
  },
};
