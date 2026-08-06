import { useContext } from "react";
import { Link } from "react-router-dom";
import { WishlistContext } from "../../context/WishlistContext";
import { CartContext } from "../../context/CartContext";
import styles from "./Wishlist.module.css";
import toast from "react-hot-toast";

function Wishlist() {
  const { wishlist, removeFromWishlist, clearWishlist } =
    useContext(WishlistContext);

  const { addToCart } = useContext(CartContext);

  if (wishlist.length === 0) {
    return (
      <main className={styles.emptyWishlist}>
        <h1>❤️ Your Wishlist is Empty</h1>

        <p>Add your favorite products to the wishlist.</p>

        <Link to="/products" className={styles.shopBtn}>
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className={styles.wishlist}>
      <div className={styles.container}>
        <h1>My Wishlist</h1>

        <div className={styles.items}>
          {wishlist.map((item) => (
            <div key={item.id} className={styles.card}>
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

                <p className={styles.price}>₹ {item.price.toFixed(2)}</p>
              </div>

              <div className={styles.actions}>
                <button
                  className={styles.cartBtn}
                  onClick={() => {
                    addToCart(item, 1);
                    toast.success("Product added to cart");
                  }}
                >
                  Add To Cart
                </button>

                <button
                  className={styles.removeBtn}
                  onClick={() => {
                    removeFromWishlist(item.id);
                    toast("Removed from wishlist");
                  }}
                >
                  Remove
                </button>

                <Link to={`/products/${item.id}`} className={styles.viewBtn}>
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        <button
          className={styles.clearBtn}
          onClick={() => {
            clearWishlist();
            toast.success("Wishlist cleared");
          }}
        >
          Clear Wishlist
        </button>
      </div>
    </main>
  );
}

export default Wishlist;
