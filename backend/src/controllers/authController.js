import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import { validateRegister, validateLogin, validateProfileUpdate } from "../utils/validator.js";
import {
    signToken,
    COOKIE_NAME,
    cookieOptions,
    clearCookieOptions,
} from "../utils/token.js";
import { createUser, findByEmail, updateUserProfile } from "../models/userModel.js";

export async function register(req, res) {
    const error = validateRegister(req.body);
    if (error) {
        throw new AppError(error, 400);
    }
    const fullName = req.body.full_name.trim();
    const email = req.body.email.trim().toLowerCase();
    const wardNo = req.body.ward_no ?? null;
    const existing = await findByEmail(email);
    if (existing) {
        throw new AppError("Email already registered", 409);
    }
    const passwordHash = await bcrypt.hash(req.body.password, 10);
    const user = await createUser(
        fullName,
        email,
        passwordHash,
        wardNo === null ? null : Number(wardNo),
    );
    res.status(201).json({ message: "Registered successfully", user });
}

export async function login(req, res) {
    const error = validateLogin(req.body);
    if (error) {
        throw new AppError(error, 400);
    }
    const email = req.body.email.trim().toLowerCase();
    const user = await findByEmail(email);
    const passwordMatches = user
        ? await bcrypt.compare(req.body.password, user.password_hash)
        : false;
    if (!user || !passwordMatches) {
        throw new AppError("Invalid email or password", 401);
    }
    const token = signToken(user.user_id);
    res.cookie(COOKIE_NAME, token, cookieOptions);
    res.json({
        message: "Logged in successfully",
        user: {
            user_id: user.user_id,
            full_name: user.full_name,
            email: user.email,
            role: user.role,
            ward_no: user.ward_no,
            created_at: user.created_at,
        },
    });
}

export function logout(req, res) {
    res.clearCookie(COOKIE_NAME, clearCookieOptions);
    res.json({ message: "Logged out successfully" });
}

// requireAuth already loaded the user
export function me(req, res) {
    res.json({ user: req.user });
}


// Update only the authenticated user's own public profile fields.
export async function updateMe(req, res) {
    const error = validateProfileUpdate(req.body);
    if (error) {
        throw new AppError(error, 400);
    }

    const fullName = req.body.full_name.trim();
    const email = req.body.email.trim().toLowerCase();
    const wardNo = req.body.ward_no === undefined || req.body.ward_no === ""
        ? null
        : req.body.ward_no;

    const existing = await findByEmail(email);
    if (existing && existing.user_id !== req.user.user_id) {
        throw new AppError("Email already registered to another account", 409);
    }

    const user = await updateUserProfile(req.user.user_id, {
        full_name: fullName,
        email,
        ward_no: wardNo === null ? null : Number(wardNo),
    });

    res.json({ message: "Profile updated successfully", user });
}
