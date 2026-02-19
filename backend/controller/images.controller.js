const Image = require("../modal/images.model");

exports.addImage = async (req, res) => {
  try {
    const { image, category } = req.body;

    if (!image || !category) {
      return res.status(422).json({
        error: "Missing image or category",
      });
    }

    await Image.create({ image, category });

    return res.status(200).json({
      message: "Image added Successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "No image added",
    });
  }
};

exports.getImages = async (req, res) => {
  try {
    const imageList = await Image.find().populate("category", "name");

    return res.status(200).json({
      count: imageList,
      data: imageList,
    });
  } catch (error) {
    console.log("Get all image error", error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
};
