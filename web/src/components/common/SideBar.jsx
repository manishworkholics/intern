import { Link } from "react-router-dom";
import { FaHome, FaCity, FaNewspaper } from "react-icons/fa";

const SideBar = ({ categories }) => {
  return (
    <div>
      <ul className="list-group">
        {categories?.map((val, key) => {
          return (
            <>
              <li key={key} className="list-group-item ">
                <a
                  href="#"
                  className="d-flex justify-content-left align-items-center my-1 text-decoration-none"
                >
                  <span className="fw-medium text-dark small">
                    {" "}
                    <FaHome className="text-danger mx-2" /> {val?.nameHindi}
                  </span>
                </a>
              </li>
            </>
          );
        })}
      </ul>
    </div>
  );
};

export default SideBar;
