import { useNavigate, Outlet, useLocation } from "react-router-dom";

const AdminLayout = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <div className="container-fluid">
            <div className="row min-vh-100">

                {/* Sidebar */}
                <div className="col-md-3 col-lg-2 bg-dark text-white p-4">
                    <h4 className="mb-4">📰 News Admin</h4>

                    <ul className="nav flex-column">

                        <li className="nav-item mb-2">
                            <button
                                className={`btn w-100 text-start ${isActive("/admin") ? "btn-light text-dark" : "btn-outline-light"
                                    }`}
                                onClick={() => navigate("/admin")}
                            >
                                Dashboard
                            </button>
                        </li>

                        <li className="nav-item mb-2">
                            <button
                                className={`btn w-100 text-start ${isActive("/admin/add-news")
                                    ? "btn-light text-dark"
                                    : "btn-outline-light"
                                    }`}
                                onClick={() => navigate("/admin/add-news")}
                            >
                                Add News
                            </button>
                        </li>

                        <li className="nav-item mb-2">
                            <button
                                className={`btn w-100 text-start ${isActive("/admin/manage-category")
                                    ? "btn-light text-dark"
                                    : "btn-outline-light"
                                    }`}
                                onClick={() => navigate("/admin/manage-category")}
                            >
                                Manage category
                            </button>
                        </li>



                    </ul>
                </div>

                {/* Main Content */}
                <div className="col-md-9 col-lg-10 bg-light p-5">
                    <Outlet />
                </div>

            </div>
        </div>
    );
};

export default AdminLayout;
