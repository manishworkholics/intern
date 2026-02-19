import React, { useState, useEffect } from "react";
import { useAddCategory } from "../../hooks/categoryHooks/useAddCategory";
import { useNavigate } from "react-router-dom";

export default function AddCategory() {
  const [name, setName] = useState("");
  const [nameHindi, setNameHindi] = useState("");
  const [slug, setSlug] = useState("");
  const [icon, setIcon] = useState("");

  const { addCategoryHandler, loading } = useAddCategory();
  const navigate = useNavigate();

  // Auto generate slug
  useEffect(() => {
    const generatedSlug = name
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "");
    setSlug(generatedSlug);
  }, [name]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: name.trim(),
      nameHindi: nameHindi.trim(),
      slug: slug.trim(),
      icon: icon.trim(),
    };

    const response = await addCategoryHandler(payload);

    if (response.success) {
      alert("Category added successfully ✅");

      // Reset form
      setName("");
      setNameHindi("");
      setSlug("");
      setIcon("");

      navigate("/admin/manage-category");
    } else {
      alert("Failed to add category ❌");
    }
  };

  return (
    <div className="container-fluid">
      <div className="row justify-content-center">
        <div className="col-lg-6">

          <div className="card shadow-sm border-0">
            <div className="card-header bg-white border-0">
              <h4 className="mb-0 fw-bold">Add New Category</h4>
              <small className="text-muted">
                Create a category to organize news articles
              </small>
            </div>

            <div className="card-body">
              <form onSubmit={handleSubmit}>

                {/* Name */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Category Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter category title"
                    required
                  />
                </div>

                {/* Hindi Name */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Name (Hindi)
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    value={nameHindi}
                    onChange={(e) => setNameHindi(e.target.value)}
                    placeholder="Enter Hindi name"
                    required
                  />
                </div>

                {/* Slug */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Slug
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    value={slug}
                    readOnly
                  />
                  <div className="form-text">
                    Slug is auto-generated from category name.
                  </div>
                </div>

                {/* Icon */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Icon (Bootstrap Icon class)
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    value={icon}
                    onChange={(e) => setIcon(e.target.value)}
                    placeholder="e.g. bi bi-newspaper"
                  />
                </div>

                {/* Submit */}
                <div className="d-flex justify-content-end">
                  <button
                    type="submit"
                    className="btn btn-success px-4"
                    disabled={loading}
                  >
                    {loading ? "Adding..." : "+ Add Category"}
                  </button>
                </div>

              </form>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
