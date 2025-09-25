import React from "react";
import Cart from "./Cart.Jsx";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <>
      <nav className="navbar">
        {/* Left: Logo */}
        <div className="logo">MyLogo</div>

        {/* Center: Menu */}
        <ul className="menu">
          <li>
            <Link to={"/"}>Products</Link>
          </li>
          <li>
            <a href="#">About</a>
          </li>
          <li>
            <a href="#">Contact</a>
          </li>
        </ul>

        {/* Right: Cart with counter */}
        <Cart />
      </nav>
    </>
  );
};

export default Header;
