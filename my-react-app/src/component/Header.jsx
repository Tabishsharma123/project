// src/components/Navbar/Navbar.jsx
import { Link } from "react-router-dom";
import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center p-4 shadow-md bg-white sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <img
          src="https://logotaglines.com/wp-content/uploads/2021/01/Swiggy-Logo-Tagline-Slogan-640x480.jpg"
          alt="logo"
          className="w-10"
        />
        <span className="font-bold text-xl text-orange-500">Swiggy Clone</span>
      </div>
      <ul className="flex gap-6 text-gray-700">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/offers">Offers</Link>
        </li>
        <li>
          <Link to="/cart">Cart</Link>
        </li>
        <li>
          <Link to="/login">Login</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
