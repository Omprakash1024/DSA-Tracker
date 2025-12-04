import React from "react";
import SearchIcon from "@mui/icons-material/Search";

import "./Navbar.css";

const Navbar = () => {
  return (
    <>
      <div className="navbar">
        <h1 className="main-header">DSA Tracker</h1>

        <ul className="">
          <li key="home">Home</li>
          <li key="products">Products</li>
          <li key="about">About</li>
          <li key="contact">Contact</li>
        </ul>

        <div className="search-box">
          <input type="text" placeholder="Search" />
          <SearchIcon className="search-icon" />
        </div>

        <div className="login">
          <button className="login-button">Login</button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
