import { NavLink, Link } from "react-router-dom";
import { useContext, useState, useEffect } from "react";

import styles from "./Navbar.module.css";

import { CartContext } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";

import { FaShoppingCart, FaHeart, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);

  const [menuOpen, setMenuOpen] = useState(false);

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const totalWishlistItems = wishlist.length;

  const getNavLinkClass = ({ isActive }) => (isActive ? styles.active : "");

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  return (
    <>
      <nav className={styles.navbar}>
        {/* Logo */}
        <div className={styles.logo}>
          <Link to="/">NovaCart</Link>
        </div>

        {/* Desktop Navigation */}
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

        {/* Desktop Actions */}
        <ul className={styles.actions}>
          <li>
            <NavLink to="/wishlist" className={getNavLinkClass}>
              <FaHeart />

              <span>Wishlist</span>

              {totalWishlistItems > 0 && (
                <span className={styles.cartBadge}>{totalWishlistItems}</span>
              )}
            </NavLink>
          </li>

          <li>
            <NavLink to="/cart" className={getNavLinkClass}>
              <FaShoppingCart />

              <span>Cart</span>

              {totalItems > 0 && (
                <span className={styles.cartBadge}>{totalItems}</span>
              )}
            </NavLink>
          </li>

          <li>
            <NavLink to="/login" className={getNavLinkClass}>
              Login
            </NavLink>
          </li>
        </ul>

        {/* Mobile Menu Icon */}
        <button
          className={styles.menuIcon}
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close Menu" : "Open Menu"}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Mobile Drawer */}
        <div
          className={`${styles.mobileMenu} ${menuOpen ? styles.showMenu : ""}`}
        >
          <button
            className={styles.closeBtn}
            onClick={closeMenu}
            aria-label="Close Menu"
          >
            <FaTimes />
          </button>

          <h2 className={styles.mobileLogo}>NovaCart</h2>

          <ul className={styles.mobileLinks}>
            <li>
              <NavLink to="/" className={getNavLinkClass} onClick={closeMenu}>
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/products"
                className={getNavLinkClass}
                onClick={closeMenu}
              >
                Products
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/about"
                className={getNavLinkClass}
                onClick={closeMenu}
              >
                About
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/contact"
                className={getNavLinkClass}
                onClick={closeMenu}
              >
                Contact
              </NavLink>
            </li>

            <hr />

            <li>
              <NavLink
                to="/wishlist"
                className={getNavLinkClass}
                onClick={closeMenu}
              >
                <FaHeart />

                <span>Wishlist</span>

                {totalWishlistItems > 0 && (
                  <span className={styles.cartBadge}>{totalWishlistItems}</span>
                )}
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/cart"
                className={getNavLinkClass}
                onClick={closeMenu}
              >
                <FaShoppingCart />

                <span>Cart</span>

                {totalItems > 0 && (
                  <span className={styles.cartBadge}>{totalItems}</span>
                )}
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/login"
                className={getNavLinkClass}
                onClick={closeMenu}
              >
                Login
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>

      {menuOpen && <div className={styles.overlay} onClick={closeMenu}></div>}
    </>
  );
}

export default Navbar;
