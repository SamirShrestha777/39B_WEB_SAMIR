const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns an error message when the email is empty or malformed. */
export function validateForgotPassword({ email = "" } = {}) {
  const normalizedEmail = email.trim();

  if (!normalizedEmail) {
    return "Enter your email address.";
  }

  if (!EMAIL_REGEX.test(normalizedEmail)) {
    return "Enter a valid email address.";
  }

  return "";
}
