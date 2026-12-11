
import React, { useState } from "react";

import {
  validateEmail,
  validatePassword,
  getPasswordStrength
} from "../utils/validation";

function Login({ onForgotPassword }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const strength = getPasswordStrength(password);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!validateEmail(email)) {
      newErrors.email = "Please enter a valid email.";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required.";
    } else {
      const passwordError = validatePassword(password);

      if (passwordError) {
        newErrors.password = passwordError;
      }
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // TODO: Connect your authentication API here.
      alert("Login form submitted successfully!");
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h1>Welcome Back</h1>

        <p className="subtitle">
          Please enter your details to sign in.
        </p>

        <form onSubmit={handleSubmit} noValidate>

          <div className="form-group">

            <label htmlFor="email">Email Address</label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors(prev => ({ ...prev, email: "" }));
              }}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />

            {errors.email && (
              <span className="error" id="email-error" role="alert">
                {errors.email}
              </span>
            )}

          </div>

          <div className="form-group">

            <label htmlFor="password">Password</label>

            <div className="password-wrapper">

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors(prev => ({ ...prev, password: "" }));
                }}
                aria-invalid={!!errors.password}
                aria-describedby="password-help"
              />

              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

            {errors.password && (
              <span className="error" role="alert">
                {errors.password}
              </span>
            )}

            <p className="password-help" id="password-help">
              Password must be 8–15 characters.
            </p>

            {password && (
              <div
                className={`strength ${strength}`}
                aria-live="polite"
              >
                Password Strength: {strength.toUpperCase()}
              </div>
            )}

          </div>

          <div className="forgot-link">
            <button
              type="button"
              onClick={onForgotPassword}
            >
              Forgot Password?
            </button>
          </div>

          <button type="submit" className="submit-btn">
            Login
          </button>

        </form>

        <p className="bottom-text">
          Welcome to your account!
        </p>

      </div>

    </div>
  );
}

export default Login;
