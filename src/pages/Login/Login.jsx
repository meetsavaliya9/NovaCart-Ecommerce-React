import { useState } from "react";
import { Link } from "react-router-dom";

import { FaGoogle, FaGithub } from "react-icons/fa";

import { HiOutlineMail, HiOutlineLockClosed } from "react-icons/hi";

import { FiEye, FiEyeOff } from "react-icons/fi";

import styles from "./Login.module.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log(formData);
  }

  return (
    <main className={styles.login}>
      <div className={styles.overlay}>
        <div className={styles.card}>
          <h1>Welcome Back 👋</h1>

          <p>Login to continue shopping with NovaCart.</p>

          <form onSubmit={handleSubmit}>
            {/* Email */}

            <div className={styles.inputBox}>
              <HiOutlineMail />

              <input
                type="email"
                placeholder="Enter Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Password */}

            <div className={styles.inputBox}>
              <HiOutlineLockClosed />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                className={styles.eye}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            {/* Remember */}

            <div className={styles.options}>
              <label>
                <input
                  type="checkbox"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                />
                Remember Me
              </label>

              <Link to="#">Forgot Password?</Link>
            </div>

            <button className={styles.loginBtn}>Login</button>
          </form>

          <div className={styles.divider}>OR</div>

          <div className={styles.socialButtons}>
            <button>
              <FaGoogle />
              Google
            </button>

            <button>
              <FaGithub />
              GitHub
            </button>
          </div>

          <p className={styles.register}>
            Don't have an account?
            <Link to="#">Register</Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Login;
