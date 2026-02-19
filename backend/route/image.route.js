const express = require("express");
const { addImage, getImages } = require("../controller/images.controller");

const imageRoutes = express.Router();

imageRoutes.route("/add-image").post(addImage);
imageRoutes.route("/get-image").get(getImages);

module.exports = imageRoutes;
