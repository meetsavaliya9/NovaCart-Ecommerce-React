import { useNavigate } from "react-router-dom";
import styles from "./Categories.module.css";
import CategoryCard from "../CategoryCard/CategoryCard";

function Categories() {
  const navigate = useNavigate();

  const categories = [
    {
      id: 1,
      title: "Smartphones",
      value: "smartphones",
      icon: "📱",
    },
    {
      id: 2,
      title: "Laptops",
      value: "laptops",
      icon: "💻",
    },
    {
      id: 3,
      title: "Beauty",
      value: "beauty",
      icon: "💄",
    },
    {
      id: 4,
      title: "Furniture",
      value: "furniture",
      icon: "🪑",
    },
    {
      id: 5,
      title: "Groceries",
      value: "groceries",
      icon: "🛒",
    },
    {
      id: 6,
      title: "Mens Shirts",
      value: "mens-shirts",
      icon: "👕",
    },
  ];

  return (
    <section className={styles.categories}>
      <div className={styles.heading}>
        <h2>Shop by Categories</h2>
        <p>Explore our most popular product categories.</p>
      </div>

      <div className={styles.grid}>
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            title={category.title}
            icon={category.icon}
            onClick={() =>
              navigate(`/products?category=${category.value}`)
            }
          />
        ))}
      </div>
    </section>
  );
}

export default Categories;