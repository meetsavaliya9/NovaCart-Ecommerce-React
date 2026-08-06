import { Link } from "react-router-dom";
import { useContext } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import toast from "react-hot-toast";
import { WishlistContext } from "../../context/WishlistContext";
import styles from "./ProductCard.module.css";

function ProductCard({ id, image, title, price, rating, product }) {
  const { wishlist, addToWishlist, removeFromWishlist } =
    useContext(WishlistContext);

  const isWishlisted = wishlist.some((item) => item.id === id);

  function handleWishlist(e) {
    e.preventDefault();

    if (isWishlisted) {
      removeFromWishlist(id);

      toast("Removed from wishlist");
    } else {
      addToWishlist(product);

      toast.success("Added to wishlist");
    }
  }

  return (
    <Link to={`/products/${id}`} className={styles.link}>
      <article className={styles.card}>
        {/* Wishlist */}

        <button className={styles.wishlistBtn} onClick={handleWishlist}>
          {isWishlisted ? <FaHeart /> : <FaRegHeart />}
        </button>

        {/* Product Image */}

        <div className={styles.imageContainer}>
          <img src={image} alt={title} className={styles.image} />
        </div>

        {/* Product Info */}

        <div className={styles.content}>
          <h3 className={styles.title}>{title}</h3>

          <p className={styles.price}>₹ {price.toFixed(2)}</p>

          <p className={styles.rating}>⭐ {rating}</p>

          <button className={styles.cartBtn}>View Details</button>
        </div>
      </article>
    </Link>
  );
}

export default ProductCard;
