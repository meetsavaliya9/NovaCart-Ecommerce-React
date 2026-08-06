import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

import styles from "./Contact.module.css";
import heroImage from "../../assets/Images/contact-hero.jpeg";

function Contact() {
  return (
    <main className={styles.contact}>
      {/* Hero */}

      <section className={styles.hero}>
        <img src={heroImage} alt="" className={styles.heroImage} />
        <div className={styles.overlay}>
          <p className={styles.breadcrumb}>Home / Contact</p>
          <h1>Contact Us</h1>

          <p>
            We'd love to hear from you. Reach out to us for any questions,
            feedback or support.
          </p>
        </div>
      </section>

      {/* Contact Cards */}

      <section className={styles.infoSection}>
        <div className={styles.infoCard}>
          <FaMapMarkerAlt />

          <h3>Address</h3>

          <p>Ahmedabad, Gujarat, India</p>
        </div>

        <div className={styles.infoCard}>
          <FaPhoneAlt />

          <h3>Phone</h3>

          <p>+91 98765 43210</p>
        </div>

        <div className={styles.infoCard}>
          <FaEnvelope />

          <h3>Email</h3>

          <p>support@novacart.com</p>
        </div>

        <div className={styles.infoCard}>
          <FaClock />

          <h3>Working Hours</h3>

          <p>Mon - Sat | 9 AM - 8 PM</p>
        </div>
      </section>

      {/* Contact Form */}

      <section className={styles.formSection}>
        <div className={styles.formContainer}>
          <h2>Send Us a Message</h2>

          <form>
            <input type="text" placeholder="Your Name" />

            <input type="email" placeholder="Your Email" />

            <input type="text" placeholder="Subject" />

            <textarea rows="6" placeholder="Your Message"></textarea>

            <button>Send Message</button>
          </form>
        </div>
      </section>
      {/* ===========================
    FAQ
=========================== */}

      <section className={styles.faq}>
        <h2>Frequently Asked Questions</h2>

        <div className={styles.faqContainer}>
          <details>
            <summary>How long does delivery take?</summary>

            <p>Most orders are delivered within 3–7 business days.</p>
          </details>

          <details>
            <summary>What payment methods do you accept?</summary>

            <p>We accept Credit Card, Debit Card, UPI and Cash on Delivery.</p>
          </details>

          <details>
            <summary>Can I return my order?</summary>

            <p>
              Yes. We provide a 7-day easy return policy on eligible products.
            </p>
          </details>

          <details>
            <summary>How can I contact support?</summary>

            <p>You can use the contact form or email us anytime.</p>
          </details>
        </div>
      </section>

      {/* ===========================
    Social
=========================== */}

      <section className={styles.socialSection}>
        <h2>Follow Us</h2>

        <p>Stay connected with NovaCart.</p>

        <div className={styles.socialIcons}>
          <a href="#">
            <FaFacebookF />
          </a>

          <a href="#">
            <FaInstagram />
          </a>

          <a href="#">
            <FaLinkedinIn />
          </a>

          <a href="#">
            <FaXTwitter />
          </a>
        </div>
      </section>

      {/* ===========================
    Newsletter
=========================== */}

      <section className={styles.newsletter}>
        <h2>Subscribe To Our Newsletter</h2>

        <p>Get updates about new arrivals, offers and exclusive discounts.</p>

        <div className={styles.newsletterBox}>
          <input type="email" placeholder="Enter your email" />

          <button>Subscribe</button>
        </div>
      </section>
    </main>
  );
}

export default Contact;
