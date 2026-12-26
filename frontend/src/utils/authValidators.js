const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin(values = {}) {
  const email = typeof values.email === "string" ? values.email.trim() : "";
  const password = typeof values.password === "string" ? values.password : "";

  if (!email || !password) return "Enter your email and password.";
  if (!EMAIL_PATTERN.test(email)) return "Enter a valid email address.";
  if (password.length > 72) return "Password must be no longer than 72 characters.";
  return "";
}

export function validateRegistration(values = {}) {
  const fullName = typeof values.full_name === "string" ? values.full_name.trim() : "";
  const email = typeof values.email === "string" ? values.email.trim() : "";
  const password = typeof values.password === "string" ? values.password : "";
  const confirmation = typeof values.confirm_password === "string" ? values.confirm_password : "";

  if (fullName.length < 2) return "Enter your full name (at least 2 characters).";
  if (fullName.length > 100) return "Your name must be no longer than 100 characters.";
  if (!EMAIL_PATTERN.test(email) || email.length > 255) return "Enter a valid email address.";
  if (password.length < 8 || password.length > 72) {
    return "Password must be between 8 and 72 characters.";
  }
  if (password !== confirmation) return "The passwords do not match.";
  if (!values.avatar) return "Choose a profile picture to create your account.";
  if (!["image/jpeg", "image/png", "image/webp"].includes(values.avatar.type)) {
    return "Profile picture must be JPEG, PNG or WebP.";
  }
  if (values.avatar.size > 2 * 1024 * 1024) return "Profile picture must be 2 MB or smaller.";
  if (values.ward_no !== "" && values.ward_no != null) {
    const ward = Number(values.ward_no);
    if (!Number.isInteger(ward) || ward < 1 || ward > 35) {
      return "Ward number must be a whole number between 1 and 35.";
    }
  }
  return "";
}

export function validateProfileUpdate(values = {}) {
  const fullName = typeof values.full_name === "string" ? values.full_name.trim() : "";
  const email = typeof values.email === "string" ? values.email.trim() : "";

  if (fullName.length < 2) return "Enter your full name (at least 2 characters).";
  if (fullName.length > 100) return "Your name must be no longer than 100 characters.";
  if (!EMAIL_PATTERN.test(email) || email.length > 255) return "Enter a valid email address.";
  if (values.ward_no !== "" && values.ward_no != null) {
    const ward = Number(values.ward_no);
    if (!Number.isInteger(ward) || ward < 1 || ward > 35) {
      return "Ward number must be a whole number between 1 and 35.";
    }
  }
  return "";
}
