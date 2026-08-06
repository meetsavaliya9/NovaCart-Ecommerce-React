import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import styles from "./Cart.module.css";
import toast from "react-hot-toast";
function Cart() {
  const navigate = useNavigate();
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  } = useContext(CartContext);
  if (cart.length === 0) {
    return (
      <main className={styles.emptyCart}>
        <h1>Your Cart is Empty 🛒</h1>

        <p>Looks like you haven't added any products yet.</p>

        <Link to="/products" className={styles.shopBtn}>
          Continue Shopping
        </Link>
      </main>
    );
  }

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <main className={styles.cart}>
      <div className={styles.container}>
        <h1>Shopping Cart</h1>

        <div className={styles.cartItems}>
          {cart.map((item) => (
            <div key={item.id} className={styles.cartItem}>
              <img
                src={item.thumbnail}
                alt={item.title}
                className={styles.image}
              />

              <div className={styles.details}>
                <h3>{item.title}</h3>

                <p>
                  <strong>Brand:</strong> {item.brand}
                </p>

                <p>
                  <strong>Category:</strong> {item.category}
                </p>

                <p>Price: ₹ {item.price.toFixed(2)}</p>

                {/* Quantity Buttons */}
                <div className={styles.quantityContainer}>
                  <button
                    className={styles.quantityBtn}
                    onClick={() => decreaseQuantity(item.id)}
                    disabled={item.quantity === 1}
                  >
                    -
                  </button>

                  <span className={styles.quantity}>{item.quantity}</span>

                  <button
                    className={styles.quantityBtn}
                    onClick={() => increaseQuantity(item.id)}
                  >
                    +
                  </button>
                </div>

                <p>
                  <strong>
                    Subtotal: ₹ {(item.price * item.quantity).toFixed(2)}
                  </strong>
                </p>
              </div>

              <button
                className={styles.removeBtn}
                onClick={() => {
                  removeFromCart(item.id);
                  toast("Product removed from cart");
                }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className={styles.summary}>
          <h2>Order Summary</h2>

          <p>Total Items : {totalItems}</p>

          <p>Total Price : ₹ {totalPrice.toFixed(2)}</p>

          <button
            className={styles.clearBtn}
            onClick={() => {
              clearCart();
              toast.success("Cart cleared");
            }}
          >
            Clear Cart
          </button>

          <button
            className={styles.checkoutBtn}
            onClick={() => navigate("/checkout")}
          >
            Proceed To Checkout
          </button>
        </div>
      </div>
    </main>
  );
}

export default Cart;
