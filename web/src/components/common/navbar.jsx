import React from "react";

const Navbar = ({ categories }) => {
  return (
    <>
      <nav className="navbar navbar-expand-sm bg-light shadow-sm py-2">
        <div className="container-fluid">
          <div className="collapse navbar-collapse justify-content-center">
            <ul className="navbar-nav d-flex flex-row gap-4">
              {categories?.map((cat) => (
                <li key={cat._id} className="nav-item">
                  <a
                    href={`/category/${cat._id}`}
                    className="nav-link fw-semibold text-dark"
                  >
                    {cat.nameHindi}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
