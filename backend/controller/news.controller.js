const { news } = require("../modal/news.model.js");

exports.addNews = async (req, res) => {
  try {
    const { title, content, category, image, sequenceNumber } = req.body;

    if (!title || !content || !category || !image || !sequenceNumber) {
      return res.status(422).json({
        error: "Fill all fields",
      });
    }

    await news.create({ title, content, category, image, sequenceNumber });

    return res.status(201).json({
      message: "News added successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "No news added",
    });
  }
};

exports.updateNews = async (req, res) => {
  try {
    const { id } = req.params;

    const { title, content, category, isActive } = req.body;

    const updateNews = await news
      .findByIdAndUpdate(
        id,
        {
          title,
          content,
          category,
          isActive,
          updatedAt: Date.now(),
        },
        {
          new: true,
          runValidators: true,
        },
      )
      .populate("category");

    if (!updateNews) {
      return res.status(404).json({
        error: "News not found",
      });
    }

    return res.status(200).json({
      message: "News updated successfully",
      data: updateNews,
    });
  } catch (error) {
    console.error("News not updated", error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
};

exports.getNewsByID = async (req, res) => {
  try {
    const { id } = req.params;

    const singleNews = await news
      .findById(id)
      .populate("category", "name slug")
      .lean();

    if (!singleNews) {
      return res.status(404).json({
        error: "news not found",
      });
    }

    return res.status(200).json(singleNews);
  } catch (error) {
    console.error("news not available");
    return res.status(500);
  }
};

exports.deleteNews = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await news.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true },
    );

    if (!deleted) {
      return res.status(404);
    }

    return res.status(200).json({
      message: "Deleted Successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(500);
  }
};

exports.getAllNews = async (req, res) => {
  try {
    const newsList = await news
      .find({ isActive: true })
      .populate("category", "name slug nameHindi icon")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      count: newsList.length,
      data: newsList,
    });
  } catch (error) {
    console.log("Get all news error", error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
};
