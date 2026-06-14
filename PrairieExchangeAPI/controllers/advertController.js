const { PictureAdvert, VideoAdvert } = require("../models");
const Joi = require("joi");
const cloudinary = require("cloudinary").v2;
const fs = require("fs");
const readline = require("readline");
const { google } = require("googleapis");

const cloud_name = process.env.CLOUD_NAME;
const api_key = process.env.API_KEY;
const api_secret = process.env.API_SECRET;

const KEYFILEPATH = "vital-wavelet-253914-a6d6b623d214.json";
const SCOPES = ["https://www.googleapis.com/auth/drive"];

const auth = new google.auth.GoogleAuth({
  keyFile: KEYFILEPATH,
  scopes: SCOPES,
});

cloudinary.config({
  cloud_name: cloud_name,
  api_key: api_key,
  api_secret: api_secret,
});

module.exports.get_all_adverts = async (req, res) => {
  try {
    const pictureAdverts = await PictureAdvert.findAll();
    const videoAdverts = await VideoAdvert.findAll();

    return res.send({
      success: true,
      data: { pictureAdverts, videoAdverts },
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_all_picture_adverts = async (req, res) => {
  try {
    const pictureAdverts = await PictureAdvert.findAll();

    return res.send({
      success: true,
      data: pictureAdverts,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_all_video_adverts = async (req, res) => {
  try {
    const videoAdverts = await VideoAdvert.findAll();

    return res.send({
      success: true,
      data: videoAdverts,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_a_picture_advert = async (req, res) => {
  const { pictureAdvertId } = req.params;
  try {
    const pictureAdvert = await PictureAdvert.findOne({
      where: { pictureAdvertId },
    });

    if (!pictureAdvert) {
      return res.status(404).json({
        success: false,
        data: "picture advert not found",
      });
    }

    return res.send({
      success: true,
      data: pictureAdvert,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.get_a_video_advert = async (req, res) => {
  const { videoAdvertId } = req.params;
  try {
    const videoAdvert = await VideoAdvert.findOne({
      where: { videoAdvertId },
    });

    if (!videoAdvert) {
      return res.status(404).json({
        success: false,
        data: "video advert not found",
      });
    }

    return res.send({
      success: true,
      data: videoAdvert,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.create_a_video_advert = async (req, res) => {
  const schema = Joi.object({
    video: Joi.any().required(),
  });

  const { error, value } = schema.validate(req.files, { abortEarly: false });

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

  const driveService = google.drive({ version: "v3", auth });

  let fileMetaData = {
    name: req.files.video.name,
    parents: ["10e9nWdQ-sEXbiqhQ_H-NN5IRPMiJW0V-"],
  };

  let media = {
    mimeType: req.files.video.type,
    body: fs.createReadStream(req.files.video.path),
  };

  const fileSize = fs.statSync(req.files.video.path).size;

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

    const videoAdvert = await VideoAdvert.create({
      link: `https://drive.google.com/file/d/${response.data.id}/preview`,
    });

    return res.send({
      success: true,
      data: videoAdvert,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.create_a_picture_advert = async (req, res) => {
  const { image } = req.files;

  const schema = Joi.object({
    image: Joi.any().required(),
  });

  const { error, value } = schema.validate(req.files, { abortEarly: false });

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
    let result = await cloudinary.uploader.upload(image.path, {
      folder: "caj37/advert",
    });

    let imgTag = cloudinary.image(result.public_id, {
      transformation: [
        { width: 500, crop: "scale", quality: "auto" },
        { fetch_format: "auto" },
      ],
    });

    var regex = /<img.*?src='(.*?)'/;
    var returnedImageUrl = regex.exec(imgTag)[1];
    let returnedImageUrlArr = returnedImageUrl.split("");
    returnedImageUrlArr.splice(4, 0, "s");
    returnedImageUrl = returnedImageUrlArr.join("");

    const pictureAdvert = await PictureAdvert.create({
      imageUrl: returnedImageUrl,
    });

    return res.send({
      success: true,
      data: pictureAdvert,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.update_a_picture_advert = async (req, res) => {
  const { image } = req.files;
  const { pictureAdvertId } = req.params;

  const schema = Joi.object({
    image: Joi.any().required(),
  });

  const { error, value } = schema.validate(req.files, { abortEarly: false });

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
    const pictureAdvert = await PictureAdvert.findOne({
      where: { pictureAdvertId },
    });

    if (!pictureAdvert) {
      return res.status(404).json({
        success: false,
        data: "picture advert not found",
      });
    }

    let result = await cloudinary.uploader.upload(image.path, {
      folder: "caj37/advert",
    });

    pictureAdvert.imageUrl = result.url;
    await pictureAdvert.save();

    return res.send({
      success: true,
      data: pictureAdvert,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.update_a_video_advert = async (req, res) => {
  const { videoAdvertId } = req.params;
  const schema = Joi.object({
    video: Joi.any().required(),
  });

  const { error, value } = schema.validate(req.files, { abortEarly: false });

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

  const driveService = google.drive({ version: "v3", auth });

  let fileMetaData = {
    name: req.files.video.name,
    parents: ["10e9nWdQ-sEXbiqhQ_H-NN5IRPMiJW0V-"],
  };

  let media = {
    mimeType: req.files.video.type,
    body: fs.createReadStream(req.files.video.path),
  };

  const fileSize = fs.statSync(req.files.video.path).size;

  try {
    const videoAdvert = await VideoAdvert.findOne({
      where: { videoAdvertId },
    });

    if (!videoAdvert) {
      return res.status(404).json({
        success: false,
        data: "video advert not found",
      });
    }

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

    videoAdvert.link = `https://drive.google.com/file/d/${response.data.id}/preview`;
    await videoAdvert.save();

    return res.send({
      success: true,
      data: videoAdvert,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: error.errors[0].message,
    });
  }
};

module.exports.delete_video_advert = async (req, res) => {
  const { videoAdvertId } = req.params;
  try {
    const videoAdvert = await VideoAdvert.findOne({
      where: { videoAdvertId },
    });

    if (!videoAdvert)
      return res.status(404).json({
        success: false,
        data: "video advert not found",
      });

    await videoAdvert.destroy();

    return res.json({
      success: true,
      data: "video advert deleted!",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ error: error.errors[0].message });
  }
};

module.exports.delete_picture_advert = async (req, res) => {
  const { pictureAdvertId } = req.params;
  try {
    const pictureAdvert = await PictureAdvert.findOne({
      where: { pictureAdvertId },
    });

    if (!pictureAdvert)
      return res.status(404).json({
        success: false,
        data: "picture advert not found",
      });

    await pictureAdvert.destroy();

    return res.json({
      success: true,
      data: "picture advert deleted!",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ error: error.errors[0].message });
  }
};
