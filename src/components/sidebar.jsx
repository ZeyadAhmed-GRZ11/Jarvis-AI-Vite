import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import { NavLink } from "react-router-dom";
import logoai from "../../public/logoai.jpg";
import "../assets/style.css";

function Sidebar() {
  return (
    <div>
      <nav className="navbar navbar-dark bg-black">
        <div className="container-fluid">
          <button
            className="btn btn-danger"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#sidebar"
            aria-controls="sidebar"
          >
            <i className="bi bi-list"></i> Menu
          </button>
        </div>
      </nav>

      <div
        className="offcanvas offcanvas-start text-white"
        style={{
          width: "200px", // Sidebar صغير
          backgroundColor: "#000", // أسود
        }}
        tabIndex="-1"
        id="sidebar"
        aria-labelledby="sidebarLabel"
        data-bs-backdrop="false" // مهم: يمنع الـ blur أو overlay على المحتوى
      >
        <div
          className="offcanvas-header"
          style={{ backgroundColor: "red" }} // هيدر أحمر
        >
          <h5 className="offcanvas-title" id="sidebarLabel">
            JARVIS
          </h5>

          <img src={logoai} alt="AI" id="logoai" width={40} />

          <button
            type="button"
            className="btn-close btn-close-white"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <ul className="nav flex-column">
            <li className="nav-item">
              <NavLink to="/" end className="nav-link text-white">
                <i className="bi bi-robot"></i> Jarvis
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/Settings" end className="nav-link text-white">
                <i className="bi bi-gear"></i> Settings
              </NavLink>
            </li>

            <li className="nav-item">
              <a href="#" className="nav-link text-white">
                <i className="bi bi-calculator-fill"></i> Calculator
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link text-white">
                <i className="bi bi-chat-dots"></i> Chat
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
