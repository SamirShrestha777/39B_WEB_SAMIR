import { AppError } from "../utils/AppError.js";
import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { findById } from "../models/userModel.js";

// Must be logged in. Puts the user on req.user
export async function requireAuth(req, res, next) {
    const token = req.cookies?.[COOKIE_NAME];
    if (!token) {
        throw new AppError("Please log in first", 401);
    }
    let payload;
    try {
        payload = verifyToken(token);
    } catch {
        throw new AppError("Session expired, please log in again", 401);
    }
    const user = await findById(payload.id);
    if (!user) {
        throw new AppError("User no longer exists", 401);
    }
    req.user = user;
    next();
}

// Use after requireAuth, e.g. requireRole("ward_admin")
export function requireRole(...roles) {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            throw new AppError("You are not allowed to do this", 403);
        }
        next();
    };
}

// Public routes that behave a bit differently for logged-in users.
// Sets req.user if there is a valid token, never rejects.
export async function optionalAuth(req, res, next) {
    const token = req.cookies?.[COOKIE_NAME];
    if (token) {
        try {
            const payload = verifyToken(token);
            req.user = await findById(payload.id);
        } catch {
            // bad or expired token: treat as logged out
        }
    }
    next();
}
