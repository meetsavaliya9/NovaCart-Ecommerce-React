import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./OrderSuccess.module.css";
import { FaCheckCircle } from "react-icons/fa";

function OrderSuccess() {
  const [orderId] = useState(() =>
    Math.floor(100000 + Math.random() * 900000)
  );

  return (
    <main className={styles.success}>
      <div className={styles.card}>
        <FaCheckCircle className={styles.icon} />

        <h1>Order Placed Successfully!</h1>

        <p>Thank you for shopping with NovaCart.</p>

        <h3>Order ID</h3>

        <p className={styles.orderId}>#NV{orderId}</p>

        <Link to="/products" className={styles.shopBtn}>
          Continue Shopping
        </Link>
      </div>
    </main>
  );
}

export default OrderSuccess;