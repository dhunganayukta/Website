import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import logo from '../Assets/logo.png';
import cart_icon from '../Assets/cart_icon.png';
import { ShopContext } from '../../Context/ShopContext';


const Navbar = () => {
  const [menu, setMenu] = useState("Shop");
  const { getTotalCartItems } = useContext(ShopContext);
  

 

  return (
    <header className="section-navbar">
      <section className="top_txt">
        <div className="head container">
          <div className="head_txt">
            <p>Free shipping, 30-day return or refund guarantee</p>
          </div>
          <div className="sign_in_up">
            <Link to="/login">Log In</Link>
            <span>|</span>
            <Link to="/signup">Sign Up</Link>
          </div>
        </div>
      </section>

      <div className="navbar">
        <div className="nav-logo">
          <img src={logo} alt="Website Logo" />
        </div>

        

        <ul  className="  nav-link">
          <li onClick={() => setMenu("Shop")}>
            <Link style={{ textDecoration: 'none' }} to="/">Shop</Link>
            {menu === "Shop" && <hr />}
          </li>
          <li onClick={() => setMenu("Mens")}>
            <Link style={{ textDecoration: 'none' }} to="/men">Men</Link>
            {menu === "Mens" && <hr />}
          </li>
          <li onClick={() => setMenu("Womens")}>
            <Link style={{ textDecoration: 'none' }} to="/women">Women</Link>
            {menu === "Womens" && <hr />}
          </li>
          <li onClick={() => setMenu("Kids")}>
            <Link style={{ textDecoration: 'none' }} to="/kids">Kids</Link>
            {menu === "Kids" && <hr />}
          </li>
        </ul>

        <div className="nav-extras">
          <div className="nav-search">
            <input type="text" placeholder="Search..." />
            <button>🔍</button>
          </div>

          <div className="nav-lang">
            <select>
              <option value="en">ENGLISH</option>
              <option value="np">NEPALI</option>
              <option value="germ">GERMAN</option>
              <option value="ind">HINDI</option>
            </select>
          </div>
        </div>

        <div className="nav-cart">
          <Link to="/cart">
            <img src={cart_icon} alt="Cart Icon" />
          </Link>
          <div className="nav-cart-count">{getTotalCartItems()}</div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
