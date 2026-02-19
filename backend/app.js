const express = require("express");
const router = express.Router();
const cors = require("cors");

const { news } = require("./modal/news.model.js");
const { category } = require("./modal/category.model.js");
const { images } = require("./modal/images.model.js");

require("./config/connection.js");

const app = express();
app.use(cors());
const bodyParser = require("body-parser");
app.use(express.json());

app.use(bodyParser.urlencoded({ extended: true }));

const categoryRoutes = require("./route/category.route.js");
const Newsroutes = require("./route/news.route.js");
const imageRoutes = require("./route/image.route.js");

app.use("/api/v1", categoryRoutes);
app.use("/api/v1/news", Newsroutes);
app.use("/images", express.static("uploads/images"));
app.use("/api/v1/images", imageRoutes);

// app.use("/api/v1", newsRoutes);

app.listen(3000, () => {
  console.log("This statement confirms that server is running successfully");
});
