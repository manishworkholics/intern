const express = require("express");
const {
  addNews,
  getNewsByID,
  deleteNews,
  updateNews,
  getAllNews,
} = require("../controller/news.controller");

const { news } = require("../modal/news.model");
const { category } = require("../modal/category.model");

const Newsroutes = express.Router();

Newsroutes.get("category/:slug", async (req, res) => {
  try {
    const cat = await category.findOne({
      slug: req.params.slug,
      isActive: true,
    });

    if (!cat) {
      return res.status(404).json({ message: "Category not found" });
    }

    const newsList = await news
      .find({
        category: cat._id,
        isActive: true,
      })
      .populate("category");

    res.status(200).json(newsList);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

Newsroutes.route("/add-news").post(addNews);
Newsroutes.route("/get-single-news/:id").get(getNewsByID);
Newsroutes.route("/delete-news/:id").delete(deleteNews);
Newsroutes.route("/update-news/:id").put(updateNews);
Newsroutes.route("/get-all-news/").get(getAllNews);

module.exports = Newsroutes;
