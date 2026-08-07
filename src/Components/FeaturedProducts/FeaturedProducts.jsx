import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import ProductCard from "../ProductCard/ProductCard";
import SkeletonCard from "../Skeleton/SkeletonCard";

import styles from "./FeaturedProducts.module.css";

function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);

        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(data.products.slice(0, 8));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return (
    <section className={styles.products}>
      <div className={styles.heading}>
        <h2>Featured Products</h2>

        <p>
          Explore our hand-picked collection of trending products loved by
          thousands of customers.
        </p>
      </div>

      {loading ? (
        <div className={styles.grid}>
          {Array.from({ length: 8 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      ) : (
        <>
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

          <div className={styles.buttonWrapper}>
            <button
              className={styles.viewAllBtn}
              onClick={() => navigate("/products")}
            >
              View All Products
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default FeaturedProducts;
