const { category } = require("../modal/category.model.js");

exports.addCategory = async (req, res) => {
  try {
    const { name, nameHindi, slug, icon } = req.body;

    if (!name || !nameHindi || !slug || !icon) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    const existingCategory = await category.findOne({ name });

    if (existingCategory) {
      return res.status(409).json({
        success: false,
        message: "Category already exists",
      });
    }

    const newCategory = await category.create({
      name,
      nameHindi,
      slug,
      icon,
    });

    return res.status(201).json({
      success: true,
      message: "New category created successfully",
      data: newCategory,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


exports.getCategory = async (req, res) => {
  try {
    const categories = await category.find();

    return res.status(200).json({
      success: true,
      count: categories.length, // This will result in number of total JSON's in the DB
      data: categories, // This will show us all the bodies of JSON format
    });
  } catch (error) {
    console.log("Get Category Error:", error);

    return res.status(500).json({
      error: "Internal Server Error",
    });
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, nameHindi, slug, icon } = req.body;

    // check category exists
    const existingCategory = await category.findById(id);

    if (!existingCategory) {
      return res.status(404).json({
        error: "Category not found",
      });
    }

    // prevent duplicate name (optional but recommended)
    if (name) {
      const duplicate = await category.findOne({
        name,
        _id: { $ne: id },
      });

      if (duplicate) {
        return res.status(409).json({
          error: "Category name already exists",
        });
      }
    }

    // update
    const updatedCategory = await category.findByIdAndUpdate(
      id,
      { name, nameHindi, slug, icon },
      { new: true, runValidators: true },
    );

    return res.status(200).json({
      message: "Category updated successfully",
      data: updatedCategory,
    });
  } catch (error) {
    console.error("Update Category Error:", error);

    return res.status(500).json({
      error: "Internal Server Error",
    });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const deleteCategory = await category.findByIdAndDelete(id);

    if (!deleteCategory) {
      return res.status(404).json({
        error: "Category not found",
      });
    }

    return res.status(200).json({
      message: "Category dleted successfully",
    });
  } catch (error) {
    console.log("Noe deleted: ", error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
};
