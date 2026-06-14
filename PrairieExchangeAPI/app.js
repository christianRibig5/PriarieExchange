const apiRoutes = require("./routes/routes");
const cors = require("cors");
const express = require("express");
const formData = require("express-form-data");
const os = require("os");
const { sequelize } = require("./models");
const { config } = require("dotenv");
const cron = require("node-cron");
const { Subscription, Product } = require("./models");

const PORT = process.env.PORT || 3000;

const app = express();
config();

const options = {
  uploadDir: os.tmpdir(),
  autoClean: true,
};

app.use(cors());
app.use(express.json());
app.use(formData.parse(options));
app.use(express.static(__dirname + "/public"));

// all routes
app.use("/v1", apiRoutes.appRoutes);
app.use("/v1", apiRoutes.authRoutes);
app.use("/v1", apiRoutes.userRoutes);
app.use("/v1", apiRoutes.productCategoryRoutes);
app.use("/v1", apiRoutes.productRoutes);
app.use("/v1", apiRoutes.advertRoutes);
app.use("/v1", apiRoutes.favouriteRoutes);
app.use("/v1", apiRoutes.adminRoutes);
app.use("/v1", apiRoutes.chatRoutes);
app.use("/v1", apiRoutes.bidRoutes);
app.use("/v1", apiRoutes.notificationRoutes);
app.use("/v1", apiRoutes.countryRoutes);
app.use("/v1", apiRoutes.callRoutes);
app.use("/v1", apiRoutes.subscriptionRoutes);
app.use("/v1", apiRoutes.boostRoutes);
app.use("/v1", apiRoutes.swapProductRoutes);
app.use("/v1", apiRoutes.loanRoutes);

module.exports = app.listen(PORT, async () => {
  console.log("App current environment state :", process.env.NODE_ENV);
  console.log(`VGC247 API started at http://localhost:${PORT}`);
  // create database tables and sync
  await sequelize.authenticate();
  console.log("Database connected!");

  cron.schedule("59 23 * * *", async function () {
    // cron.schedule("30 * * * * *", async function () {
    // console.log("Updating product VIP Status");
  });
});
