const handlebars = require("handlebars");
const mailgun = require("mailgun-js");
const fs = require("fs");
const path = require("path");

// const user = process.env.EMAILUSER;
const apiKey = process.env.MAILGUNKEY;
const domain = process.env.MAILGUNDOMAIN;

const sendEmail = async (email, subject, payload, template) => {
  const mg = mailgun({
    apiKey: apiKey,
    domain: domain,
  });

  const source = fs.readFileSync(path.join(__dirname, template), "utf8");
  const compiledTemplate = handlebars.compile(source);

  const data = {
    from: "CAJ37 <admin@mail.algobuds.com>",
    to: email,
    subject: subject,
    html: compiledTemplate(payload),
  };
  mg.messages().send(data, function (error, body) {
    if (error) {
      console.log("error: ", error);
    } else {
      console.log("success: ", body);
    }
  });
};

module.exports = sendEmail;
