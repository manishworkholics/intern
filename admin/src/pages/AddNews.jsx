import React, { useEffect, useState } from "react";

export default function AddNews() {
  const [newsList, setNewsList] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [title, setTitle] = useState("");
  const [sequenceNumber, setSequenceNumber] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Fetch news
  const fetchNews = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/v1/news");
      const data = await res.json();
      setNewsList(data.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  // Open Add Modal
  const openAddModal = () => {
    setEditingId(null);
    setTitle("");
    setSequenceNumber("");
    setContent("");
    setCategory("");
    setImage("");
    setShowModal(true);
  };

  // Submit (Add or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title,
      image,
      sequenceNumber: Number(sequenceNumber),
      content,
      category,
    };

    const url = editingId
      ? `http://localhost:3000/api/v1/news/update/${editingId}`
      : "http://localhost:3000/api/v1/news/add-news/";

    const method = editingId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setShowModal(false);
    fetchNews();
  };

  // Delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure to delete this news?")) {
      await fetch(`http://localhost:3000/api/v1/news/delete/${id}`, {
        method: "DELETE",
      });
      fetchNews();
    }
  };

  return (
    <div className="container-fluid">

      <div className="card shadow-sm border-0">
        <div className="card-header d-flex justify-content-between align-items-center bg-white">
          <h4 className="fw-bold mb-0">Manage News</h4>
          <button className="btn btn-primary" onClick={openAddModal}>
            + Add News
          </button>
        </div>

        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Title</th>
                  <th>Sequence</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {newsList.map((item, index) => (
                  <tr key={item._id}>
                    <td>{index + 1}</td>
                    <td>{item.title}</td>
                    <td>{item.sequenceNumber}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => {
                          setEditingId(item._id);
                          setTitle(item.title);
                          setSequenceNumber(item.sequenceNumber);
                          setContent(item.content);
                          setCategory(item.category);
                          setImage(item.image);
                          setShowModal(true);
                        }}
                      >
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
                ))}
              </tbody>

            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal d-block" tabIndex="-1">
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingId ? "Update News" : "Add News"}
                </h5>
                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />

                  <textarea
                    className="form-control mb-3"
                    rows="4"
                    placeholder="Content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required
                  />

                  <input
                    type="number"
                    className="form-control mb-3"
                    placeholder="Sequence"
                    value={sequenceNumber}
                    onChange={(e) => setSequenceNumber(e.target.value)}
                    required
                  />

                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Image URL"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    required
                  />

                  <button type="submit" className="btn btn-success">
                    {editingId ? "Update" : "Add"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
