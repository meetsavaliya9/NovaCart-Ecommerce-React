import styles from "./ProductDetailsSkeleton.module.css";

function ProductDetailsSkeleton() {
  return (
    <main className={styles.productDetails}>
      <div className={styles.container}>
        <div className={styles.image}></div>

        <div className={styles.content}>
          <div className={styles.title}></div>

          <div className={styles.price}></div>

          <div className={styles.text}></div>
          <div className={styles.text}></div>
          <div className={styles.text}></div>

          <div className={styles.button}></div>
          <div className={styles.button}></div>
          <div className={styles.button}></div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetailsSkeleton;