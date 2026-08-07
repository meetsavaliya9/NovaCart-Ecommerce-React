import styles from "./Hero.module.css";
import heroImage from "../../assets/Images/hero.png";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();
  const handleExplore = () => {
    const section = document.getElementById("categories");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section className={styles.hero}>
      <div className={styles.left}>
        <span className={styles.tag}>🔥 Best Deals Every Day</span>

        <h1>
          Shop Smarter,
          <br />
          <span>Live Better.</span>
        </h1>

        <p>
          Discover premium products with unbeatable prices, fast delivery, and
          trusted quality.
        </p>

        <div className={styles.buttons}>
          <button
            className={styles.shopBtn}
            onClick={() => navigate("/products")}
          >
            Shop Now
          </button>

          <button className={styles.exploreBtn} onClick={handleExplore}>
            Explore
          </button>
        </div>
      </div>

      <div className={styles.right}>
        <img src={heroImage} alt="NovaCart Hero Banner" />
      </div>
    </section>
  );
}

export default Hero;
