import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Company */}
        <div className={styles.section}>
          <h2 className={styles.logo}>NovaCart</h2>

          <p>
            Your trusted destination for quality products at affordable prices.
          </p>
        </div>

        {/* Quick Links */}
        <div className={styles.section}>
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Categories */}
        <div className={styles.section}>
          <h3>Categories</h3>

          <p>Beauty</p>
          <p>Furniture</p>
          <p>Groceries</p>
          <p>Smartphones</p>
        </div>

        {/* Contact */}
        <div className={styles.section}>
          <h3>Contact</h3>

          <p>📍 Ahmedabad, Gujarat</p>
          <p>📧 support@novacart.com</p>
          <p>📞 +91 98765 43210</p>

          <div className={styles.social}>
            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaLinkedinIn />
            </a>

            <a href="#">
              <FaGithub />
            </a>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        © {new Date().getFullYear()} NovaCart. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;