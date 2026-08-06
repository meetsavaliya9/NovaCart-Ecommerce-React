import styles from "./CategoryCard.module.css";

function CategoryCard({ title, icon, onClick }) {
  return (
    <div className={styles.card} onClick={onClick}>
      <div className={styles.image}>{icon}</div>
      <h3>{title}</h3>
    </div>
  );
}

export default CategoryCard;