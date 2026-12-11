
// Email validation
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password length validation
export const validatePassword = (password) => {
  if (password.length < 8 || password.length > 15) {
    return "Password must be between 8 and 15 characters.";
  }

  return "";
};

// Password strength calculation
export const getPasswordStrength = (password) => {
  if (!password) return "";

  // Criteria: uppercase, lowercase, numbers, special characters.
  const criteria = [
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];

  const score = criteria.filter(Boolean).length;

  // Strong: 12-15 characters and at least 3 criteria.
  if (password.length >= 12 && password.length <= 15 && score >= 3) {
    return "strong";
  }

  // Medium: at least 2 criteria, or 10+ characters and 1 criterion.
  if (
    password.length >= 8 &&
    password.length <= 15 &&
    (score >= 2 || password.length >= 10)
  ) {
    return "medium";
  }

  // Weak: all other non-empty passwords.
  return "weak";
};
