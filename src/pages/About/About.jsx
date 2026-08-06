import { Link } from "react-router-dom";
import { FaRocket, FaBullseye, FaEye } from "react-icons/fa";

import styles from "./About.module.css";

import frontEnd from "../../assets/Images/frontend.jpeg";
import ceo from '../../assets/Images/ceo.jpeg'
import ui from '../../assets/Images/ui.jpeg'
function About() {
  return (
    <main className={styles.about}>
      {/* Hero */}

      <section className={styles.hero}>
        <div className={styles.overlay}>
          <div className={styles.heroContent}>
            <p className={styles.subtitle}>Welcome To NovaCart</p>

            <h1>
              Shop Smarter.
              <br />
              Live Better.
            </h1>

            <p>
              NovaCart is a modern e-commerce platform designed to provide fast
              shopping, premium products and secure checkout experience.
            </p>

            <Link to="/products" className={styles.heroBtn}>
              Explore Products
            </Link>
          </div>
        </div>
      </section>

      {/* Story */}

      <section className={styles.story}>
        <div className={styles.storyImage}>
          <img
            src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1200"
            alt="Shopping"
          />
        </div>

        <div className={styles.storyContent}>
          <span>ABOUT US</span>

          <h2>Building Better Shopping Experience</h2>

          <p>
            NovaCart was built with one goal — making online shopping simple,
            beautiful and fast. From discovering products to placing orders,
            every feature is designed to give customers a premium experience.
          </p>

          <div className={styles.cards}>
            <div className={styles.infoCard}>
              <FaRocket />

              <div>
                <h3>Our Mission</h3>

                <p>
                  Deliver premium shopping experience using modern web
                  technologies.
                </p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <FaBullseye />

              <div>
                <h3>Our Goal</h3>

                <p>Provide quality products with speed, security and trust.</p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <FaEye />

              <div>
                <h3>Our Vision</h3>

                <p>Become one of the most loved online shopping platforms.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Why Choose Us */}

      <section className={styles.whyChoose}>
        <h2>Why Choose NovaCart?</h2>

        <div className={styles.featureGrid}>
          <div className={styles.featureCard}>
            <h3>🚚 Fast Delivery</h3>
            <p>
              Get your orders delivered quickly with our trusted shipping
              partners.
            </p>
          </div>

          <div className={styles.featureCard}>
            <h3>💳 Secure Payments</h3>
            <p>Multiple payment options with complete security and privacy.</p>
          </div>

          <div className={styles.featureCard}>
            <h3>⭐ Premium Products</h3>
            <p>Carefully selected products with the best quality.</p>
          </div>

          <div className={styles.featureCard}>
            <h3>🔄 Easy Returns</h3>
            <p>Hassle-free returns and replacements within 7 days.</p>
          </div>

          <div className={styles.featureCard}>
            <h3>🎁 Best Offers</h3>
            <p>Enjoy amazing discounts and exclusive shopping deals.</p>
          </div>

          <div className={styles.featureCard}>
            <h3>💬 24/7 Support</h3>
            <p>Our support team is always available to help you.</p>
          </div>
        </div>
      </section>

      {/* Statistics */}

      <section className={styles.stats}>
        <div>
          <h2>10K+</h2>
          <p>Happy Customers</p>
        </div>

        <div>
          <h2>500+</h2>
          <p>Products</p>
        </div>

        <div>
          <h2>99%</h2>
          <p>Positive Reviews</p>
        </div>

        <div>
          <h2>24/7</h2>
          <p>Customer Support</p>
        </div>
      </section>

      {/* Team */}

      <section className={styles.team}>
        <h2>Meet Our Team</h2>

        <div className={styles.teamGrid}>
          <div className={styles.member}>
            <img src={ceo} alt="Team Member" />

            <h3>John Carter</h3>

            <p>Founder & CEO</p>
          </div>

          <div className={styles.member}>
            <img src={ui} alt="Team Member" />

            <h3>Emily Watson</h3>

            <p>UI/UX Designer</p>
          </div>

          <div className={styles.member}>
            <img src={frontEnd} alt="Team Member" />

            <h3>Meet Savaliya</h3>

            <p>Frontend Developer</p>
          </div>
        </div>
      </section>

      {/* Newsletter */}

      <section className={styles.newsletter}>
        <h2>Subscribe To Our Newsletter</h2>

        <p>
          Get the latest products, exclusive offers and updates directly to your
          inbox.
        </p>

        <div className={styles.newsletterForm}>
          <input type="email" placeholder="Enter your email" />

          <button>Subscribe</button>
        </div>
      </section>
    </main>
  );
}

export default About;
