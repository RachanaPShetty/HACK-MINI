import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{
        backgroundColor: "#6f42c1", // Purple navbar
      }}
    >
      <div className="container-fluid">
        <Link className="navbar-brand text-white fw-bold" to="/">
          Skill Mapper
        </Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link text-white" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/dashboard">Dashboard</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/profile">Profile</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/search">Search</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/admin">Admin</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/login">Login</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
