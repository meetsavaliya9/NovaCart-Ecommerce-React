import { NavLink, Link } from "react-router-dom";
import { useContext } from "react";

import styles from "./Navbar.module.css";

import { CartContext } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";

import { FaShoppingCart, FaHeart } from "react-icons/fa";

function Navbar() {
  const getNavLinkClass = ({ isActive }) => (isActive ? styles.active : "");

  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const totalWishlistItems = wishlist.length;

  return (
    <nav className={styles.navbar}>
      <h1 className={styles.logo}>
        <Link to="/">NovaCart</Link>
      </h1>

      <ul className={styles.navLinks}>
        <li>
          <NavLink to="/" className={getNavLinkClass}>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/products" className={getNavLinkClass}>
            Products
          </NavLink>
        </li>

        <li>
          <NavLink to="/about" className={getNavLinkClass}>
            About
          </NavLink>
        </li>

        <li>
          <NavLink to="/contact" className={getNavLinkClass}>
            Contact
          </NavLink>
        </li>
      </ul>

      <ul className={styles.actions}>
        {/* Wishlist */}

        <li>
          <NavLink to="/wishlist" className={getNavLinkClass}>
            <FaHeart />

            <span>Wishlist</span>

            {totalWishlistItems > 0 && (
              <span className={styles.cartBadge}>{totalWishlistItems}</span>
            )}
          </NavLink>
        </li>

        {/* Cart */}

        <li>
          <NavLink to="/cart" className={getNavLinkClass}>
            <FaShoppingCart />

            <span>Cart</span>

            {totalItems > 0 && (
              <span className={styles.cartBadge}>{totalItems}</span>
            )}
          </NavLink>
        </li>

        {/* Login */}

        <li>
          <NavLink to="/login" className={getNavLinkClass}>
            Login
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
