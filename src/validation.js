// Each function returns an object of error messages.
// An empty object means the form is valid.
const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

export function validateLogin({ email, password }) {
  const errors = {};
  if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Enter a valid email address';
  }
  if (!password) {
    errors.password = 'Enter your password';
  }
  return errors;
}

export function validateSignup({ fullName, email, password, confirmPassword }) {
  const errors = {};
  if (!fullName.trim()) {
    errors.fullName = 'Enter your full name';
  }
  if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Enter a valid email address';
  }
  if (password.length < 6) {
    errors.password = 'Use at least 6 characters';
  }
  if (!confirmPassword || confirmPassword !== password) {
    errors.confirmPassword = 'Passwords do not match';
  }
  return errors;
}
