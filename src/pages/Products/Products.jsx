import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import ProductCard from "../../Components/ProductCard/ProductCard";
import styles from "./Products.module.css";
import { HiOutlineEmojiSad } from "react-icons/hi";
import SkeletonCard from "../../Components/Skeleton/SkeletonCard";
import { FaSearch } from "react-icons/fa";
import { FaRedo } from "react-icons/fa";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const uniqueCategories = new Set(products.map((product) => product.category));

  const categories = ["All", ...uniqueCategories];

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);

        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(data.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  useEffect(() => {
    const category = searchParams.get("category");

    if (category) {
      setSelectedCategory(category);
    } else {
      setSelectedCategory("All");
    }
  }, [searchParams]);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [selectedCategory]);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts];

  if (sortBy === "priceLow") {
    sortedProducts.sort((a, b) => a.price - b.price);
  }

  if (sortBy === "priceHigh") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  if (sortBy === "rating") {
    sortedProducts.sort((a, b) => b.rating - a.rating);
  }

  if (sortBy === "az") {
    sortedProducts.sort((a, b) => a.title.localeCompare(b.title));
  }

  if (sortBy === "za") {
    sortedProducts.sort((a, b) => b.title.localeCompare(a.title));
  }

  if (loading) {
    return (
      <main className={styles.products}>
        <div className={styles.container}>
          <h1>All Products</h1>

          <p>Browse all our latest products.</p>

          <div className={styles.grid}>
            {Array.from({ length: 8 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.products}>
      <div className={styles.container}>
        <h1>All Products</h1>

        <p>Browse all our latest products.</p>

        <p className={styles.productCount}>
          Showing {sortedProducts.length} of {products.length} Products
        </p>

        {search && (
          <p className={styles.searchResult}>
            Showing results for <strong>"{search}"</strong>
          </p>
        )}

        <div className={styles.filters}>
          {/* Search */}
          <div className={styles.searchWrapper}>
            <FaSearch className={styles.searchIcon} />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>

          {/* Categories */}
          <div className={styles.categoryButtons}>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={
                  selectedCategory === category
                    ? styles.activeButton
                    : styles.categoryButton
                }
              >
                {category
                  .replace(/-/g, " ")
                  .replace(/\b\w/g, (char) => char.toUpperCase())}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className={styles.sortContainer}>
            <label htmlFor="sort" className={styles.sortLabel}>
              Sort By:
            </label>

            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={styles.sortSelect}
            >
              <option value="default">Default</option>

              <option value="priceLow">Price: Low to High</option>

              <option value="priceHigh">Price: High to Low</option>

              <option value="rating">Highest Rating</option>

              <option value="az">Name: A-Z</option>

              <option value="za">Name: Z-A</option>
            </select>
          </div>

          {/* Reset */}
          <button
            className={styles.resetBtn}
            onClick={() => {
              setSearch("");
              setSelectedCategory("All");
              setSortBy("default");
              navigate("/products");
            }}
          >
            <FaRedo />
            <span>Reset Filters</span>
          </button>
        </div>

        {/* Products */}
        <div className={styles.grid}>
          {sortedProducts.length > 0 ? (
            sortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                product={product}
                image={product.thumbnail}
                title={product.title}
                price={product.price}
                rating={product.rating}
              />
            ))
          ) : (
            <div className={styles.noProducts}>
              <HiOutlineEmojiSad className={styles.noIcon} />

              <h2>No Products Found</h2>

              <p>Try changing your search or category.</p>

              <button
                className={styles.resetBtn}
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All");
                  setSortBy("default");
                  navigate("/products");
                }}
              >
                <FaRedo />
                <span>Reset Filters</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default Products;
