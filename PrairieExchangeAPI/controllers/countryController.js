const { Country, City, State } = require("../models");
const Joi = require("joi");

module.exports.get_countries = async (req, res) => {
  try {
    const countries = await Country.findAll({
      include: [
        {
          model: State,
          include: City,
        },
      ],
    });

    return res.send({
      success: true,
      data: countries,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_states = async (req, res) => {
  try {
    const states = await State.findAll({
      include: { all: true },
    });

    return res.send({
      success: true,
      data: states,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_cities = async (req, res) => {
  try {
    const cities = await City.findAll({
      include: [
        {
          model: State,
          include: Country,
        },
      ],
    });

    return res.send({
      success: true,
      data: cities,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_a_country = async (req, res) => {
  const { countryId } = req.params;
  try {
    const country = await Country.findOne({
      where: { countryId },
      include: [
        {
          model: State,
          include: City,
        },
      ],
    });

    if (!country) {
      return res.status(404).json({
        success: false,
        data: "Country not found",
      });
    }

    return res.send({
      success: true,
      data: country,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_a_state = async (req, res) => {
  const { stateId } = req.params;
  try {
    const state = await State.findOne({
      where: { stateId },
      include: { all: true },
    });

    if (!state) {
      return res.status(404).json({
        success: false,
        data: "State not found",
      });
    }

    return res.send({
      success: true,
      data: state,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_a_city = async (req, res) => {
  const { cityId } = req.params;
  try {
    const city = await City.findOne({
      where: { cityId },
      include: [
        {
          model: State,
          include: Country,
        },
      ],
    });

    if (!city) {
      return res.status(404).json({
        success: false,
        data: "City not found",
      });
    }

    return res.send({
      success: true,
      data: city,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.create_a_country = async (req, res) => {
  const { name, iso2 } = req.body;

  const schema = Joi.object({
    name: Joi.string().required(),
    iso2: Joi.string().required(),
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
    const country = await Country.create({ name, iso2 });

    return res.send({
      success: true,
      data: country,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.create_a_state = async (req, res) => {
  const { countryId, name, iso2 } = req.body;

  const schema = Joi.object({
    countryId: Joi.string().required(),
    name: Joi.string().required(),
    iso2: Joi.string().required(),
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
    const country = await Country.findOne({ where: { countryId } });

    if (!country) {
      return res.status(404).json({
        success: false,
        data: "country not found",
      });
    }

    const state = await State.create({
      countryId: country.id,
      name: name,
      iso2: iso2,
    });

    return res.send({
      success: true,
      data: state,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.create_a_city = async (req, res) => {
  const { stateId, name } = req.body;

  const schema = Joi.object({
    stateId: Joi.string().required(),
    name: Joi.string().required(),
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
    const state = await State.findOne({ where: { stateId } });

    if (!state) {
      return res.status(404).json({
        success: false,
        data: "state not found",
      });
    }

    const city = await City.create({
      stateId: state.id,
      name: name,
    });

    return res.send({
      success: true,
      data: city,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.update_a_country = async (req, res) => {
  const { countryId, name } = req.body;

  const schema = Joi.object({
    countryId: Joi.string().required(),
    name: Joi.string().required(),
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
    const country = await Country.findOne({ where: { countryId } });

    if (!country) {
      return res.status(404).json({
        success: false,
        data: "country not found",
      });
    }

    country.name = name;
    await country.save();

    return res.send({
      success: true,
      data: country,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.update_a_state = async (req, res) => {
  const { stateId, countryId, name } = req.body;

  const schema = Joi.object({
    stateId: Joi.string().required(),
    countryId: Joi.string().required(),
    name: Joi.string().required(),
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
    const country = await Country.findOne({ where: { countryId } });
    if (!country) {
      return res.status(404).json({
        success: false,
        data: "country not found",
      });
    }

    const state = await State.findOne({ where: { stateId } });
    if (!state) {
      return res.status(404).json({
        success: false,
        data: "state not found",
      });
    }

    state.name = name;
    state.countryId = country.id;
    await state.save();

    return res.send({
      success: true,
      data: state,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.update_a_city = async (req, res) => {
  const { stateId, cityId, name } = req.body;

  const schema = Joi.object({
    stateId: Joi.string().required(),
    cityId: Joi.string().required(),
    name: Joi.string().required(),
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
    const city = await City.findOne({ where: { cityId } });
    if (!city) {
      return res.status(404).json({
        success: false,
        data: "city not found",
      });
    }

    const state = await State.findOne({ where: { stateId } });
    if (!state) {
      return res.status(404).json({
        success: false,
        data: "state not found",
      });
    }

    city.name = name;
    city.stateId = state.id;
    await city.save();

    return res.send({
      success: true,
      data: city,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.delete_a_country = async (req, res) => {
  const { countryId } = req.params;

  try {
    const country = await Country.findOne({ where: { countryId } });
    if (!country) {
      return res.status(404).json({
        success: false,
        data: "country not found",
      });
    }
    await country.destroy();

    return res.json({
      success: true,
      data: "chat deleted!",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.delete_a_state = async (req, res) => {
  const { stateId } = req.params;

  try {
    const state = await State.findOne({ where: { stateId } });
    if (!state) {
      return res.status(404).json({
        success: false,
        data: "state not found",
      });
    }
    await state.destroy();

    return res.json({
      success: true,
      data: "state deleted!",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.delete_a_city = async (req, res) => {
  const { cityId } = req.params;

  try {
    const city = await City.findOne({ where: { cityId } });
    if (!city) {
      return res.status(404).json({
        success: false,
        data: "city not found",
      });
    }
    await city.destroy();

    return res.json({
      success: true,
      data: "city deleted!",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};
