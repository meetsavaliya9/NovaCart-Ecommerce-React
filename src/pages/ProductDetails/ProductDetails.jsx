import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import styles from "./ProductDetails.module.css";
import { WishlistContext } from "../../context/WishlistContext";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import ProductCard from "../../Components/ProductCard/ProductCard";
import toast from "react-hot-toast";
import ProductDetailsSkeleton from "../../Components/Skeleton/ProductDetailsSkeleton";
function ProductDetails() {
  const { id } = useParams();

  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState([]);

  const { wishlist, addToWishlist, removeFromWishlist } =
    useContext(WishlistContext);

  const isWishlisted = wishlist.some((item) => item.id === product?.id);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);

        const response = await fetch(`https://dummyjson.com/products/${id}`);

        if (!response.ok) {
          throw new Error("Failed to fetch product");
        }

        const data = await response.json();

        setProduct(data);

        // Related Products Fetch
        const relatedResponse = await fetch(
          `https://dummyjson.com/products/category/${data.category}`,
        );

        if (!relatedResponse.ok) {
          throw new Error("Failed to fetch related products");
        }

        const relatedData = await relatedResponse.json();

        setRelatedProducts(
          relatedData.products.filter((item) => item.id !== data.id),
        );

        setSelectedImageIndex(0);
        setQuantity(1);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);
  if (loading) {
    return <ProductDetailsSkeleton />;
  }

  if (error) {
    return (
      <main className={styles.error}>
        <h2>{error}</h2>
      </main>
    );
  }
  function increaseQuantity() {
    setQuantity((prev) => prev + 1);
  }

  function decreaseQuantity() {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  }
  function handleAddToCart() {
    addToCart(product, quantity);

    toast.success("Product added to cart");

    setQuantity(1);
  }
  function handleBuyNow() {
    addToCart(product, quantity);

    toast.success("Proceeding to checkout");

    setQuantity(1);

    navigate("/checkout");
  }
  function handleWishlist() {
    if (isWishlisted) {
      removeFromWishlist(product.id);

      toast("Removed from wishlist");
    } else {
      addToWishlist(product);

      toast.success("Added to wishlist");
    }
  }
  return (
    <main className={styles.productDetails}>
      <div className={styles.container}>
        {/* Image */}
        <div className={styles.imageSection}>
          <img
            src={product.images[selectedImageIndex]}
            alt={product.title}
            className={styles.image}
          />

          <div className={styles.thumbnailContainer}>
            {product.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${product.title} ${index + 1}`}
                className={
                  selectedImageIndex === index
                    ? styles.activeThumbnail
                    : styles.thumbnail
                }
                onClick={() => setSelectedImageIndex(index)}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className={styles.content}>
          <h1 className={styles.title}>{product.title}</h1>

          <div className={styles.priceSection}>
            <h2 className={styles.price}>₹ {product.price}</h2>

            <span className={styles.discount}>
              {product.discountPercentage.toFixed(0)}% OFF
            </span>
          </div>

          <p className={styles.rating}>⭐ {product.rating}</p>

          <p className={styles.brand}>
            <strong>Brand:</strong> {product.brand}
          </p>

          <p className={styles.category}>
            <strong>Category:</strong> {product.category}
          </p>

          <p className={styles.stock}>
            <strong>Status:</strong>{" "}
            {product.stock > 0 ? (
              <span className={styles.inStock}>
                ✅ In Stock ({product.stock})
              </span>
            ) : (
              <span className={styles.outStock}>❌ Out of Stock</span>
            )}
          </p>

          <p className={styles.description}>{product.description}</p>

          {/* Quantity */}
          <div className={styles.quantityContainer}>
            <button onClick={decreaseQuantity} className={styles.quantityBtn}>
              -
            </button>

            <span className={styles.quantity}>{quantity}</span>

            <button onClick={increaseQuantity} className={styles.quantityBtn}>
              +
            </button>
          </div>

          {/* Buttons */}
          <div className={styles.buttonGroup}>
            <button onClick={handleWishlist} className={styles.wishlistBtn}>
              {isWishlisted ? (
                <>
                  <FaHeart /> Remove Wishlist
                </>
              ) : (
                <>
                  <FaRegHeart /> Add Wishlist
                </>
              )}
            </button>

            <button
              onClick={handleAddToCart}
              className={styles.cartBtn}
              disabled={product.stock === 0}
            >
              {product.stock === 0 ? "Out of Stock" : "Add To Cart"}
            </button>

            <button
              className={styles.buyBtn}
              disabled={product.stock === 0}
              onClick={handleBuyNow}
            >
              Buy Now
            </button>
          </div>

          {/* Shipping Info */}
          <div className={styles.shipping}>
            <p>🚚 Free Delivery Available</p>
            <p>🔄 7 Days Easy Return</p>
            <p>🔒 Secure Payment</p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className={styles.relatedSection}>
        <h2 className={styles.relatedTitle}>Related Products</h2>

        <div className={styles.relatedGrid}>
          {relatedProducts.slice(0, 4).map((item) => (
            <ProductCard
              key={item.id}
              id={item.id}
              product={item}
              image={item.thumbnail}
              title={item.title}
              price={item.price}
              rating={item.rating}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;
