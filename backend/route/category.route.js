const express = require("express");
const {
  addCategory,
  getCategory,
  updateCategory,
  deleteCategory,
} = require("../controller/category.controller.js");

const categoryRoutes = express.Router();

categoryRoutes.route("/add-category").post(addCategory);
categoryRoutes.route("/get-category").get(getCategory);
categoryRoutes.route("/update-category/:id").put(updateCategory); // : here means it will take changeable entity
categoryRoutes.route("/delete-category/:id").delete(deleteCategory);

module.exports = categoryRoutes;
