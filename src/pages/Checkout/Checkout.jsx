import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import styles from "./Checkout.module.css";
import toast from "react-hot-toast";
function Checkout() {
  const { cart, clearCart } = useContext(CartContext);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    payment: "Cash on Delivery",
  });

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  // Empty Cart Protection
  if (cart.length === 0) {
    return (
      <main className={styles.emptyCheckout}>
        <h1>Your Cart is Empty 🛒</h1>

        <p>Please add some products before checkout.</p>

        <Link to="/products" className={styles.shopBtn}>
          Continue Shopping
        </Link>
      </main>
    );
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    clearCart();
    toast.success("Order placed successfully");

    navigate("/order-success");
  }

  return (
    <main className={styles.checkout}>
      <div className={styles.container}>
        {/* Billing Form */}
        <form className={styles.form} onSubmit={handleSubmit}>
          <h2>Billing Details</h2>

          <input
            type="text"
            placeholder="First Name"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            placeholder="Last Name"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            placeholder="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            placeholder="Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            placeholder="City"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            placeholder="State"
            name="state"
            value={formData.state}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            placeholder="ZIP Code"
            name="zip"
            value={formData.zip}
            onChange={handleChange}
            required
          />

          <h3>Payment Method</h3>

          <label>
            <input
              type="radio"
              name="payment"
              value="Cash on Delivery"
              checked={formData.payment === "Cash on Delivery"}
              onChange={handleChange}
            />
            Cash on Delivery
          </label>

          <label>
            <input
              type="radio"
              name="payment"
              value="UPI"
              checked={formData.payment === "UPI"}
              onChange={handleChange}
            />
            UPI
          </label>

          <label>
            <input
              type="radio"
              name="payment"
              value="Credit Card"
              checked={formData.payment === "Credit Card"}
              onChange={handleChange}
            />
            Credit / Debit Card
          </label>

          <button type="submit" className={styles.placeOrderBtn}>
            Place Order
          </button>
        </form>

        {/* Order Summary */}
        <div className={styles.summary}>
          <h2>Order Summary</h2>

          <p>
            <strong>Total Items:</strong> {totalItems}
          </p>

          <p>
            <strong>Total Price:</strong> ₹ {totalPrice.toFixed(2)}
          </p>

          <hr />

          {cart.map((item) => (
            <div key={item.id} className={styles.item}>
              <div>
                <h4>{item.title}</h4>

                <p>Qty: {item.quantity}</p>
              </div>

              <strong>₹ {(item.price * item.quantity).toFixed(2)}</strong>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Checkout;
