
import React, { useState } from "react";

import { validateEmail } from "../utils/validation";
import { requestPasswordReset } from "../utils/api";

function ForgotPassword({ onBackToLogin }) {

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");
    setFormError("");

    if (!email.trim()) {
      setError("Email address is required.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      await requestPasswordReset(email.trim());
      setMessage(
        "If an account exists with this email, password reset instructions will be sent."
      );
    } catch (requestError) {
      setFormError(
        requestError instanceof Error
          ? requestError.message
          : "The password reset request failed."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h1>Forgot Password?</h1>

        <p className="subtitle">
          Enter your email address to reset your password.
        </p>

        <form onSubmit={handleSubmit} noValidate>

          <div className="form-group">

            <label htmlFor="reset-email">
              Email Address
            </label>

            <input
              id="reset-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              disabled={isSubmitting}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
                setFormError("");
                setMessage("");
              }}
              aria-invalid={!!error}
              aria-describedby={error ? "reset-error" : undefined}
            />

            {error && (
              <span className="error" id="reset-error" role="alert">
                {error}
              </span>
            )}

          </div>

          {formError && (
            <div className="form-error" role="alert">
              {formError}
            </div>
          )}

          {message && (
            <div className="success-message" role="status">
              {message}
            </div>
          )}

          <button
            type="submit"
            className="submit-btn"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Reset Password"}
          </button>

        </form>

        <button
          type="button"
          className="back-link"
          disabled={isSubmitting}
          onClick={onBackToLogin}
        >
          ← Back to Login
        </button>
        

      </div>

    </div>
  );
}

export default ForgotPassword;
