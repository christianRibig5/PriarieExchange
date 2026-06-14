const { Role, Country, State, City } = require("../models");
const axios = require("axios");
const fs = require("fs");
const readline = require("readline");
const { google } = require("googleapis");
var FormData = require("form-data");

const KEYFILEPATH = "vital-wavelet-253914-a6d6b623d214.json";
const SCOPES = ["https://www.googleapis.com/auth/drive"];

const auth = new google.auth.GoogleAuth({
  keyFile: KEYFILEPATH,
  scopes: SCOPES,
});

module.exports.home = async (req, res) => {
  return res.redirect("https://nazycodes.com.ng");
};

module.exports.default_data = async (req, res) => {
  try {
    const roles = await Role.findAll();

    return res.send({
      success: true,
      data: { roles },
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.seedCountryStateCity = async (req, res) => {
  try {
    const countryResponse = await axios.get(
      "https://api.countrystatecity.in/v1/countries",
      {
        headers: {
          "X-CSCAPI-KEY":
            "QURkZFZPTk1QM0dHUVlqTkdkQzJ3V2lSTlB1NHhhRERzRUR5YnE5TQ==",
        },
      }
    );

    console.log("Seeding Countries");
    for (let country of countryResponse.data) {
      await Country.create({ name: country.name, iso2: country.iso2 });
    }

    const stateResponse = await axios.get(
      "https://api.countrystatecity.in/v1/states",
      {
        headers: {
          "X-CSCAPI-KEY":
            "QURkZFZPTk1QM0dHUVlqTkdkQzJ3V2lSTlB1NHhhRERzRUR5YnE5TQ==",
        },
      }
    );

    let countries = await Country.findAll();

    console.log("Seeding States");
    for (let country of countries) {
      for (let state of stateResponse.data) {
        if (state.country_code == country.iso2) {
          await State.create({
            countryId: country.id,
            name: state.name,
            iso2: state.iso2,
          });
        }
      }
    }

    let states = await State.findAll({
      include: { all: true },
    });

    console.log("Seeding Cities");
    for (let state of states) {
      const cityResponse = await axios.get(
        `https://api.countrystatecity.in/v1/countries/${state.Country.iso2}/states/${state.iso2}/cities`,
        {
          headers: {
            "X-CSCAPI-KEY":
              "QURkZFZPTk1QM0dHUVlqTkdkQzJ3V2lSTlB1NHhhRERzRUR5YnE5TQ==",
          },
        }
      );

      for (let city of cityResponse.data) {
        City.create({
          stateId: state.id,
          name: city.name,
        });
      }
    }

    res.send({
      status: true,
      message: "Data Seeded successfully",
    });
  } catch (error) {
    console.log(`error`, error);
  }
};

module.exports.googleFileUpload = async (req, res) => {
  const driveService = google.drive({ version: "v3", auth });

  let fileMetaData = {
    name: req.files.image.name,
    parents: ["10e9nWdQ-sEXbiqhQ_H-NN5IRPMiJW0V-"],
  };

  let media = {
    mimeType: req.files.image.type,
    body: fs.createReadStream(req.files.image.path),
  };

  const fileSize = fs.statSync(req.files.image.path).size;

  try {
    let response = await driveService.files.create(
      {
        resource: fileMetaData,
        media: media,
      },
      {
        onUploadProgress: (evt) => {
          const progress = (evt.bytesRead / fileSize) * 100;
          readline.clearLine(process.stdout, 0);
          readline.cursorTo(process.stdout, 0);
          process.stdout.write(`${Math.round(progress)}% complete`);
        },
      }
    );

    driveService.permissions.create(
      {
        resource: {
          type: "anyone",
          role: "reader",
        },
        fileId: response.data.id,
        fields: "id",
      },
      function (err, res) {
        if (err) {
          console.log(err);
        }
        console.log(res.data);
      }
    );

    console.log(response.data.id);
    return res.send({
      status: "success",
      data: `https://drive.google.com/file/d/${response.data.id}/view`,
    });
  } catch (error) {
    console.log(error);
  }
};
