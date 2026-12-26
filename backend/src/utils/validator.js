const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Allowed values (keep in sync with the CHECK constraints in reportModel.js)
export const CATEGORIES = [
    "pothole",
    "sinkhole",
    "street_light",
    "garbage",
    "water_leak",
    "other",
];
export const STATUSES = ["Pending", "In Progress", "Resolved"];

// Rough bounding box of Nepal, stops obviously wrong GPS pins
const NEPAL = { minLat: 26.3, maxLat: 30.5, minLng: 80.0, maxLng: 88.3 };

export function validateRegister(body) {
    const { full_name, email, password, ward_no } = body ?? {};
    if (
        typeof full_name !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string"
    ) {
        return "Full name, email and password are required";
    }
    if (full_name.trim().length < 2 || full_name.trim().length > 100) {
        return "Full name must be between 2 and 100 characters";
    }
    if (email.trim().length > 255 || !EMAIL_REGEX.test(email.trim())) {
        return "Email is not valid";
    }
    if (password.length < 8) {
        return "Password must be at least 8 characters";
    }
    if (password.length > 72) {
        return "Password must be at most 72 characters";
    }
    if (ward_no !== undefined && ward_no !== null && ward_no !== "" && !isWard(ward_no)) {
        return "Ward number must be a whole number between 1 and 35";
    }
    return null;
}

export function validateLogin(body) {
    const { email, password } = body ?? {};
    if (
        typeof email !== "string" ||
        typeof password !== "string" ||
        !email.trim() ||
        !password
    ) {
        return "Email and password are required";
    }
    if (email.trim().length > 255 || !EMAIL_REGEX.test(email.trim())) {
        return "Email is not valid";
    }
    if (password.length > 72) {
        return "Password must be at most 72 characters";
    }
    return null;
}

// A signed-in user may update only their own public profile fields.
export function validateProfileUpdate(body) {
    const { full_name, email, ward_no } = body ?? {};
    if (typeof full_name !== "string" || typeof email !== "string") {
        return "Full name and email are required";
    }
    if (full_name.trim().length < 2 || full_name.trim().length > 100) {
        return "Full name must be between 2 and 100 characters";
    }
    if (email.trim().length > 255 || !EMAIL_REGEX.test(email.trim())) {
        return "Email is not valid";
    }
    if (ward_no !== undefined && ward_no !== null && ward_no !== "" && !isWard(ward_no)) {
        return "Ward number must be a whole number between 1 and 35";
    }
    return null;
}

function isWard(value) {
    const n = Number(value);
    return Number.isInteger(n) && n >= 1 && n <= 35;
}

function isNumber(value) {
    return (
        (typeof value === "number" || (typeof value === "string" && value.trim() !== "")) &&
        Number.isFinite(Number(value))
    );
}

function validCoords(lat, lng) {
    if (!isNumber(lat) || !isNumber(lng)) {
        return "Latitude and longitude must be numbers";
    }
    const la = Number(lat);
    const lo = Number(lng);
    if (la < NEPAL.minLat || la > NEPAL.maxLat || lo < NEPAL.minLng || lo > NEPAL.maxLng) {
        return "Location must be inside Nepal";
    }
    return null;
}

// Used for both create (POST) and full update (PUT)
export function validateReport(body) {
    const { category, title, description, latitude, longitude, ward_no } = body ?? {};
    if (typeof category !== "string" || !CATEGORIES.includes(category)) {
        return `Category must be one of: ${CATEGORIES.join(", ")}`;
    }
    if (typeof title !== "string" || title.trim().length < 3) {
        return "Title must be at least 3 characters";
    }
    if (title.trim().length > 120) {
        return "Title must be at most 120 characters";
    }
    if (description !== undefined && description !== null) {
        if (typeof description !== "string") {
            return "Description must be text";
        }
        if (description.length > 1000) {
            return "Description must be at most 1000 characters";
        }
    }
    const coordError = validCoords(latitude, longitude);
    if (coordError) {
        return coordError;
    }
    if (ward_no !== undefined && ward_no !== null && ward_no !== "" && !isWard(ward_no)) {
        return "Ward number must be a whole number between 1 and 35";
    }
    return null;
}

export function validateStatus(body) {
    if (!STATUSES.includes(body?.status)) {
        return `Status must be one of: ${STATUSES.join(", ")}`;
    }
    return null;
}

// GET /api/reports/nearby?lat=..&lng=..&radius_km=..
export function validateNearby(query) {
    const { lat, lng, radius_km } = query ?? {};
    const coordError = validCoords(lat, lng);
    if (coordError) {
        return coordError;
    }
    if (radius_km !== undefined) {
        const r = Number(radius_km);
        if (!isNumber(radius_km) || r <= 0 || r > 20) {
            return "radius_km must be a number greater than 0 and at most 20";
        }
    }
    return null;
}

// Filters shared by GET /api/reports and /nearby (category, status, ward_no)
export function validateFilters(query) {
    const { category, status, ward_no } = query ?? {};
    if (category !== undefined && !CATEGORIES.includes(category)) {
        return `Category must be one of: ${CATEGORIES.join(", ")}`;
    }
    if (status !== undefined && !STATUSES.includes(status)) {
        return `Status must be one of: ${STATUSES.join(", ")}`;
    }
    if (ward_no !== undefined && !isWard(ward_no)) {
        return "Ward number must be a whole number between 1 and 35";
    }
    return null;
}
