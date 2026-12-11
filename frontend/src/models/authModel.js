const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin(values = {}) {
    const email = (values.email || "").trim();
    if (!email || !values.password) return "Enter your email and password.";
    if (!EMAIL_PATTERN.test(email)) return "Enter a valid email address.";
    return "";
}

export function validateRegistration(values = {}) {
    const fullName = (values.full_name || "").trim();
    const email = (values.email || "").trim();
    const password = values.password || "";

    if (fullName.length < 2) return "Enter your full name (at least 2 characters).";
    if (!EMAIL_PATTERN.test(email)) return "Enter a valid email address.";
    if (password.length < 8 || password.length > 72) {
        return "Password must be between 8 and 72 characters.";
    }
    if (values.ward_no && (!Number.isInteger(Number(values.ward_no)) || Number(values.ward_no) < 1 || Number(values.ward_no) > 35)) {
        return "Ward number must be between 1 and 35.";
    }
    return "";
}
