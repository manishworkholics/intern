import React from "react";
import { useCategory } from "../../hooks/categoryHooks/useCategory";
import { useDeleteCategory } from "../../hooks/categoryHooks/useDeleteCategory";
import { Link } from "react-router-dom";

export const ManageCategory = () => {
    const { categories } = useCategory();
    const { removeCategory } = useDeleteCategory();

    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this category?"
        );

        if (confirmDelete) {
            removeCategory(id);
        }
    };

    return (
        <div className="container-fluid">
            <div className="card shadow-sm border-0">

                {/* Header */}
                <div className="card-header bg-white border-0 d-flex justify-content-between align-items-center">
                    <div>
                        <h4 className="fw-bold mb-0">Manage Categories</h4>
                        <small className="text-muted">
                            Update or delete existing categories
                        </small>
                    </div>

                    <Link
                        to="/admin/add-category"
                        className="btn btn-primary"
                    >
                        + Add Category
                    </Link>
                </div>

                {/* Body */}
                <div className="card-body">

                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th>#</th>
                                    <th>Name</th>
                                    <th>Slug</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {categories && categories.length > 0 ? (
                                    categories.map((item, index) => (
                                        <tr key={item._id}>
                                            <td>{index + 1}</td>

                                            <td className="fw-semibold">
                                                {item.name}
                                            </td>

                                            <td>
                                                <span className="badge bg-secondary">
                                                    {item.slug}
                                                </span>
                                            </td>

                                            <td>
                                                <button className="btn btn-sm btn-warning me-2">
                                                    Edit
                                                </button>

                                                <button
                                                    className="btn btn-sm btn-danger"
                                                    onClick={() => handleDelete(item._id)}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="text-center text-muted py-4">
                                            No categories found
                                        </td>
                                    </tr>
                                )}
                            </tbody>

                        </table>
                    </div>

                </div>
            </div>
        </div>
    );
};
