const { LoanApplication, LoanInsurance } = require("../models");
const Joi = require("joi");
const sendEmail = require("../utils/sendEmail");

module.exports.get_all_loan_applications = async (req, res) => {
  try {
    const loans = await LoanApplication.findAll({
      include: { all: true },
    });

    return res.send({
      success: true,
      data: loans,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.get_a_loan_application = async (req, res) => {
  const { loanApplicationId } = req.params;

  try {
    const loan = await LoanApplication.findOne({
      where: { loanApplicationId },
      include: { all: true },
    });

    return res.send({
      success: true,
      data: loan,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.create_a_loan_application = async (req, res) => {
  const fields = req.body;

  const schema = Joi.object({
    name: Joi.string().required(),
    occupation: Joi.string().required(),
    address: Joi.string().required(),
    loanAmount: Joi.number().required(),
    phoneNumber: Joi.string().required(),
    email: Joi.string().email().required(),
    paymentDuration: Joi.string().required(),
    typeOfCar: Joi.string().required(),
    yearOfManufacture: Joi.string().required(),
    locationOfUse: Joi.string().required(),
  });

  const { error, value } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    let errorMessages = [];
    for (const err of error.details) {
      let errorMessage =
        err.path.join(" > ") +
        err.message.slice(err.message.lastIndexOf('"') + 1);
      errorMessage =
        errorMessage.charAt(0).toUpperCase() + errorMessage.slice(1);
      errorMessages.push(errorMessage);
    }

    return res.status(400).json({
      success: false,
      data: errorMessages,
    });
  }

  try {
    let loan = await LoanApplication.create({
      name: fields.name,
      occupation: fields.occupation,
      address: fields.address,
      loanAmount: fields.loanAmount,
      phoneNumber: fields.loanAmount,
      email: fields.loanAmount,
      paymentDuration: fields.paymentDuration,
    });

    await LoanInsurance.create({
      loanApplicationId: loan.id,
      typeOfCar: fields.typeOfCar,
      yearOfManufacture: fields.yearOfManufacture,
      locationOfUse: fields.locationOfUse,
    });

    loan = await LoanApplication.findOne({
      where: { id: loan.id },
      include: { all: true },
    });

    await sendEmail(
      fields.email,
      "Loan Application",
      {
        name: fields.name,
      },
      "../utils/template/loan.handlebars"
    );

    return res.send({
      success: true,
      data: loan,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error,
    });
  }
};

module.exports.delete_loan_application = async (req, res) => {
  const { loanApplicationId } = req.params;

  try {
    const loan = await LoanApplication.findOne({
      where: { loanApplicationId },
    });

    if (!loan)
      return res.status(404).json({
        success: false,
        data: "loan application not found",
      });
    await loan.destroy();

    return res.json({
      success: true,
      data: "loan application deleted!",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ error: error.errors[0].message });
  }
};
