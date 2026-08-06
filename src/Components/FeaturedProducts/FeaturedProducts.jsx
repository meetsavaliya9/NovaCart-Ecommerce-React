import { useEffect, useState } from "react";
import ProductCard from "../ProductCard/ProductCard";
import SkeletonCard from "../Skeleton/SkeletonCard";
import styles from "./FeaturedProducts.module.css";

function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);

        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        // Home page par sirf 8 featured products
        setProducts(data.products.slice(0, 8));
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <section className={styles.products}>
        <h2>Featured Products</h2>

        <div className={styles.grid}>
          {Array.from({ length: 8 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className={styles.products}>
      <h2>Featured Products</h2>

      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            product={product}
            image={product.thumbnail}
            title={product.title}
            price={product.price}
            rating={product.rating}
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;
